# Model Evaluation and Tuning

A critical component of this academic project is evaluating the Machine Learning model (Logistic Regression) thoroughly and ensuring the thresholds are tuned for optimal performance in an enterprise-security context.

## 1. Logistic Regression Model Training
The model pipeline begins by training on diverse datasets (Kaggle, UCI, and OpenPhish) to develop a robust profile of what constitutes a dangerous URL versus a benign interaction.

### Preprocessing and Normalization:
- **Data Cleaning**: Discarding malformed URLs or entries missing ground truth labels.
- **Class Balancing**: Using techniques like SMOTE or simple undersampling to ensure that `Phishing` labels do not dominate `Safe` labels in training.
- **Feature Normalization**: Scaling numerical features (like domain age from WHOIS, URL length) to a `[0, 1]` range to allow Logistic Regression coefficients to be easily comparable and interpretable by the Explainable AI (XAI) module.

## 2. Threshold Tuning
In typical ML scenarios, a binary classifier uses a default threshold of `0.5` (if probability > 50%, mark as Phishing).
For a Cybersecurity application, **False Positives** (blocking safe sites) and **False Negatives** (allowing phishing sites) carry significantly different weights.

Therefore, the system tests various threshold boundaries:
- **Threshold 0.5 (Default)**: Balanced but might allow too many false positives.
- **Threshold 0.6 / 0.7**: Reduces false positives, requiring a higher degree of certainty before flagging a domain. This is often optimal when paired with the Hybrid Rule-Based engine serving as a fallback.
- **Threshold 0.8**: Very strict, ensuring almost zero false positives but passing the burden to the secondary Threat Intel engine.

## 3. Confusion Matrix Analytics
Below is a hypothetical Confusion Matrix representing the performance after setting an optimal threshold of `0.65`:

| | Predicted: Safe (0) | Predicted: Phishing (1) |
|---|---|---|
| **Actual: Safe (0)** | True Negatives (TN): 4,850 | False Positives (FP): 150 |
| **Actual: Phishing (1)** | False Negatives (FN): 210 | True Positives (TP): 4,790 |

### Key Metrics Formulated:
- **Accuracy**: (TP + TN) / Total
- **Precision**: TP / (TP + FP) — Crucial for ensuring that when the system alerts a user to a phishing threat, it is likely correct avoiding alarm fatigue.
- **Recall**: TP / (TP + FN) — Crucial for ensuring the minimal amount of phishing links slip through undetected.
- **F1-Score**: The harmonic mean of Precision and Recall used as the baseline for choosing the absolute best threshold parameter natively during training.
