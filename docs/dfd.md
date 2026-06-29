# Data Flow Diagrams (DFD)

## Level 1 DFD: System Context
The Level 1 Data Flow Diagram demonstrates the fundamental interactions between external entities and the core processes of the platform.

```mermaid
graph LR
    User([End User]) -- Sends URL/Content --> Core((Phishing Platform Core Engine))
    Core -- Returns Risk & Explanation --> User
    
    Admin([Organization Admin]) -- Configures Simulation --> Core
    Core -- Provides Analytics --> Admin
    
    ThreatFeed([Threat Feeds]) -- Supplies Blacklists --> Core
    Core -- Threat Intel Score --> DB[(Database)]
    Core -- ML Probabilities --> DB
    Core -- User Click Events --> DB
```

## Level 2 DFD: Detection & Simulation Modules
The Level 2 DFD provides an in-depth look into how the data travels specifically through the hybrid detection flow and the simulation tracking flow.

```mermaid
graph TD
    URL_Input([Input URL / Content]) --> |Process| FeatureExt(Feature Extraction Module)
    FeatureExt --> |URL & Domain Features| ML_Model(Logistic Regression Model)
    FeatureExt --> |URL String| RuleEngine(Rule-Based & Blacklist Checker)
    
    ML_Model --> |Probability & XAI Features| Score(Hybrid Scoring Engine)
    RuleEngine --> |Threat Match| Score
    
    Score --> |Final Risk Score| DB[(Database: Scan Logs)]
    Score --> |Dashboard Output| FE([User Dashboard])
    
    Sim_Input([Admin Simulation Config]) --> |Generate| SimEngine(Simulation URL Generator)
    SimEngine --> |Email/Link| Target([Target User])
    Target --> |Clicks / Enters Creds| SimTracking(Interaction Tracker)
    SimTracking --> |Updates Profile| RiskProfile(User Risk Profiling)
    RiskProfile --> DB
```

## Explanation
- **Feature Extraction**: Responsible for pulling lightweight content-based traits alongside domain and URL structure metrics.
- **Hybrid Scoring Engine**: Weights inputs from ML predictions, rule-based heuristics, and threat intel to calculate the final risk score.
- **Simulation Tracking**: Logs the specific actions taken by users (such as clicking a link or providing credentials on a safely hosted page) to determine their Risk Profile dynamically.
