from fastapi import APIRouter, Depends

from app.middleware.auth_middleware import get_current_user

from app.models.report_model import report_collection
from app.models.chat_model import chat_collection
from app.models.symptom_model import symptom_collection

router = APIRouter()


@router.get("/my-dashboard-stats")
async def my_dashboard_stats(
    current_user: dict = Depends(get_current_user)
):

    email = current_user["email"]

    report_count = report_collection.count_documents({
        "user_email": email
    })

    symptom_count = symptom_collection.count_documents({
        "user_email": email
    })

    chat_count = chat_collection.count_documents({
        "user_email": email
    })

    return {
        "reports": report_count,
        "symptoms": symptom_count,
        "chats": chat_count
    }