# app/schemas/message.py  
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from .user import UserRead
import uuid


class MessageCreate(BaseModel):
    """Schema for creating a new message."""
    content: str = Field(..., min_length=1, max_length=4096)
    conversation_id: uuid.UUID


class MessageRead(BaseModel):
    """Schema for returning message data."""
    id: uuid.UUID
    content: str
    conversation_id: uuid.UUID
    sender_id: uuid.UUID
    created_at: datetime
    sender: UserRead
    
    model_config = ConfigDict(from_attributes=True)


# WebSocket event schemas
class WebSocketMessage(BaseModel):
    """Schema for WebSocket message events."""
    type: str
    data: dict


class ChatMessage(BaseModel):
    """Schema for chat message WebSocket events."""
    conversation_id: uuid.UUID
    content: str


class JoinRoomMessage(BaseModel):
    """Schema for joining a chat room."""
    conversation_id: uuid.UUID