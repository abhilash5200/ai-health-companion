from fastapi import APIRouter
from app.database.database import db

router = APIRouter()


@router.get("/analytics")
async def get_analytics():
    total_users = db.users.count_documents({})
    total_predictions = db.predictions.count_documents({})
    total_reports = db.reports.count_documents({})
    chatbot_questions = db.chat_history.count_documents({})

    return {
        "total_users": total_users,
        "total_predictions": total_predictions,
        "total_reports": total_reports,
        "chatbot_questions": chatbot_questions
    }