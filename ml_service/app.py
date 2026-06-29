from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
from feature_extraction import extract_features, get_feature_names

app = Flask(__name__)
CORS(app)

# Load Model & Explainable AI Weights
try:
    model = joblib.load('model.pkl')
    try:
        xai_weights = joblib.load('feature_weights.pkl')
    except:
        xai_weights = None
        print("Warning: feature_weights.pkl not found. XAI breakdown may be limited.")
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
    threshold = data.get('threshold', 0.5) # Dynamic Thresholding Support
    
    if not url:
        return jsonify({"error": "No URL provided"}), 400

    # --- SIMULATION OVERRIDE FOR DEMO / ENTERPRISE MODE ---
    if 'simulation' in url or 'localhost' in url:
        return jsonify({
            "url": url,
            "prediction": "Phishing",
            "risk_score": 99.9, # Return exact unrounded probability style 
            "is_simulation": True,
            "xai_explanation": {
                "URL Length": {"value": len(url), "contribution_score": 5.0, "risk_level": "High"},
                "Suspicious Keywords": {"value": 1, "contribution_score": 8.0, "risk_level": "High"},
                "Note": "Forcefully identified as an Organization simulated attack."
            }
        })
    # --------------------------------------------------------

    # 1. Extract features dynamically
    features = extract_features(url)
    
    # 2. Predict Probabilities instead of discrete classes for Thresholding
    probability = model.predict_proba([features])[0][1] # Probability of being phishing (Class 1)
    
    # Apply tuned threshold (Feature #6)
    is_phishing = probability >= threshold

    # 3. Explainable AI (XAI) Breakdown (Feature #2)
    feature_names = get_feature_names()
    xai_explanation = {}
    
    for i, name in enumerate(feature_names):
        val = features[i]
        weight = xai_weights.get(name, 0) if xai_weights else 0
        
        # Simple attribution: feature value * original model weight impact
        impact = val * weight
        
        risk_level = "Low"
        if impact > 0.5:
            risk_level = "High"
        elif impact > 0:
            risk_level = "Medium"
            
        xai_explanation[name] = {
            "value": val,
            "contribution_score": round(impact, 4),
            "risk_level": risk_level
        }
    
    result = {
        "url": url,
        "prediction": "Phishing" if is_phishing else "Legitimate",
        "risk_score": probability, # Send exact math back to Node.js for Hybrid weighting
        "threshold_used": threshold,
        "xai_explanation": xai_explanation
    }
    
    return jsonify(result)

if __name__ == '__main__':
    app.run(port=5001, debug=True)
