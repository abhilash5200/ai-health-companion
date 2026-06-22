
from app.database.database import db
from app.utils.hash import hash_password, verify_password
from app.utils.jwt_handler import create_access_token


def register_user(user):
    existing_user = db.users.find_one({"email": user.email})

    if existing_user:
        return {"message": "Email already exists"}

    user_data = {
    "name": user.name,
    "email": user.email,
    "password": hash_password(user.password),
    "age": user.age,
    "gender": user.gender
}

    db.users.insert_one(user_data)

    return {"message": "User registered successfully"}


def login_user(user):
    existing_user = db.users.find_one({"email": user.email})

    if not existing_user:
        return {"message": "User not found"}

    if not verify_password(user.password, existing_user["password"]):
        return {"message": "Invalid password"}

    token = create_access_token({"email": existing_user["email"]})

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer"
    }

