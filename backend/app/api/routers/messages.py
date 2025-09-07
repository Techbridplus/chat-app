# app/routers/messages.py
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.base import get_async_db
from app.core.dependencies import get_current_user
from app.services.message_service import MessageService
from app.services.conversation_service import ConversationService
from app.schemas.message import MessageCreate, MessageRead
from app.db.models import User
import uuid

router = APIRouter()


@router.post("/", response_model=MessageRead)
async def create_message(
    message_data: MessageCreate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Create a new message."""
    # Verify user is participant in the conversation
    conversation = await ConversationService.get_conversation_by_id(
        db, message_data.conversation_id, current_user.id
    )
    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to send message to this conversation"
        )
    
    message = await MessageService.create_message(db, message_data, current_user.id)
    return message


@router.get("/{message_id}", response_model=MessageRead)
async def get_message(
    message_id: uuid.UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Get a specific message."""
    message = await MessageService.get_message_by_id(db, message_id)
    if not message:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found"
        )
    
    # Verify user is participant in the conversation
    conversation = await ConversationService.get_conversation_by_id(
        db, message.conversation_id, current_user.id
    )
    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this message"
        )
    
    return message