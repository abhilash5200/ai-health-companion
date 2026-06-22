
from fastapi import APIRouter
from app.ai.disease_predictor import predict_disease
from app.models.prediction_model import prediction_collection

router = APIRouter()


@router.post("/predict")
async def predict(data: dict):
    symptoms = data.get("symptoms", [])

    symptom_order = [
        "Fever",
        "Cough",
        "Headache",
        "Vomiting",
        "Chest Pain",
        "Fatigue",
        "Sore Throat",
        "Body Pain",
    ]

    input_data = []

    for symptom in symptom_order:
        input_data.append(1 if symptom in symptoms else 0)

    predictions = predict_disease(input_data)
    prediction_collection.insert_one({
    "symptoms": symptoms,
    "predictions": predictions
})

    return {
        "predictions": predictions,
        "severity": "Medium",
        "disclaimer": "This application provides educational and informational insights only and should not be used for medical diagnosis or treatment. Always consult a qualified healthcare professional."
    }

