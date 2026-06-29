import React from 'react';
import './AttackFlowVisualization.css';

const AttackFlowVisualization = ({ userAction = "Submitted Credentials" }) => {
    return (
        <div className="attack-flow-container">
            <h2>🚨 This was a Simulated Phishing Attack 🚨</h2>
            <p className="educational-warning">
                You are not in trouble, and <strong>no real data was captured or stored</strong>.
                However, in a real scenario, executing the action: <em>{userAction}</em> could have compromised your device or organization network.
            </p>

            <div className="flowchart-visual">
                <div className="flow-step danger-box">
                    <h3>1. The Bait Arrives</h3>
                    <p>Attacker sends a deceptive email mimicking a trusted service.</p>
                </div>

                <div className="arrow">⬇️</div>

                <div className="flow-step danger-box">
                    <h3>2. The Hook (Your Action)</h3>
                    <p>You clicked the link, ignoring the suspicious URL path and mismatching domain.</p>
                </div>

                <div className="arrow">⬇️</div>

                <div className="flow-step critical-box">
                    <h3>3. The Trap (Your Action)</h3>
                    <p>You entered sensitive credentials into an unverified, non-HTTPS login form.</p>
                </div>

                <div className="arrow">⬇️</div>

                <div className="flow-step attacker-box">
                    <h3>4. Compromise</h3>
                    <p>The attacker now has direct access to your account and can pivot to the corporate network.</p>
                </div>
            </div>

            <div className="what-went-wrong">
                <h3>What You Missed:</h3>
                <ul>
                    <li>The URL did not match the actual company domain (e.g., <code>amazon-service.info</code> instead of <code>amazon.com</code>).</li>
                    <li>There was an artificial sense of urgency demanding immediate action.</li>
                    <li>The page lacked a valid SSL Certificate (HTTPS lock).</li>
                </ul>
            </div>

            <button className="ack-button" onClick={() => window.location.href = '/'}>
                I Understand - Return to Dashboard
            </button>
        </div>
    );
};

export default AttackFlowVisualization;
