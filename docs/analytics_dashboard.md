# Analytics Dashboard Design

The platform features an organizational-level Executive Dashboard to track both automatic defensive protections and employee training metrics over time.

## 1. Defensive Metrics (Detection Engine Panel)
This section of the dashboard answers the question: *How well is the system blocking active threats?*

### Visualizations:
- **Real-Time Threat Feed (Scrolling Table)**: Displays the latest intercepted URLs, marking their source of block (ML, Rule-Based, Threat Intel, or Hybrid).
- **Scan Outcome Distribution (Donut Chart)**: Percentage breakdown of URLs categorized as `Safe`, `Suspicious`, and `High Risk/Phishing`.
- **Top Targeted Departments (Bar Chart)**: Groups intercepted threats by the email domains or tags of the organizational users attacked.

## 2. Educational Metrics (Simulation Module Panel)
This section tracks the success of the internal Phishing Simulation Campaigns.

### Visualizations:
- **Campaign Funnel (Funnel Chart)**:
    1. Emails Sent (Total Targets)
    2. Emails Opened (Tracking Pixel)
    3. Links Clicked (Fell for bait)
    4. Data Submitted (Critical Failure)
- **Awareness Improvement Rate (Line Chart over Time)**: Compares the "Click Rate" of Campaign 1 vs. Campaign 2 vs. Campaign 3, demonstrating ROI on security awareness training.
- **Response Time Matrix (Scatter Plot)**: Plots how quickly users reported or fell for a simulated email after it arrived in their inbox.

## 3. User Risk Profiling (Enterprise Panel)
This section is strictly for HR or Security Admins to identify weak links in the organization.

### The Risk Table:
| Employee Name | Department | Sim. Links Clicked | Credentials Submitted | Real Threats Blocked | Assigned Risk Level |
|---|---|---|---|---|---|
| Alice Smith | Accounting | 0/3 | 0/3 | 12 | 🟢 **LOW RISK** |
| Bob Jones | Marketing | 1/3 | 0/3 | 4 | 🟡 **MEDIUM RISK** |
| Charlie Brown | Sales | 3/3 | 2/3 | 1 | 🔴 **HIGH RISK** |

### Actions Available:
- Admins can click directly on a user to view their detailed **XAI Reports** generated when they encountered real threats.
- Admins can assign **Mandatory Training Modules** directly via the dashboard for `High Risk` personnel.
