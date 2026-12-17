
import os
import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler


DATA_PATH = "data/creditcard.csv"
MODEL_DIR = "model"
MODEL_PATH = os.path.join(MODEL_DIR, "fraud_model.pkl")


def train_model():
    print("Loading credit card dataset...")

    if not os.path.exists(DATA_PATH):
        raise FileNotFoundError(
            f"Dataset not found: {DATA_PATH}\n"
            "Place creditcard.csv inside the data folder."
        )

    data = pd.read_csv(DATA_PATH)

    if "Class" not in data.columns:
        raise ValueError("Dataset must contain a 'Class' column.")

    # Separate input features and target
    X = data.drop("Class", axis=1)
    y = data["Class"]

    print("Splitting dataset...")

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    print("Training Random Forest pipeline...")

    preprocessor = ColumnTransformer(
        transformers=[
            ("scale_time_amount", StandardScaler(), ["Time", "Amount"])
        ],
        remainder="passthrough"
    )

    model = Pipeline([
        ("preprocessor", preprocessor),
        ("classifier", RandomForestClassifier(
            n_estimators=100,
            random_state=42,
            class_weight="balanced",
            n_jobs=-1
        ))
    ])

    model.fit(X_train, y_train)

    accuracy = model.score(X_test, y_test)
    print(f"Model accuracy: {accuracy:.4f}")

    os.makedirs(MODEL_DIR, exist_ok=True)

    model_data = {
        "model": model,
        "features": list(X.columns),
        "accuracy": round(float(accuracy) * 100, 2)
    }

    joblib.dump(model_data, MODEL_PATH)

    print(f"Model saved successfully: {MODEL_PATH}")


if __name__ == "__main__":
    train_model()
