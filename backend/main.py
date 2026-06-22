from app.utils.hash import hash_password
from fastapi.middleware.cors import CORSMiddleware

from fastapi.security import HTTPBearer
from app.controllers.prediction_controller import router as prediction_router
from app.controllers.report_controller import router as report_router

from app.controllers.chat_controller import router as chat_router
from app.controllers.analytics_controller import router as analytics_router
from app.controllers.history_controller import router as history_router
from app.controllers.symptom_ai_controller import router as symptom_ai_router
from app.controllers.assistant_controller import router as assistant_router
from app.controllers.dashboard_controller import router as dashboard_router
from app.controllers.user_dashboard_controller import router as user_dashboard_router
from app.controllers.activity_controller import router as activity_router
from app.controllers.report_history_controller import router as report_history_router
from app.controllers.profile_controller import router as profile_router
from app.controllers.history_controller import router as history_router




from fastapi import FastAPI
from app.controllers.user_controller import router as user_router

app = FastAPI()
bearer_scheme = HTTPBearer()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



app.include_router(user_router)
app.include_router(prediction_router)
app.include_router(report_router)
app.include_router(chat_router)
app.include_router(analytics_router)
app.include_router(history_router)
app.include_router(symptom_ai_router)
app.include_router(assistant_router)
app.include_router(dashboard_router)
app.include_router(user_dashboard_router)
app.include_router(activity_router)
app.include_router(report_history_router)
app.include_router(profile_router)
app.include_router(history_router)


@app.get("/")
def home():
    return {"message": "Welcome to AI Health Companion API"}

@app.get("/test-hash")
def test_hash():
    hashed = hash_password("12345678")
    return {
        "original_password": "12345678",
        "hashed_password": hashed
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "AI Health Companion Backend is running successfully"
    }

