from fastapi import APIRouter, Depends

from app.middleware.auth_middleware import get_current_user

from app.models.report_model import report_collection
from app.models.chat_model import chat_collection
from app.models.symptom_model import symptom_collection

router = APIRouter()


@router.get("/recent-activity")
async def recent_activity(
    current_user: dict = Depends(get_current_user)
):
    email = current_user["email"]

    latest_report = report_collection.find_one(
        {"user_email": email},
        sort=[("_id", -1)]
    )

    latest_symptom = symptom_collection.find_one(
        {"user_email": email},
        sort=[("_id", -1)]
    )

    latest_chat = chat_collection.find_one(
        {"user_email": email},
        sort=[("_id", -1)]
    )

    return {
        "latest_report":
            latest_report["filename"]
            if latest_report else "No reports",

        "latest_symptom":
            latest_symptom["symptoms"]
            if latest_symptom else "No symptoms",

        "latest_chat":
            latest_chat["question"]
            if latest_chat else "No chats"
    }