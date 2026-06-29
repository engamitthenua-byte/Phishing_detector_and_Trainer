# System Architecture

This diagram illustrates the unified architecture of the Intelligent Phishing Detection, Simulation, and Organizational Awareness Platform.

```mermaid
graph TD
    User([User / Browser Extension]) -->|Inspects URLs| FE(React.js Frontend)
    Admin([Admin]) -->|Manages Campaigns| FE
    
    FE -->|REST API| BE(Node.js / Express Backend)
    
    BE -->|Threat Intel Queries| TI(External Threat Intel Feeds)
    TI -.->|Google Safe Browsing| BE
    TI -.->|OpenPhish| BE
    TI -.->|PhishTank| BE
    
    BE -->|URL / Email Analysis| ML(Python ML Microservice)
    ML -->|Dataset Training| DS[(Datasets: Kaggle, UCI, OpenPhish)]
    ML -.->|Explainable AI Results| BE
    
    BE -->|Read / Write| DB[(MongoDB)]
    
    subgraph "Core Functionalities"
        Detection(Phishing Detection Engine)
        Simulation(Safe Phishing Simulator)
        Analytics(Organizational Analytics)
    end
    
    BE --> Detection
    BE --> Simulation
    BE --> Analytics
```

## Description
- **Client Tier**: React.js Frontend and a Browser Extension capture users' interactions, display explaining feedback (XAI), and provide an Admin dashboard.
- **Application Tier**: Node.js Backend routes traffic, processes Threat Intelligence queries, and orchestrates the Simulation and Analytics modules.
- **Microservices Tier**: A Python microservice runs the ML models (Logistic Regression) configured securely for probability analysis and threshold tuning.
- **Data Tier**: MongoDB securely stores behavioral tracking data, risk profiles, and historical logs.
- **Third-Party Integration**: Direct connection with external APIs guarantees a robust Rule-Based evaluation layer.
