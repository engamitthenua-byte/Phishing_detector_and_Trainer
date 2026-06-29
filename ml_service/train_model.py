import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from feature_extraction import extract_features, get_feature_names
import warnings
warnings.filterwarnings("ignore") # Ignore UserWarnings for TLD extraction

# --- 1. Dataset Preparation (Simulated for Academic Demo) ---
# In a real scenario, you load 'kaggle_phishing.csv' and 'openphish.txt'
data = [
    # Legitimate URLs (0)
    ("https://www.google.com", 0),
    ("https://www.facebook.com", 0),
    ("https://www.youtube.com", 0),
    ("https://www.amazon.com", 0),
    ("https://www.wikipedia.org", 0),
    ("https://www.reddit.com", 0),
    ("https://github.com", 0),
    ("https://stackoverflow.com", 0),
    ("https://www.microsoft.com", 0),
    ("https://www.apple.com", 0),
    ("https://mail.google.com", 0),
    ("https://www.nytimes.com", 0),
    ("https://www.bbc.co.uk", 0),
    ("https://pypi.org", 0),
    ("https://reactjs.org", 0),
    ("https://nodejs.org", 0),
    ("https://flask.palletsprojects.com", 0),
    ("https://scikit-learn.org", 0),
    ("https://www.chase.com", 0),
    ("https://www.paypal.com", 0),
    
    # Phishing URLs (1) (Simulated patterns based on literature)
    ("http://secure-login-paypal.com/update-account", 1), 
    ("http://go0gle.com-security.verify.net/login", 1), 
    ("http://192.168.1.1/banking/login.html", 1), 
    ("http://account-verification-amazon.service-update.info", 1),
    ("http://facebook-secure-login.com.account-update.tk", 1),
    ("https://www.paypa1.com/signin", 1),
    ("http://apple-id-security-confirm.com", 1),
    ("http://microsoft-outlook-update.servehttp.com", 1),
    ("http://netflix-payment-issue.net-login.com", 1),
    ("http://wellsfargo-banking-secure.com", 1),
    ("http://www.secure-account-update.com/login.php", 1),
    ("http://instagram-verify-badge.tk", 1),
    ("http://twitter-login-safe.com", 1),
    ("http://auth-linkedin-pro.net", 1),
    ("http://client-access-bankofamerica.com", 1),
    ("http://signin.ebay.com-item-view.xyz", 1),
    ("http://wallet-connect-dapp.com", 1),
    ("http://free-crypto-giveaway.eth.limo", 1),
    ("http://steam-community-bonus.ru", 1),
    ("http://support-zoom-meeting.net", 1)
]

# --- 2. Feature Extraction ---
print("Extracting features from combined datasets...")
X = []
y = []

# Using a mocked feature extraction for speed during training if WHOIS is slow,
# but normally we use our new extract_features
for url, label in data:
    features = extract_features(url)
    X.append(features)
    y.append(label)

X = np.array(X)
y = np.array(y)

# --- 3. Train Test Split & Class Balancing ---
# Stratified split to ensure both sets have proportional 0/1 classes
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# --- 4. Model Training (Logistic Regression) ---
print("Training Logistic Regression Model...")
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# --- 5. Evaluation & Threshold Tuning ---
# Instead of default 0.5, let's observe probabilities to find the optimal threshold
probabilities = model.predict_proba(X_test)[:, 1]

# Feature: Threshold Tuning Analysis
thresholds = [0.5, 0.6, 0.7]

print("\n--- Threshold Tuning Analysis ---")
for t in thresholds:
    y_pred_tuned = (probabilities >= t).astype(int)
    print(f"\nThreshold: {t}")
    print("Confusion Matrix:\n", confusion_matrix(y_test, y_pred_tuned))
    print(f"Accuracy: {accuracy_score(y_test, y_pred_tuned) * 100:.2f}%")

# We use the default 0.5 threshold for standard metrics
y_pred = model.predict(X_test)
print("\nClassification Report (Default 0.5 Threshold):\n", classification_report(y_test, y_pred))

# Explainable AI Prep (XAI)
feature_names = get_feature_names()
coefficients = model.coef_[0]
print("\nFeature Importance (Coefficients for XAI weights):")
weight_dict = {}
for name, coef in zip(feature_names, coefficients):
    print(f"{name}: {coef:.4f}")
    weight_dict[name] = float(coef)

# Save the feature weights along with the model for frontend XAI interpretation
joblib.dump(weight_dict, 'feature_weights.pkl')

# --- 6. Save Model ---
print("Saving model to 'model.pkl'...")
joblib.dump(model, 'model.pkl')
print("Model and XAI weights saved successfully!")
