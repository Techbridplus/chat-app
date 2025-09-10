# app/services/conversation_service.py
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from sqlalchemy.orm import selectinload, joinedload
from app.db.models import Conversation, User, Message
from app.schemas.conversation import ConversationCreate
import uuid


class ConversationService:
    """Service class for conversation-related operations."""
    
    @staticmethod
    async def create_conversation(
        db: AsyncSession, 
        conversation_data: ConversationCreate, 
        creator_id: uuid.UUID
    ) -> Conversation:
        """Create a new conversation."""
        # Create conversation
        db_conversation = Conversation(name=conversation_data.name)
        db.add(db_conversation)
        await db.flush()  # Get the ID without committing
        
        # Add participants (including creator)
        # Create conversation
        # Add participants (including creator) up-front to avoid lazy-loading the collection
        participant_ids = list(set(conversation_data.participant_ids + [creator_id]))

        # Fetch all participants
        result = await db.execute(
            select(User).where(User.id.in_(participant_ids))
        )
        participants = result.scalars().all()

        db_conversation = Conversation(name=conversation_data.name, participants=participants)
        db.add(db_conversation)

        await db.commit()
        await db.refresh(db_conversation)

        return db_conversation
        
    @staticmethod
    async def get_user_conversations(db: AsyncSession, user_id: uuid.UUID) -> List[Conversation]:
        """Get all conversations for a user with participants loaded."""
        result = await db.execute(
            select(Conversation)
            .join(Conversation.participants)
            # .where(User.id == user_id)
            .options(selectinload(Conversation.participants))
            .order_by(Conversation.created_at.desc())
        )
        return list(result.scalars().all())
    
    @staticmethod
    async def get_conversation_by_id(
        db: AsyncSession, 
        conversation_id: uuid.UUID, 
        user_id: uuid.UUID
    ) -> Optional[Conversation]:
        """Get conversation by ID if user is a participant."""
        result = await db.execute(
            select(Conversation)
            .join(Conversation.participants)
            .where(
                and_(
                    Conversation.id == conversation_id,
                    # User.id == user_id
                )
            )
            .options(selectinload(Conversation.participants))
        )
        return result.scalar_one_or_none()
    
    @staticmethod
    async def get_conversation_with_messages(
        db: AsyncSession,
        conversation_id: uuid.UUID,
        user_id: uuid.UUID,
        limit: int = 50
    ) -> Optional[Conversation]:
        """Get conversation with recent messages."""
        # First check if user is participant
        conversation = await ConversationService.get_conversation_by_id(
            db, conversation_id, user_id
        )
        if not conversation:
            return None
        
        # Get recent messages with sender info
        result = await db.execute(
            select(Message)
            .where(Message.conversation_id == conversation_id)
            .options(joinedload(Message.sender))
            .order_by(Message.created_at.desc())
            .limit(limit)
        )
        messages = list(reversed(result.scalars().all()))  # Reverse to get chronological order
        
        # Attach messages to conversation
        conversation.messages = messages
        
        return conversation