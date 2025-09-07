# app/schemas/user.py
from pydantic import BaseModel, EmailStr, Field, ConfigDict, field_validator
from datetime import datetime
from typing import Optional, List
import uuid
import re


class UserCreate(BaseModel):
    """Schema for user registration."""
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=8, max_length=100)

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email(cls, v) -> str:
        return str(v).strip().lower()

    @field_validator("username")
    @classmethod
    def validate_username(cls, v: str) -> str:
        v = v.strip()
        if not (3 <= len(v) <= 50):
            raise ValueError("username must be between 3 and 50 characters")
        if not re.fullmatch(r"[A-Za-z0-9_]+", v):
            raise ValueError("username may only contain letters, numbers, and underscores")
        return v

    @field_validator("password")
    @classmethod
    def validate_password_strength(cls, v: str) -> str:
        if " " in v:
            raise ValueError("password must not contain spaces")
        if len(v) < 8:
            raise ValueError("password must be at least 8 characters")
        if not re.search(r"[a-z]", v):
            raise ValueError("password must contain a lowercase letter")
        if not re.search(r"[A-Z]", v):
            raise ValueError("password must contain an uppercase letter")
        if not re.search(r"[0-9]", v):
            raise ValueError("password must contain a digit")
        if not re.search(r"[^\w\s]", v):
            raise ValueError("password must contain a special character")
        return v


class UserLogin(BaseModel):
    """Schema for user login."""
    email: EmailStr
    password: str

    @field_validator("email", mode="before")
    @classmethod
    def normalize_email_login(cls, v) -> str:
        return str(v).strip().lower()


class UserRead(BaseModel):
    """Schema for returning user data (excludes sensitive fields)."""
    id: uuid.UUID
    email: str
    username: str
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    """Schema for JWT token response."""
    access_token: str
    token_type: str = "bearer"
    user: UserRead