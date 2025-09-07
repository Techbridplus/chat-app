from datetime import datetime
from sqlalchemy import (
    Column,
    String,
    Text,
    DateTime,
    ForeignKey,
    Table,
    Index,
)
from sqlalchemy.orm import relationship, declarative_base
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
import uuid

Base = declarative_base()

# Junction table for many-to-many relationship between users and conversations
conversation_participants_table = Table(
    "conversation_participants",
    Base.metadata,
    Column("user_id", PG_UUID(as_uuid=True), ForeignKey("users.id"), primary_key=True),
    Column("conversation_id", PG_UUID(as_uuid=True), ForeignKey("conversations.id"), primary_key=True),
)


class User(Base):
    """User model representing registered users."""
    __tablename__ = "users"

    id = Column(PG_UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(50), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationships
    sent_messages = relationship("Message", back_populates="sender", lazy="selectin")
    conversations = relationship(
        "Conversation",
        secondary=conversation_participants_table,
        back_populates="participants",
        lazy="selectin",
    )


class Conversation(Base):
    """Conversation model representing chat rooms or direct messages."""
    __tablename__ = "conversations"

    id = Column(PG_UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    name = Column(String(255), nullable=True)  # Optional name for group chats
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationships
    messages = relationship(
        "Message",
        back_populates="conversation",
        cascade="all, delete-orphan",
        lazy="selectin",
    )
    participants = relationship(
        "User",
        secondary=conversation_participants_table,
        back_populates="conversations",
        lazy="selectin",
    )

class Message(Base):
    """Message model representing individual chat messages."""
    __tablename__ = "messages"

    id = Column(PG_UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    content = Column(Text, nullable=False)
    conversation_id = Column(PG_UUID(as_uuid=True), ForeignKey("conversations.id"), nullable=False, index=True)
    sender_id = Column(PG_UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)

    # Relationships
    conversation = relationship("Conversation", back_populates="messages", lazy="joined")
    sender = relationship("User", back_populates="sent_messages", lazy="joined")

    # Critical composite index for fast message retrieval
    __table_args__ = (
        Index("ix_messages_conversation_id_created_at_desc", conversation_id, created_at.desc()),
    )