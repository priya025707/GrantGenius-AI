from fastapi import APIRouter, HTTPException

from app.database import db
from app.schemas.user import UserRegister, UserLogin
from app.services.auth_service import (
    hash_password,
    verify_password,
)
from app.services.jwt_service import create_access_token

router = APIRouter()


# -------------------------------------------------------
# Register
# -------------------------------------------------------

@router.post("/register")
async def register(user: UserRegister):

    existing_user = await db.users.find_one(
        {"email": user.email}
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = {
        "name": user.name,
        "email": user.email,
        "password": hash_password(user.password),
    }

    result = await db.users.insert_one(new_user)

    return {
        "message": "User registered successfully",
        "user_id": str(result.inserted_id),
    }


# -------------------------------------------------------
# Login
# -------------------------------------------------------

@router.post("/login")
async def login(user: UserLogin):

    existing_user = await db.users.find_one(
        {"email": user.email}
    )

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        user.password,
        existing_user["password"],
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        {
            "sub": existing_user["email"],
            "name": existing_user["name"],
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "name": existing_user["name"],
        "email": existing_user["email"],
    }