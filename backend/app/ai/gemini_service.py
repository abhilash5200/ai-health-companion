import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash-lite"
)


def ask_gemini(prompt):
    try:
        response = model.generate_content(prompt)

        if hasattr(response, "text"):
            return response.text

        return "No response generated."

    except Exception as e:
        print("Gemini Error:", e)

        return """
AI service is temporarily unavailable.

Possible reasons:
• Gemini API quota exceeded
• Too many requests in a short time
• Network issue

Please try again in a few moments.
"""