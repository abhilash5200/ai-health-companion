from fastapi import APIRouter
from app.ai.gemini_service import ask_gemini

router = APIRouter()


@router.post("/assistant-chat")
async def assistant_chat(data: dict):

    question = data.get("question", "")
    report_analysis = data.get("report_analysis", "")
    symptom_analysis = data.get("symptom_analysis", "")

    prompt = f"""
You are an advanced AI Health Copilot.

Current Report Analysis:
{report_analysis}

Current Symptom Analysis:
{symptom_analysis}

User Question:
{question}

Instructions:

1. If the user asks about a previous symptom prediction:
   - Explain why that condition received that percentage.
   - Explain which symptoms increased confidence.
   - Explain why the prediction is not 100%.
   - Mention alternative possible conditions.

2. If the user asks about report findings:
   - Explain values and abnormalities.
   - Explain why findings were marked normal or abnormal.

3. If the user asks follow-up questions such as:
   - Why 80%?
   - Why Moderate severity?
   - Why was CBC recommended?
   - Why is Iron Deficiency second?
   Then answer using the previous analysis context.

4. If the question is unrelated to previous analyses:
   - Answer as a general medical assistant.

5. Use simple language.

6. Never claim a confirmed diagnosis.

7. Never prescribe medication.

8. Recommend consulting healthcare professionals when appropriate.

Provide detailed but easy-to-understand explanations.
"""

    answer = ask_gemini(prompt)

    return {
        "answer": answer
    }