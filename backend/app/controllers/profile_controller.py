from fastapi import APIRouter, Depends

from app.middleware.auth_middleware import get_current_user

from app.models.report_model import report_collection
from app.models.symptom_model import symptom_collection
from app.models.chat_model import chat_collection

router = APIRouter()


@router.get("/profile-stats")
async def profile_stats(
    current_user: dict = Depends(get_current_user)
):
    email = current_user["email"]

    reports = report_collection.count_documents({
        "user_email": email
    })

    symptoms = symptom_collection.count_documents({
        "user_email": email
    })

    chats = chat_collection.count_documents({
        "user_email": email
    })

    return {
        "reports": reports,
        "symptoms": symptoms,
        "chats": chats
    }