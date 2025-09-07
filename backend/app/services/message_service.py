# app/services/message_service.py
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import joinedload
from app.db.models import Message
from app.schemas.message import MessageCreate
import uuid


class MessageService:
    """Service class for message-related operations."""
    
    @staticmethod
    async def create_message(
        db: AsyncSession,
        message_data: MessageCreate,
        sender_id: uuid.UUID
    ) -> Message:
        """Create a new message."""
        db_message = Message(
            content=message_data.content,
            conversation_id=message_data.conversation_id,
            sender_id=sender_id
        )
        
        db.add(db_message)
        await db.commit()
        await db.refresh(db_message)
        
        # Load sender relationship
        result = await db.execute(
            select(Message)
            .where(Message.id == db_message.id)
            .options(joinedload(Message.sender))
        )
        return result.scalar_one()
    
    @staticmethod
    async def get_message_by_id(db: AsyncSession, message_id: uuid.UUID) -> Optional[Message]:
        """Get message by ID with sender loaded."""
        result = await db.execute(
            select(Message)
            .where(Message.id == message_id)
            .options(joinedload(Message.sender))
        )
        return result.scalar_one_or_none()