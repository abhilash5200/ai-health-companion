from fastapi import APIRouter, Depends

from app.ai.gemini_symptom_analyzer import analyze_symptoms
from app.models.symptom_model import symptom_collection
from app.middleware.auth_middleware import get_current_user

router = APIRouter()


@router.post("/ai-symptom-analysis")
async def ai_symptom_analysis(
    data: dict,
    current_user: dict = Depends(get_current_user)
):

    symptoms = data.get("symptoms", "")

    analysis = analyze_symptoms(symptoms)

    symptom_collection.insert_one({
        "user_email": current_user["email"],
        "symptoms": symptoms,
        "analysis": analysis
    })

    return {
        "analysis": analysis
    }