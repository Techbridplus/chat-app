# app/routers/auth.py
from datetime import timedelta
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.base import get_async_db
from app.services.user_service import UserService
from app.schemas.user import UserCreate, UserRead, UserLogin, Token
from app.core.security import create_access_token
from app.core.config import settings
from sqlalchemy.exc import IntegrityError

router = APIRouter()


@router.post("/register", response_model=UserRead)
async def register_user(
    user_data: UserCreate,
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Register a new user."""
    # Check if email already exists
    existing_user = await UserService.get_user_by_email(db, user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    # Check if username already exists
    existing_username = await UserService.get_user_by_username(db, user_data.username)
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already taken"
        )
    
    # Create new user, protect against race-condition unique violations
    try:
        user = await UserService.create_user(db, user_data)
    except IntegrityError as e:
        # Determine which field violated if possible
        msg = "Account already exists"
        if "users_username" in str(e).lower() or "ix_users_username" in str(e).lower():
            msg = "Username already taken"
        elif "users_email" in str(e).lower() or "uq_users_email_lower" in str(e).lower():
            msg = "Email already registered"
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=msg)
    return user

@router.post("/login", response_model=Token)
async def login_user(
    user_credentials: UserLogin,
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """Authenticate user and return access token."""
    user = await UserService.authenticate_user(
        db, user_credentials.email, user_credentials.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user=UserRead.model_validate(user)
    )


@router.post("/token", response_model=Token)
async def login_for_access_token(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Annotated[AsyncSession, Depends(get_async_db)]
):
    """OAuth2 compatible login endpoint."""
    user = await UserService.authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user=UserRead.model_validate(user)
    )

