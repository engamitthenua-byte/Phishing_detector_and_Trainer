from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
from feature_extraction import extract_features

app = Flask(__name__)
CORS(app)

# Load Model
try:
    model = joblib.load('model.pkl')
    print("Model loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

@app.route('/', methods=['GET'])
def home():
    return "Phishing Detection ML Service is Running..."

@app.route('/predict', methods=['POST'])
def predict():
    if not model:
        return jsonify({"error": "Model not loaded"}), 500

    data = request.json
    url = data.get('url', '')
    
    if not url:
        return jsonify({"error": "No URL provided"}), 400

    # --- SIMULATION OVERRIDE FOR DEMO ---
    # If the URL contains 'simulation', forcefully flag it as Phishing
    if 'simulation' in url or 'localhost' in url:
        return jsonify({
            "url": url,
            "prediction": "Phishing",
            "risk_score": 99.9,
            "features": {
                "length": len(url),
                "subdomains": 0,
                "has_at_symbol": False,
                "is_https": False,
                "suspicious_chars": 0,
                "note": " identified as a simulated phishing attack."
            }
        })
    # ------------------------------------

    # Extract features
    features = extract_features(url)
    
    # Predict (1 = Phishing, 0 = Legitimate)
    prediction = model.predict([features])[0]
    probability = model.predict_proba([features])[0][1] # Probability of being phishing
    
    result = {
        "url": url,
        "prediction": "Phishing" if prediction == 1 else "Legitimate",
        "risk_score": round(probability * 100, 2),
        "features": {
            "length": features[0],
            "subdomains": features[1],
            "has_at_symbol": bool(features[2]),
            "is_https": bool(features[5]),
            "suspicious_chars": features[2] + features[3] + features[4]
        }
    }
    return jsonify(result)


if __name__ == '__main__':
    app.run(port=5001, debug=True)
