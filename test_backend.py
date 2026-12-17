
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Credit Card Fraud Detection Backend is Working!"

@app.route("/api/test")
def test():
    return jsonify({
        "status": "success",
        "message": "Backend connected successfully",
        "project": "Credit Card Fraud Detection"
    })

if __name__ == "__main__":
    print("Starting backend test...")
    app.run(host="127.0.0.1", port=5000, debug=False)
