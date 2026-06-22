
import joblib
import os

model_path = os.path.join(
    os.path.dirname(__file__),
    "../../ml/disease_model.pkl"
)

model = joblib.load(model_path)


def predict_disease(symptoms):
    probabilities = model.predict_proba([symptoms])[0]
    classes = model.classes_

    results = []

    for disease, probability in zip(classes, probabilities):
        results.append({
            "disease": disease,
            "confidence": round(probability * 100, 2)
        })

    results.sort(
        key=lambda x: x["confidence"],
        reverse=True
    )

    return results[:3]

