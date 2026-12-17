
import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report

# Load dataset
print("Loading dataset...")

data = pd.read_csv("data/creditcard.csv")

# Separate features and target
X = data.drop("Class", axis=1)
y = data["Class"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Create model
print("Training machine learning model...")

model = RandomForestClassifier(
    n_estimators=100,
    class_weight="balanced_subsample",
    random_state=42,
    n_jobs=-1
)

# Train
model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)

# Evaluate
accuracy = model.score(X_test, y_test)
print("\nModel Performance:")
print(classification_report(y_test, predictions))

# Save model
os.makedirs("model", exist_ok=True)

joblib.dump(
    {
        "model": model,
        "features": list(X.columns),
        "accuracy": round(float(accuracy) * 100, 2)
    },
    "model/fraud_model.pkl"
)

print("\nModel saved successfully!")
