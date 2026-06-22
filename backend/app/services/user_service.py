
from app.database.database import db


def get_user_by_email(email: str):
    return db.users.find_one(
        {"email": email},
        {"_id": 0, "password": 0}
    )

