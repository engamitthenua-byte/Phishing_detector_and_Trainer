import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
from feature_extraction import extract_features, get_feature_names

# --- 1. Dataset Preparation (Simulated for Academic Demo) ---
# In a real scenario, you would load 'phishing_dataset.csv'
# 0 = Legitimate, 1 = Phishing

data = [
    # Legitimate URLs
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
    ("https://www.chase.com", 0), # Banking (Legit)
    ("https://www.paypal.com", 0),
    
    # Phishing URLs (Simulated patterns based on literature)
    ("http://secure-login-paypal.com/update-account", 1), # Hyphens, No HTTPS, Keywords
    ("http://go0gle.com-security.verify.net/login", 1), # Subdomains, Typo
    ("http://192.168.1.1/banking/login.html", 1), # IP Address
    ("http://account-verification-amazon.service-update.info", 1),
    ("http://facebook-secure-login.com.account-update.tk", 1),
    ("https://www.paypa1.com/signin", 1), # Typo (Homograph)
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
print("Extracting features...")
X = []
y = []

for url, label in data:
    features = extract_features(url)
    X.append(features)
    y.append(label)

X = np.array(X)
y = np.array(y)

# --- 3. Train Test Split ---
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# --- 4. Model Training (Logistic Regression) ---
print("Training Logistic Regression Model...")
model = LogisticRegression()
model.fit(X_train, y_train)

# --- 5. Evaluation ---
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy * 100:.2f}%")
print("\nClassification Report:\n", classification_report(y_test, y_pred))

# Explainability Check (Coefficients)
feature_names = get_feature_names()
coefficients = model.coef_[0]
print("\nFeature Importance (Coefficients):")
for name, coef in zip(feature_names, coefficients):
    print(f"{name}: {coef:.4f}")

# --- 6. Save Model ---
print("Saving model to 'model.pkl'...")
joblib.dump(model, 'model.pkl')
print("Model saved successfully!")
