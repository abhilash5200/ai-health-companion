
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
data = pd.read_csv("disease_dataset.csv")

# Features and target
X = data.drop("Disease", axis=1)
y = data["Disease"]

# Train model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)
model.fit(X, y)

# Save model
joblib.dump(model, "disease_model.pkl")

print("✅ Model trained successfully!")
print("✅ disease_model.pkl created.")

