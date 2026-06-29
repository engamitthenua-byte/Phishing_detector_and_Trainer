# Simulation Workflow Diagram

This workflow visually details the safe and ethical operation of the Online Phishing Simulator.

```mermaid
sequenceDiagram
    participant Admin as Organization Admin
    participant System as Phishing Simulator Engine
    participant Email as Email Gateway
    participant User as Target Employee
    participant DB as MongoDB / Analytics

    Admin->>System: Configure Campaign (Template, Target Group)
    System->>System: Generate Unique Trackable Links (e.g. /sim/abc123)
    System->>Email: Dispatch Phishing Simulation Emails
    Email->>User: Deliver Email
    
    alt User Ignores Email
        System->>DB: Log (No Interaction) - Increase Awareness Rating
    else User Clicks Link
        User->>System: Visit Unique Link
        System->>DB: Log (Link Clicked), Record Response Time
        System-->>User: Render Safe Fake Login Page
        
        alt User Submits Credentials
            User->>System: Submits Form (Fake Credentials)
            System->>System: DISCARD Payload (Do not store)
            System->>DB: Log (Credentials Entered) - Decrease Risk Rating
            System-->>User: Redirect to Educational Warning Page
            User->>System: View Attack Flow Visualization
        else User Leaves Page
            System->>DB: Log (Safe Exit)
        end
    end
    
    System->>DB: Update User Risk Profile
    Admin->>DB: Request Campaign Report
    DB-->>Admin: Render Graphical Analytics Dashboard
```

## Description
- **Ethical Handling**: Crucially, any submitted payloads are immediately discarded. The system registers the *action* of submission without storing the sensitive data itself.
- **Immediate Feedback Loop**: The target employee is instantaneously redirected to an educational page featuring the Attack Flow Visualization explaining exactly what flags they ignored.
