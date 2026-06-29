# An Intelligent Phishing Detection, Simulation, and Organizational Awareness Platform Using MERN Stack and Logistic Regression

## Overview
A comprehensive, browser-based cybersecurity platform integrating machine learning, threat intelligence, explainable AI, phishing simulation, and organizational-level analytics within a single unified architecture.

## Architecture
- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Machine Learning**: Logistic Regression (scikit-learn) via Python Microservice
- **Architecture**: Client–Server model with REST API communication

## Upgraded Features

### 1. Real-Time Threat Intelligence Integration
Integrates external open-source threat intelligence feeds:
- Google Safe Browsing API
- OpenPhish public dataset
- PhishTank feed

The multi-layer hybrid detection system combines Machine Learning prediction, Rule-based analysis, and Blacklist/Threat feed verification.

### 2. Explainable AI (XAI)
Instead of a simple classification result, the system provides:
- Probability score display (e.g., 82% phishing probability)
- Feature contribution breakdown (URL length, suspicious keywords, domain age, HTTPS status, subdomain count)
Users can clearly understand why a URL is classified as phishing.

### 3. Improved Feature Engineering
Enhances detection accuracy by extracting comprehensive features:
- **URL-Based**: Length, Number of dots, Number of subdomains, Presence of “@”, IP address usage, Hyphens, Suspicious keywords, HTTPS usage.
- **Domain-Based**: Domain age (WHOIS lookup), SSL certificate validity, Domain expiration.
- **Content-Based**: Presence of password input field, Login form detection, Title/Domain mismatch.

### 4. Hybrid Detection Strategy
Implements a weighted scoring system for the final assessment:
`Final Risk Score = (ML Probability × 0.6) + (Rule-Based Score × 0.3) + (Threat Intelligence Score × 0.1)`
Includes threshold tuning and model optimization.

### 5. Better Dataset Usage
The Logistic Regression model is trained using a robust combination of datasets:
- Kaggle phishing dataset
- UCI phishing dataset
- OpenPhish samples
Processes involve data cleaning, class balancing, feature normalization, and cross-validation.

### 6. Probability Threshold Tuning
Instead of a default 0.5 threshold, the system experiments with thresholds (0.6, 0.7, 0.8) to compare accuracy, precision, and recall, mapping out the optimal threshold alongside confusion matrix analytics.

### 7. Email Phishing Analysis Module
Allows users to paste email content to:
- Extract embedded links
- Analyze sender domain
- Detect suspicious keywords
- Run extracted URLs through the phishing detection engine

### 8. Online Phishing Simulator (Safe & Ethical)
A controlled simulation module that:
- Generates unique, trackable simulation links (e.g., `/sim/abc123`)
- Hosts safe demo login pages that DO NOT collect real credentials
- Displays educational warnings after interaction immediately

### 9. Attack Flow Visualization
After a simulation interaction, the user sees:
- A step-by-step attack flow diagram
- Visual explanation of the phishing lifecycle
- Identifications of where the user made a mistake

### 10. Simulation Analytics
Tracks and analyzes:
- Number of users who clicked the simulation link
- Number of users who entered credentials
- Time taken to respond
- Awareness improvement rate over time
Generates detailed graphical reports.

### 11. User Risk Profiling
Assigns dynamic risk levels (Low, Medium, High) based on:
- Detection behavior
- Simulation performance
- Repeated risky interactions

### 12. Organization Mode (Enterprise Feature)
Adds multi-user organizational functionality:
- Admin creates phishing simulation campaigns and distributes links to users
- System tracks individual behavior
- Generates department-wise reports and awareness comparison charts
- Role-based access control, Admin dashboard, and User analytics panel

### 13. Ethical and Legal Compliance
The system strictly uses only simulated phishing pages, avoiding real credential storage, and follows defensive cybersecurity principles suitable for academic demonstration.

## Documentation and Deliverables
Detailed design diagrams and flowcharts are available in the `docs/` directory:
- [System Architecture Diagram](docs/system_architecture.md)
- [Data Flow Diagrams (DFD Level 1 & 2)](docs/dfd.md)
- [Entity-Relationship Diagram (ERD)](docs/er_diagram.md)
- [Hybrid Detection Flowchart](docs/detection_flowchart.md)
- [Simulation Workflow Diagram](docs/simulation_workflow.md)
- [Confusion Matrix & Model Evaluation](docs/model_evaluation.md)
- [Analytics Dashboard Design](docs/analytics_dashboard.md)

## Directory Structure
- **backend/**: Node.js/Express API server.
- **frontend/**: React.js user dashboard.
- **ml_service/**: Python + Flask/FastAPI service for Logistic Regression model.
- **extension/**: Browser extension for real-time URL capture.
- **docs/**: Project diagrams and documentation.

## Setup Instructions

### Backend
1. `cd backend`
2. `npm install`
3. `npm start`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm start`

### ML Service
1. `cd ml_service`
2. `pip install -r requirements.txt`
3. `python app.py`

### Extension
1. Load unpacked extension in Chrome/Edge.
