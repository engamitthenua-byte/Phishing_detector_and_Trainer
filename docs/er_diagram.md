# Entity-Relationship Diagram (ERD)

This ER Diagram outlines the data structures utilized by the platform, focusing on the User Risk Profiles, Simulation Campaigns, and Phishing Scan histories.

```mermaid
erDiagram
    ORGANIZATION ||--o{ USER : manages
    ORGANIZATION {
        string orgId PK
        string name
        string industry
        int employeeCount
    }
    
    USER ||--o{ SCAN_LOG : performs
    USER ||--o{ SIMULATION_EVENT : participates
    USER ||--|| RISK_PROFILE : has
    USER {
        string userId PK
        string email
        string role "Admin | User"
        string orgId FK
    }

    RISK_PROFILE {
        string profileId PK
        string userId FK
        string riskLevel "Low | Medium | High"
        float overallScore
        date lastUpdated
    }

    SCAN_LOG {
        string scanId PK
        string userId FK
        string url
        float mlProbability
        int ruleScore
        int threatIntelScore
        float finalRiskScore
        string classification "Phishing | Safe"
        date timestamp
    }

    SIMULATION_CAMPAIGN ||--o{ SIMULATION_EVENT : generates
    SIMULATION_CAMPAIGN {
        string campaignId PK
        string orgId FK
        string templateName
        date launchDate
        int totalTargets
    }

    SIMULATION_EVENT {
        string eventId PK
        string campaignId FK
        string userId FK
        string uniqueLink
        boolean isClicked
        boolean credentialsEntered
        int timeToRespondSeconds
        date interactionTime
    }
```

## Description
- **USER & ORGANIZATION**: Supports the enterprise use-case, assigning users to their respective organizations for aggregate analytics.
- **RISK_PROFILE**: Continuously updated based on `SCAN_LOG` frequency and `SIMULATION_EVENT` failures.
- **SCAN_LOG**: Retains individual URL/Email scan results for historical analysis and XAI retrieval.
- **SIMULATION_CAMPAIGN & EVENT**: Tracks the lifecycle of fake phishing simulation tests distributed to employees to evaluate awareness.
