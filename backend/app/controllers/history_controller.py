from fastapi import APIRouter, Depends

from app.middleware.auth_middleware import get_current_user

from app.models.report_model import report_collection
from app.models.chat_model import chat_collection
from app.models.symptom_model import symptom_collection

router = APIRouter()


@router.get("/my-history")
async def my_history(
    current_user: dict = Depends(get_current_user)
):
    email = current_user["email"]

    reports = list(
        report_collection.find(
            {"user_email": email},
            {"_id": 0}
        )
    )

    symptoms = list(
        symptom_collection.find(
            {"user_email": email},
            {"_id": 0}
        )
    )

    chats = list(
        chat_collection.find(
            {"user_email": email},
            {"_id": 0}
        )
    )

    return {
        "reports": reports,
        "symptoms": symptoms,
        "chats": chats
    }