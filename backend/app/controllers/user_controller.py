
from fastapi import APIRouter, Depends

from app.services.user_service import get_user_by_email


from app.schemas.user_schema import UserRegister, UserLogin
from app.services.auth_service import register_user, login_user
from app.middleware.auth_middleware import get_current_user

router = APIRouter()


@router.post("/register")
async def register(user: UserRegister):
    return register_user(user)


@router.post("/login")
async def login(user: UserLogin):
    return login_user(user)


@router.get("/profile")
async def get_profile(current_user: dict = Depends(get_current_user)):
    user = get_user_by_email(current_user["email"])

    return {
        "message": "Profile fetched successfully",
        "user": user
    }

