from fastapi import APIRouter, Depends

from app.middleware.auth_middleware import get_current_user
from app.models.report_model import report_collection

router = APIRouter()


@router.get("/my-reports")
async def my_reports(
    current_user: dict = Depends(get_current_user)
):
    reports = list(
        report_collection.find(
            {
                "user_email":
                current_user["email"]
            },
            {
                "_id": 0
            }
        )
    )

    reports.reverse()

    return {
        "reports": reports
    }