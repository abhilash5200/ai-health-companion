from app.ai.gemini_service import ask_gemini


def analyze_symptoms(symptoms):
    prompt = f"""
You are an expert medical AI assistant.

Analyze the patient's symptoms.

Return your response EXACTLY in this format:

TOP 3 POSSIBLE CONDITIONS:

1. [Condition Name] - [Probability %]
2. [Condition Name] - [Probability %]
3. [Condition Name] - [Probability %]

SEVERITY:
Low / Moderate / High

RECOMMENDED TESTS:
- Test 1
- Test 2
- Test 3

LIFESTYLE SUGGESTIONS:
- Suggestion 1
- Suggestion 2
- Suggestion 3

WHEN TO CONSULT A DOCTOR:
[Guidance]

IMPORTANT RULES:
- These are only possible conditions, not diagnoses.
- Probabilities are estimates only.
- Use patient-friendly language.
- Do not prescribe medication.
- Recommend professional medical consultation.
- Always return all sections.

Symptoms:

{symptoms}
"""

    return ask_gemini(prompt)