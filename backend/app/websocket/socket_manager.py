# app/websocket/socket_manager.py
import json
import logging
from typing import Dict, Set, Optional
import socketio
import redis.asyncio as redis
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import settings
from app.core.security import verify_token
from app.services.user_service import UserService
from app.services.message_service import MessageService
from app.services.conversation_service import ConversationService
from app.schemas.message import MessageCreate
from app.db.base import async_session_factory

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create Redis manager for horizontal scaling
mgr = socketio.AsyncRedisManager(settings.REDIS_URL)

# Create Socket.IO server
sio = socketio.AsyncServer(
    async_mode="asgi",
    client_manager=mgr,
    cors_allowed_origins=settings.allow_origins,
    # logger=True,
    # engineio_logger=True
)

# Redis client for presence tracking
redis_client = redis.from_url(settings.REDIS_URL)

# Track online users (user_id -> set of session_ids)
online_users: Dict[int, Set[str]] = {}


async def authenticate_socket_user(auth_data: dict) -> Optional[str]:
    """Authenticate user from socket connection auth data."""
    token = auth_data.get("token") if auth_data else None
    if not token:
        return None
    
    # Verify JWT token
    payload = verify_token(token)
    if not payload:
        return None
    
    user_email = payload.get("sub")
    if not user_email:
        return None
    
    # Get user from database
    async with async_session_factory() as db:
        user = await UserService.get_user_by_email(db, user_email)
        return str(user.id) if user else None


@sio.event
async def connect(sid, environ, auth):
    """Handle client connection."""
    # logger.info(f"Client attempting to connect: {sid}")
    
    # Authenticate user
    user_id = await authenticate_socket_user(auth)
    if not user_id:
        logger.warning(f"Authentication failed for {sid}")
        await sio.disconnect(sid)
        return False
    
    # Save user session
    await sio.save_session(sid, {"user_id": user_id})
    
    # Track online user
    if user_id not in online_users:
        online_users[user_id] = set()
    online_users[user_id].add(sid)
    
    # Add to Redis online users set
    await redis_client.sadd("online_users", user_id)
    
    # Broadcast user online status
    await sio.emit("user_online", {"user_id": user_id})
    
    logger.info(f"Client connected: {sid} (user_id: {user_id})")


@sio.event
async def disconnect(sid):
    """Handle client disconnection."""
    try:
        session = await sio.get_session(sid)
        user_id = session.get("user_id")
        
        if user_id:
            # Remove from online tracking
            if user_id in online_users:
                online_users[user_id].discard(sid)
                
                # If no more sessions for this user, mark as offline
                if not online_users[user_id]:
                    del online_users[user_id]
                    await redis_client.srem("online_users", user_id)
                    await sio.emit("user_offline", {"user_id": user_id})
        
        logger.info(f"Client disconnected: {sid} (user_id: {user_id})")
    
    except Exception as e:
        logger.error(f"Error handling disconnect: {e}")


@sio.event
async def join_room(sid, data):
    """Handle user joining a conversation room."""
    try:
        session = await sio.get_session(sid)
        user_id = session.get("user_id")
        
        if not user_id:
            return {"error": "Not authenticated"}
        
        conversation_id = data.get("conversation_id")
        if not conversation_id:
            return {"error": "Missing conversation_id"}
        
        # Verify user is participant in conversation
        async with async_session_factory() as db:
            conversation = await ConversationService.get_conversation_by_id(
                db, conversation_id, user_id
            )
            
            if not conversation:
                return {"error": "Not authorized to join this conversation"}
        
        # Join the room
        room_name = f"conversation_{conversation_id}"
        await sio.enter_room(sid, room_name)
        
        # logger.info(f"User {user_id} joined room {room_name}")
        
        # Notify other users in the room
        await sio.emit(
            "user_joined_room",
            {"user_id": user_id, "conversation_id": conversation_id},
            room=room_name,
            skip_sid=sid
        )
        
        return {"success": True}
    
    except Exception as e:
        logger.error(f"Error joining room: {e}")
        return {"error": "Internal server error"}


@sio.event
async def leave_room(sid, data):
    """Handle user leaving a conversation room."""
    try:
        session = await sio.get_session(sid)
        user_id = session.get("user_id")
        
        conversation_id = data.get("conversation_id")
        if not conversation_id:
            return {"error": "Missing conversation_id"}
        
        # Leave the room
        room_name = f"conversation_{conversation_id}"
        await sio.leave_room(sid, room_name)
        
        # logger.info(f"User {user_id} left room {room_name}")
        
        # Notify other users in the room
        await sio.emit(
            "user_left_room",
            {"user_id": user_id, "conversation_id": conversation_id},
            room=room_name,
            skip_sid=sid
        )
        
        return {"success": True}
    
    except Exception as e:
        logger.error(f"Error leaving room: {e}")
        return {"error": "Internal server error"}


@sio.event
async def send_message(sid, data):
    """Handle sending a message."""
    # print("receive data on server")
    try:
        session = await sio.get_session(sid)
        user_id = session.get("user_id")
        
        if not user_id:
            return {"error": "Not authenticated"}
        
        content = data.get("content")
        conversation_id = data.get("conversation_id")
        
        if not content or not conversation_id:
            return {"error": "Missing required fields"}
        
        # Create message in database
        async with async_session_factory() as db:
            # Verify user is participant in conversation
            conversation = await ConversationService.get_conversation_by_id(
                db, conversation_id, user_id
            )
            
            if not conversation:
                return {"error": "Not authorized to send message to this conversation"}
            
            # Create message
            message_data = MessageCreate(content=content, conversation_id=conversation_id)
            message = await MessageService.create_message(db, message_data, user_id)
        
        # Prepare message data for broadcast
        message_dict = {
            "id": str(message.id),
            "content": message.content,
            "conversation_id": str(message.conversation_id),
            "sender_id": str(message.sender_id),
            "sender": {
                "id": str(message.sender.id),
                "username": message.sender.username,
                "email": message.sender.email
            },
            "created_at": message.created_at.isoformat()
        }
        
        # Broadcast to all users in the conversation room
        room_name = f"conversation_{conversation_id}"
        # print("message :",message_dict)
        await sio.emit("new_message", message_dict, room=room_name)
        
        # logger.info(f"Message sent by user {user_id} to conversation {conversation_id}")
        
        return {"success": True, "message_id": message.id}
    
    except Exception as e:
        logger.error(f"Error sending message: {e}")
        return {"error": "Internal server error"}


@sio.event
async def typing_indicator(sid, data):
    """Handle typing indicator."""
    try:
        session = await sio.get_session(sid)
        user_id = session.get("user_id")
        
        if not user_id:
            return {"error": "Not authenticated"}
        
        conversation_id = data.get("conversation_id")
        is_typing = data.get("is_typing", False)
        
        if not conversation_id:
            return {"error": "Missing conversation_id"}
        
        # Verify user is participant in conversation
        async with async_session_factory() as db:
            conversation = await ConversationService.get_conversation_by_id(
                db, conversation_id, user_id
            )
            
            if not conversation:
                return {"error": "Not authorized"}
        
        # Broadcast typing indicator to room
        room_name = f"conversation_{conversation_id}"
        await sio.emit(
            "typing_indicator",
            {
                "user_id": user_id,
                "conversation_id": conversation_id,
                "is_typing": is_typing
            },
            room=room_name,
            skip_sid=sid
        )
        
        return {"success": True}
    
    except Exception as e:
        logger.error(f"Error handling typing indicator: {e}")
        return {"error": "Internal server error"}


@sio.event
async def get_online_users(sid):
    """Get list of online users."""
    try:
        # Get online users from Redis
        online_user_ids = await redis_client.smembers("online_users")
        online_user_list = [uid.decode('utf-8') if isinstance(uid, bytes) else str(uid)  for uid in online_user_ids]
        
        return {"online_users": online_user_list}
    
    except Exception as e:
        logger.error(f"Error getting online users: {e}")
        return {"error": "Internal server error"}


# Create ASGI app
socket_app = socketio.ASGIApp(sio, other_asgi_app=None)