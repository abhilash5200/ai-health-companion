from fastapi import APIRouter, UploadFile, File, Depends
from fastapi.responses import FileResponse

import os
import shutil

from app.ocr.ocr_reader import extract_text
from app.ai.gemini_report_analyzer import analyze_medical_report
from app.models.report_model import report_collection
from app.utils.pdf_generator import generate_pdf
import app.utils.report_context as report_context
from app.middleware.auth_middleware import get_current_user

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

latest_analysis = ""
latest_filename = ""


@router.post("/upload-report")
async def upload_report(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    global latest_analysis
    global latest_filename

    file_path = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    extracted_text = extract_text(file_path)

    report_context.latest_report_text = extracted_text

    ai_analysis = analyze_medical_report(
        extracted_text
    )

    latest_analysis = ai_analysis
    latest_filename = file.filename

    report_collection.insert_one({
        "user_email": current_user["email"],
        "filename": file.filename,
        "ocr_text": extracted_text,
        "analysis": ai_analysis
    })

    return {
        "message": "Report analyzed successfully",
        "filename": file.filename,
        "analysis": ai_analysis
    }


@router.get("/download-report")
async def download_report():

    report_data = {
        "AI Analysis": {
            "value": latest_analysis,
            "status": "Generated"
        }
    }

    pdf_path = generate_pdf(
        report_data,
        latest_analysis,
        "health_report"
    )

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="AI_Health_Report.pdf"
    )