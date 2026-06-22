from fastapi import APIRouter, Depends

from app.models.chat_model import chat_collection
from app.ai.gemini_service import ask_gemini
from app.middleware.auth_middleware import get_current_user

import app.utils.report_context as report_context

router = APIRouter()


@router.post("/chat")
async def chat(
    data: dict,
    current_user: dict = Depends(get_current_user)
):
    question = data.get("question", "")

    prompt = f"""
You are an AI Medical Assistant.

Medical Report Context:
{report_context.latest_report_text}

User Question:
{question}

Instructions:
- If the question is related to the uploaded report,
  use the report information.
- Explain values clearly.
- Mention abnormal findings.
- Give educational guidance only.
- Never prescribe medication.
- Recommend consulting a doctor when necessary.
"""

    answer = ask_gemini(prompt)

    chat_collection.insert_one({
        "user_email": current_user["email"],
        "question": question,
        "answer": answer
    })

    return {
        "answer": answer
    }