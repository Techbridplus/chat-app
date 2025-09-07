# app/schemas/conversation.py
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from typing import Optional, List
from .user import UserRead
from .message import MessageRead
import uuid


class ConversationCreate(BaseModel):
    """Schema for creating a new conversation."""
    name: Optional[str] = Field(None, max_length=255)
    participant_ids: List[uuid.UUID] = Field(..., min_items=1)


class ConversationRead(BaseModel):
    """Schema for returning conversation data."""
    id: uuid.UUID
    name: Optional[str]
    created_at: datetime
    participants: List[UserRead]
    
    model_config = ConfigDict(from_attributes=True)


class ConversationWithMessages(BaseModel):
    """Schema for conversation with recent messages."""
    id: uuid.UUID
    name: Optional[str]
    created_at: datetime
    participants: List[UserRead]
    messages: List[MessageRead]
    
    model_config = ConfigDict(from_attributes=True)