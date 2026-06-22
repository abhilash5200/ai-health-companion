
from fastapi import Header, HTTPException
from app.utils.auth import verify_token


async def get_current_user(authorization: str = Header(...)):
    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401,
            detail="Invalid token format"
        )

    token = authorization.replace("Bearer ", "")
    payload = verify_token(token)

    return payload

