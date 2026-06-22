from app.ai.gemini_service import ask_gemini


def analyze_medical_report(report_text):
    prompt = f"""
You are an expert medical AI assistant.

Analyze the following medical report.

Return your response EXACTLY in this format:

EXECUTIVE SUMMARY:
[brief summary in simple language]

NORMAL FINDINGS:
[list normal findings]

ABNORMAL FINDINGS:
[list abnormal findings]

POTENTIAL HEALTH CONCERNS:
[list possible concerns]

RECOMMENDATIONS:
[list recommendations]

FOLLOW-UP TESTS:
[list follow-up tests if needed]

Rules:
- Use patient-friendly language.
- Explain medical terms.
- Mention values when available.
- Do not prescribe medication.
- Recommend consultation with a healthcare professional when needed.
- Keep sections clearly separated.
- Never skip section headings.

Medical Report:

{report_text}
"""

    return ask_gemini(prompt)