
from flask import Flask, render_template, request, jsonify, Response
import pandas as pd
import numpy as np
import joblib
from pathlib import Path
from datetime import datetime
import zipfile

from agent_ai import run_agent_investigation

# ==========================================
# CREDIT CARD FRAUD DETECTION BACKEND
# ==========================================

app = Flask(__name__)

app.config["MAX_CONTENT_LENGTH"] = 20 * 1024 * 1024

BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = BASE_DIR / "data" / "creditcard.csv"
DATA_ZIP_PATH = BASE_DIR / "data" / "creditcard.csv.zip"
MODEL_PATH = BASE_DIR / "model" / "fraud_model.pkl"

# Global model information
model = None
FEATURES = []
MODEL_ACCURACY = None

# Cached dashboard response: (cache_key, payload_dict)
_dashboard_cache = None
# Cached lightweight dataset (Time, Amount, Class): (cache_key, df)
_dataset_cache = None


# ==========================================
# 1. LOAD TRAINED MACHINE LEARNING MODEL
# ==========================================

def load_model():

    global model, FEATURES, MODEL_ACCURACY

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model file not found: {MODEL_PATH}"
        )

    model_data = joblib.load(MODEL_PATH)

    # Support a saved dictionary or a direct estimator
    if isinstance(model_data, dict):

        model = None

        for key in ["model", "classifier", "best_model", "pipeline"]:
            if key in model_data and model_data[key] is not None:
                model = model_data[key]
                break

        if model is None:
            raise ValueError(
                "No trained model found inside the model file."
            )

        FEATURES = model_data.get(
            "features",
            model_data.get("feature_names", [])
        )

        MODEL_ACCURACY = model_data.get(
            "accuracy",
            model_data.get("model_accuracy")
        )

    else:
        model = model_data

        FEATURES = []
        MODEL_ACCURACY = None

    # Get feature names from the trained estimator if available
    if not FEATURES and hasattr(model, "feature_names_in_"):
        FEATURES = list(model.feature_names_in_)

    # Standard Credit Card Fraud Detection dataset
    if not FEATURES:
        FEATURES = (
            ["Time"]
            + [f"V{i}" for i in range(1, 29)]
            + ["Amount"]
        )

    FEATURES = list(FEATURES)

    if "Class" in FEATURES:
        FEATURES.remove("Class")

    print("Model loaded successfully!")
    print("Model type:", type(model).__name__)
    print("Number of model features:", len(FEATURES))


# ==========================================
# 2. LOAD DATASET
# ==========================================

def ensure_dataset_extracted():
    if not DATA_PATH.exists() and DATA_ZIP_PATH.exists():
        with zipfile.ZipFile(DATA_ZIP_PATH, "r") as zf:
            zf.extractall(DATA_PATH.parent)


def load_dataset():

    global _dataset_cache

    ensure_dataset_extracted()

    if not DATA_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found: {DATA_PATH}"
        )

    stat = DATA_PATH.stat()
    cache_key = (stat.st_mtime_ns, stat.st_size)

    if _dataset_cache is not None and _dataset_cache[0] == cache_key:
        return _dataset_cache[1]

    df = pd.read_csv(
        DATA_PATH,
        usecols=["Time", "Amount", "Class"],
        dtype={"Time": "float32", "Amount": "float32", "Class": "int8"}
    )

    if df.empty:
        raise ValueError("The dataset is empty.")

    if "Class" not in df.columns:
        raise ValueError(
            "Dataset must contain a 'Class' column."
        )

    if "Amount" not in df.columns:
        raise ValueError(
            "Dataset must contain an 'Amount' column."
        )

    if "Time" not in df.columns:
        raise ValueError(
            "Dataset must contain a 'Time' column."
        )

    df["Class"] = pd.to_numeric(
        df["Class"], errors="coerce"
    )

    df = df.dropna(subset=["Class"])

    _dataset_cache = (cache_key, df)

    return df


# ==========================================
# 3. HOME PAGE
# ==========================================

@app.route("/")
def home():

    return render_template("index.html")


# ==========================================
# 4. DASHBOARD API
# ==========================================

@app.route("/api/dashboard", methods=["GET"])
def dashboard():

    global _dashboard_cache

    try:

        if not DATA_PATH.exists():
            raise FileNotFoundError(
                f"Dataset not found: {DATA_PATH}"
            )

        stat = DATA_PATH.stat()
        cache_key = (stat.st_mtime_ns, stat.st_size, MODEL_ACCURACY)

        if _dashboard_cache is not None and _dashboard_cache[0] == cache_key:
            return jsonify(_dashboard_cache[1])

        df = load_dataset()

        total = len(df)

        fraud_count = int(
            (df["Class"] == 1).sum()
        )

        normal_count = int(
            (df["Class"] == 0).sum()
        )

        fraud_rate = (
            (fraud_count / total) * 100
            if total > 0 else 0
        )

        # ----------------------------------
        # RECENT TRANSACTIONS
        # ----------------------------------

        recent_df = df.tail(8).iloc[::-1]

        recent = []

        for index, row in recent_df.iterrows():

            status = (
                "Fraud"
                if int(row["Class"]) == 1
                else "Safe"
            )

            recent.append({
                "id": int(index) + 1,
                "time": float(row["Time"]),
                "amount": float(row["Amount"]),
                "status": status
            })

        # ----------------------------------
        # FRAUD TREND
        # ----------------------------------

        trend = []

        if total > 0:

            chunks = np.array_split(
                df["Class"].to_numpy(),
                min(6, total)
            )

            for chunk in chunks:

                fraud_in_chunk = int(
                    (chunk == 1).sum()
                )

                trend.append(fraud_in_chunk)

        # ----------------------------------
        # ANALYTICS METRICS
        # ----------------------------------

        safe_mask = df["Class"] == 0
        fraud_mask = df["Class"] == 1

        avg_amount = float(df["Amount"].mean()) if total > 0 else 0.0
        max_amount = float(df["Amount"].max()) if total > 0 else 0.0
        safe_avg_amount = float(df.loc[safe_mask, "Amount"].mean()) if normal_count > 0 else 0.0
        fraud_avg_amount = float(df.loc[fraud_mask, "Amount"].mean()) if fraud_count > 0 else 0.0

        bins = [-1, 10, 50, 200, 1000, float("inf")]
        labels = ["<₹10", "₹10–50", "₹50–200", "₹200–1k", ">₹1k"]
        bucketed = pd.cut(df["Amount"], bins=bins, labels=labels)
        safe_buckets = [int(((bucketed == lbl) & safe_mask).sum()) for lbl in labels]
        fraud_buckets = [int(((bucketed == lbl) & fraud_mask).sum()) for lbl in labels]

        # ----------------------------------
        # DASHBOARD RESPONSE
        # ----------------------------------

        payload = {

            "has_data": True,

            "total": total,

            "normal": normal_count,

            "fraud": fraud_count,

            "fraud_rate": round(fraud_rate, 2),

            "accuracy": (
                float(MODEL_ACCURACY)
                if MODEL_ACCURACY is not None
                else None
            ),

            "model_type": type(model).__name__ if model is not None else "Unknown",

            "feature_count": len(FEATURES),

            "features": FEATURES,

            "avg_amount": round(avg_amount, 2),

            "max_amount": round(max_amount, 2),

            "safe_avg_amount": round(safe_avg_amount, 2),

            "fraud_avg_amount": round(fraud_avg_amount, 2),

            "amount_buckets": {
                "labels": labels,
                "safe": safe_buckets,
                "fraud": fraud_buckets
            },

            "recent": recent,

            "trend": trend

        }

        _dashboard_cache = (cache_key, payload)

        return jsonify(payload)

    except Exception as e:

        app.logger.exception("Dashboard API error")

        return jsonify({
            "error": str(e),
            "has_data": False
        }), 500


# ==========================================
# 5. FRAUD PREDICTION API
# ==========================================

@app.route("/api/predict", methods=["POST"])
def predict():

    try:

        # Check whether a file was uploaded
        if "file" not in request.files:

            return jsonify({
                "error": "No file uploaded."
            }), 400

        file = request.files["file"]

        if file.filename == "":

            return jsonify({
                "error": "Please select a CSV file."
            }), 400

        if not file.filename.lower().endswith(".csv"):

            return jsonify({
                "error": "Only CSV files are supported."
            }), 400

        # Read uploaded CSV
        df = pd.read_csv(file)

        if df.empty:

            return jsonify({
                "error": "Uploaded CSV is empty."
            }), 400

        # Remove target column if present
        if "Class" in df.columns:
            df = df.drop(columns=["Class"])

        # Check required model features
        missing_features = [
            feature for feature in FEATURES
            if feature not in df.columns
        ]

        if missing_features:

            return jsonify({
                "error": (
                    "Missing required model features: "
                    + ", ".join(missing_features)
                )
            }), 400

        # Prepare input in the exact model feature order
        X = df[FEATURES].copy()

        # Convert values to numeric
        for column in X.columns:

            X[column] = pd.to_numeric(
                X[column], errors="coerce"
            )

        if X.isnull().any().any():

            return jsonify({
                "error": (
                    "CSV contains missing or non-numeric "
                    "values in the model features."
                )
            }), 400

        # ----------------------------------
        # MODEL PREDICTION
        # ----------------------------------

        predictions = model.predict(X)

        predictions = np.asarray(predictions)

        # ----------------------------------
        # FRAUD PROBABILITY
        # ----------------------------------

        if hasattr(model, "predict_proba"):

            probabilities = model.predict_proba(X)

            classes = list(
                getattr(model, "classes_", [])
            )

            if 1 in classes:

                fraud_index = classes.index(1)

                fraud_probabilities = (
                    probabilities[:, fraud_index] * 100
                )

            else:

                fraud_probabilities = np.zeros(len(X))

        else:

            # Fallback when the model has no predict_proba
            fraud_probabilities = np.where(
                predictions == 1,
                100.0,
                0.0
            )

        # ----------------------------------
        # FORMAT RESULTS
        # ----------------------------------

        results = []

        for index, prediction in enumerate(predictions):

            is_fraud = int(prediction) == 1

            status = "Fraud" if is_fraud else "Safe"

            risk = float(
                fraud_probabilities[index]
            )

            amount = (
                float(df.iloc[index]["Amount"])
                if "Amount" in df.columns
                else 0.0
            )

            time_val = (
                float(df.iloc[index]["Time"])
                if "Time" in df.columns
                else 0.0
            )

            results.append({

                "row": index + 1,

                "time": time_val,

                "status": status,

                "risk": round(risk, 2),

                "amount": amount

            })

        fraud_count = int(
            np.sum(predictions == 1)
        )

        safe_count = len(predictions) - fraud_count

        # ----------------------------------
        # PREDICTION RESPONSE
        # ----------------------------------

        return jsonify({

            "success": True,

            "total": len(predictions),

            "fraud": fraud_count,

            "safe": safe_count,

            "results": results[:100]

        })

    except Exception as e:

        app.logger.exception("Prediction API error")

        return jsonify({
            "error": str(e)
        }), 400


# ==========================================
# 5B. SINGLE TRANSACTION LIVE PREDICTION API
# ==========================================

def predict_row_dict(row_dict):
    if model is None:
        load_model()

    row = {}
    for feature in FEATURES:
        row[feature] = float(row_dict.get(feature, 0.0))

    X = pd.DataFrame([row], columns=FEATURES)
    prediction = int(model.predict(X)[0])

    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(X)[0]
        classes = list(getattr(model, "classes_", []))
        fraud_prob = float(probabilities[classes.index(1)] * 100) if 1 in classes else 0.0
    else:
        fraud_prob = 100.0 if prediction == 1 else 0.0

    return {
        "status": "Fraud" if prediction == 1 else "Safe",
        "risk": round(fraud_prob, 2),
        "amount": float(row.get("Amount", 0.0)),
        "time": float(row.get("Time", 0.0))
    }


def fetch_full_row_by_id(row_id):
    ensure_dataset_extracted()
    target_idx = row_id - 1
    sample_df = pd.read_csv(
        DATA_PATH,
        skiprows=range(1, target_idx + 1),
        nrows=1
    )
    if sample_df.empty:
        raise ValueError(f"Transaction #{row_id} not found.")
    row_series = sample_df.iloc[0]
    if "Class" in row_series.index:
        row_series = row_series.drop("Class")
    return {col: float(row_series[col]) for col in row_series.index}


@app.route("/api/predict-single", methods=["POST"])
def predict_single():

    try:

        if model is None:
            load_model()

        data = request.get_json(silent=True) or {}

        row = {}
        for feature in FEATURES:
            val = data.get(feature, 0.0)
            try:
                row[feature] = float(val)
            except (TypeError, ValueError):
                return jsonify({
                    "error": f"Invalid numeric value for '{feature}'."
                }), 400

        result = predict_row_dict(row)

        return jsonify({
            "success": True,
            **result
        })

    except Exception as e:

        app.logger.exception("Single prediction API error")

        return jsonify({
            "error": str(e)
        }), 400


# ==========================================
# 5E. AGENTIC AI FRAUD COPILOT API
# ==========================================

@app.route("/api/agent", methods=["POST"])
def agent_copilot():

    try:

        if model is None:
            load_model()

        body = request.get_json(silent=True) or {}
        prompt = str(body.get("prompt", "")).strip()
        lang = str(body.get("lang", "en")).strip().lower()

        result = run_agent_investigation(
            prompt=prompt,
            lang=lang,
            load_dataset_fn=load_dataset,
            fetch_full_row_fn=fetch_full_row_by_id,
            predict_row_fn=predict_row_dict,
            model_accuracy=MODEL_ACCURACY,
        )

        return jsonify(result)

    except Exception as e:

        app.logger.exception("Agentic AI error")

        return jsonify({
            "error": str(e)
        }), 400


# ==========================================
# 5C. SAMPLE TRANSACTION & CSV DOWNLOAD API
# ==========================================

@app.route("/api/sample-transaction", methods=["GET"])
def sample_transaction():

    try:

        if not DATA_PATH.exists():
            return jsonify({"error": "Dataset not found."}), 404

        row_id = request.args.get("id", type=int)
        if row_id is not None and row_id >= 1:
            target_idx = row_id - 1
            sample_df = pd.read_csv(
                DATA_PATH,
                skiprows=range(1, target_idx + 1),
                nrows=1
            )
            if sample_df.empty:
                return jsonify({"error": "Transaction not found."}), 404
            row_series = sample_df.iloc[0]
            actual_class = int(row_series.get("Class", 0))
            if "Class" in row_series.index:
                row_series = row_series.drop("Class")
            return jsonify({
                "success": True,
                "type": "fraud" if actual_class == 1 else "safe",
                "transaction": {
                    col: round(float(row_series[col]), 6)
                    for col in row_series.index
                }
            })

        kind = request.args.get("type", "fraud").lower()
        target_class = 1 if kind == "fraud" else 0

        for chunk in pd.read_csv(DATA_PATH, chunksize=5000):
            matches = chunk[chunk["Class"] == target_class]
            if not matches.empty:
                sample_row = matches.sample(n=1).iloc[0].drop("Class")
                return jsonify({
                    "success": True,
                    "type": "fraud" if target_class == 1 else "safe",
                    "transaction": {
                        col: round(float(sample_row[col]), 6)
                        for col in sample_row.index
                    }
                })

        return jsonify({"error": "No matching sample found."}), 404

    except Exception as e:
        app.logger.exception("Sample transaction API error")
        return jsonify({"error": str(e)}), 500


# ==========================================
# 5D. TRANSACTIONS EXPLORER API
# ==========================================

@app.route("/api/transactions", methods=["GET"])
def list_transactions():

    try:

        df = load_dataset()

        status_filter = request.args.get("status", "all").lower()
        sort_by = request.args.get("sort", "latest").lower()
        min_amount = request.args.get("min_amount", type=float)
        max_amount = request.args.get("max_amount", type=float)
        page = max(1, request.args.get("page", 1, type=int))
        per_page = min(100, max(5, request.args.get("per_page", 25, type=int)))

        filtered = df

        if status_filter == "fraud":
            filtered = filtered[filtered["Class"] == 1]
        elif status_filter == "safe":
            filtered = filtered[filtered["Class"] == 0]

        if min_amount is not None:
            filtered = filtered[filtered["Amount"] >= min_amount]
        if max_amount is not None:
            filtered = filtered[filtered["Amount"] <= max_amount]

        if sort_by == "latest":
            filtered = filtered.iloc[::-1]
        elif sort_by == "amount_desc":
            filtered = filtered.sort_values("Amount", ascending=False)
        elif sort_by == "amount_asc":
            filtered = filtered.sort_values("Amount", ascending=True)

        total_matching = len(filtered)
        total_pages = max(1, (total_matching + per_page - 1) // per_page)
        page = min(page, total_pages)

        start = (page - 1) * per_page
        end = start + per_page
        page_df = filtered.iloc[start:end]

        items = [
            {
                "id": int(idx) + 1,
                "time": float(row["Time"]),
                "amount": float(row["Amount"]),
                "status": "Fraud" if int(row["Class"]) == 1 else "Safe"
            }
            for idx, row in page_df.iterrows()
        ]

        return jsonify({
            "success": True,
            "page": page,
            "per_page": per_page,
            "total_matching": total_matching,
            "total_pages": total_pages,
            "items": items
        })

    except Exception as e:
        app.logger.exception("Transactions API error")
        return jsonify({"error": str(e)}), 500


@app.route("/api/sample-csv", methods=["GET"])
def sample_csv():

    try:

        if not DATA_PATH.exists():
            return jsonify({"error": "Dataset not found."}), 404

        safe_rows = []
        fraud_rows = []

        for chunk in pd.read_csv(DATA_PATH, chunksize=10000):
            if len(safe_rows) < 5:
                safe_rows.append(chunk[chunk["Class"] == 0].head(5 - len(safe_rows)))
            if len(fraud_rows) < 5:
                fraud_rows.append(chunk[chunk["Class"] == 1].head(5 - len(fraud_rows)))
            if sum(len(r) for r in safe_rows) >= 5 and sum(len(r) for r in fraud_rows) >= 5:
                break

        sample_df = pd.concat(safe_rows + fraud_rows, ignore_index=True)
        if "Class" in sample_df.columns:
            sample_df = sample_df.drop(columns=["Class"])

        csv_data = sample_df.to_csv(index=False)

        return Response(
            csv_data,
            mimetype="text/csv",
            headers={
                "Content-Disposition": "attachment; filename=sample_transactions.csv"
            }
        )

    except Exception as e:
        app.logger.exception("Sample CSV API error")
        return jsonify({"error": str(e)}), 500


# ==========================================
# 6. HEALTH CHECK API
# ==========================================

@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({

        "status": "online",

        "model_loaded": model is not None,

        "dataset_exists": DATA_PATH.exists(),

        "model_exists": MODEL_PATH.exists(),

        "time": datetime.now().isoformat()

    })


# ==========================================
# 7. FILE SIZE ERROR
# ==========================================

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "error": "Maximum upload size is 20 MB."
    }), 413


# Load model and warm dataset cache at module import
try:
    load_model()
except Exception as e:
    print(f"Warning: could not preload model: {e}")

try:
    ensure_dataset_extracted()
    if DATA_PATH.exists():
        load_dataset()
except Exception as e:
    print(f"Warning: could not preload dataset: {e}")


# ==========================================
# 8. START APPLICATION
# ==========================================

if __name__ == "__main__":

    try:

        if model is None:
            load_model()

        app.run(
            host="127.0.0.1",
            port=5000,
            debug=False
        )

    except Exception as e:

        print("\nBACKEND STARTUP ERROR:")
        print(e)
