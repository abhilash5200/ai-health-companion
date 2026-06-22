from fastapi import APIRouter, Depends

from app.models.report_model import report_collection
from app.models.chat_model import chat_collection
from app.models.symptom_model import symptom_collection
from app.database.database import db
from app.middleware.auth_middleware import get_current_user

router = APIRouter()


@router.get("/dashboard-stats")
async def dashboard_stats():

    report_count = report_collection.count_documents({})

    symptom_count = symptom_collection.count_documents({})

    chat_count = chat_collection.count_documents({})

    user_count = db.users.count_documents({})

    return {
        "reports": report_count,
        "symptoms": symptom_count,
        "chats": chat_count,
        "users": user_count
    }

@router.get("/dashboard-activity")
async def dashboard_activity(
    current_user: dict = Depends(get_current_user)
):
    email = current_user["email"]

    reports = list(
        report_collection.find(
            {"user_email": email},
            {"_id": 0}
        ).limit(5)
    )

    symptoms = list(
        symptom_collection.find(
            {"user_email": email},
            {"_id": 0}
        ).limit(5)
    )

    return {
        "reports": reports,
        "symptoms": symptoms
    }