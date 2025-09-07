# app/routers/conversations.py
from typing import Annotated, List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.base import get_async_db
from app.core.dependencies import get_current_user
from app.services.conversation_service import ConversationService
from app.schemas.conversation import ConversationCreate, ConversationRead, ConversationWithMessages
from app.db.models import User
import uuid

router = APIRouter()


@router.post("/", response_model=ConversationRead)
async def create_conversation(
    conversation_data: ConversationCreate,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Create a new conversation."""
    conversation = await ConversationService.create_conversation(
        db, conversation_data, current_user.id
    )
    return conversation


@router.get("/", response_model=List[ConversationRead])
async def get_user_conversations(
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Get all conversations for the current user."""
    conversations = await ConversationService.get_user_conversations(db, current_user.id)
    return conversations


@router.get("/{conversation_id}", response_model=ConversationRead)
async def get_conversation(
    conversation_id: uuid.UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Get a specific conversation."""
    conversation = await ConversationService.get_conversation_by_id(
        db, conversation_id, current_user.id
    )
    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found"
        )
    return conversation


@router.get("/{conversation_id}/messages", response_model=ConversationWithMessages)
async def get_conversation_messages(
    conversation_id: uuid.UUID,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_async_db)],
    limit: int = Query(default=50, ge=1, le=100)
):
    """Get conversation with recent messages."""
    conversation = await ConversationService.get_conversation_with_messages(
        db, conversation_id, current_user.id, limit
    )
    if not conversation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Conversation not found"
        )
    return conversation