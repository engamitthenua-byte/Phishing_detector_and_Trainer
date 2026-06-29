# Hybrid Detection Flowchart

This flowchart demonstrates the Multi-layer Hybrid Detection Strategy, showcasing the weighted scoring system combining Machine Learning, Rule-Based checks, and Threat Intelligence.

```mermaid
flowchart TD
    Start([User Submits URL/Email]) --> Extract(Extract Features)
    
    Extract --> F_ML(Domain, HTTPS, URL Length, etc.)
    Extract --> F_RB(Keywords, Password Fields)
    Extract --> F_TI(Raw URL & Domain)

    %% Branch 1: ML Model
    F_ML --> ML_Engine{Logistic Regression Model}
    ML_Engine --> |Returns Probability| ML_Score[ML Score = Prob * 0.6]
    
    %% Branch 2: Rule Based
    F_RB --> RB_Engine{Rule-Based Engine}
    RB_Engine --> |Returns Heuristic Score| RB_Score[RB Score = Value * 0.3]
    
    %% Branch 3: Threat Feeds
    F_TI --> TI_Engine{Google Safe Browsing \n OpenPhish \n PhishTank}
    TI_Engine --> |Returns Feed Flag| TI_Score[TI Score = Flag * 0.1]
    
    %% Aggregation
    ML_Score --> Aggregation((Calculate Final Risk Score))
    RB_Score --> Aggregation
    TI_Score --> Aggregation
    
    Aggregation --> Threshold{Is Score > Optimal Threshold?}
    
    Threshold -->|Yes| Phishing([Mark as PHISHING])
    Threshold -->|No| Safe([Mark as SAFE])
    
    Phishing --> XAI(Generate Explainable AI Report)
    Safe --> XAI
    
    XAI --> End([Display Results to User Dashboard])
```

## Description
- **Weighting Protocol**: Emphasizes ML capabilities (60%) over structured Rule-Based observations (30%) and known Blacklist intelligence (10%), creating a robust defense against zero-day phishing pages.
- **Threshold Tuning Integration**: The final decision junction utilizes dynamic threshold settings discovered during training evaluations to maximize the F1-score.
