# app/core/dependencies.py
from typing import Annotated, Optional
from fastapi import Depends, HTTPException, status, Query, WebSocket, WebSocketException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.base import get_async_db
from app.services.user_service import UserService
from app.core.security import verify_token
from app.db.models import User

# HTTP Bearer security scheme
security = HTTPBearer()


async def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials, Depends(security)],
    db: Annotated[AsyncSession, Depends(get_async_db)]
) -> User:
    """Dependency to get current authenticated user from JWT token."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    # Verify token
    payload = verify_token(credentials.credentials)
    if payload is None:
        raise credentials_exception
    
    # Extract user email from token
    user_email: str = payload.get("sub")
    if user_email is None:
        raise credentials_exception
    
    # Get user from database
    user = await UserService.get_user_by_email(db, email=user_email)
    if user is None:
        raise credentials_exception
    
    return user


async def get_current_user_from_websocket(
    websocket: WebSocket,
    token: Annotated[str | None, Query()] = None,
    db: Annotated[AsyncSession, Depends(get_async_db)] = None
) -> User:
    """Dependency to get current user from WebSocket connection with token in query params."""
    if token is None:
        raise WebSocketException(code=status.WS_1008_POLICY_VIOLATION, reason="Missing token")
    
    # Verify token
    payload = verify_token(token)
    if payload is None:
        raise WebSocketException(code=status.WS_1008_POLICY_VIOLATION, reason="Invalid token")
    
    # Extract user email from token
    user_email: str = payload.get("sub")
    if user_email is None:
        raise WebSocketException(code=status.WS_1008_POLICY_VIOLATION, reason="Invalid token payload")
    
    # Get user from database
    user = await UserService.get_user_by_email(db, email=user_email)
    if user is None:
        raise WebSocketException(code=status.WS_1008_POLICY_VIOLATION, reason="User not found")
    
    return user