import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SimulationAnalytics.css';

const SimulationAnalytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [launcherLoading, setLauncherLoading] = useState(false);
    const [generatedLinks, setGeneratedLinks] = useState([]);

    const fetchAnalytics = async () => {
        try {
            const response = await axios.get('http://localhost:5000/simulation/analytics');
            setData(response.data);
        } catch (err) {
            console.error("Failed to load analytics:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const handleLaunchCampaign = async () => {
        setLauncherLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/simulation/launch-campaign', {
                title: "Fake Microsoft Security Update",
                template: "Office365_Reset",
                targetEmails: ["you@example.com"]
            });
            setGeneratedLinks(response.data.generatedLinks);
            alert("Campaign Launched! Click the generated link below to test the Attack Flow.");
            await fetchAnalytics(); // Refresh dashboard data
        } catch (err) {
            console.error("Failed to launch campaign", err);
            alert("Error launching campaign. Is the backend running?");
        } finally {
            setLauncherLoading(false);
        }
    };

    if (loading) return <div className="loading">Loading Enterprise Analytics...</div>;
    if (!data) return <div className="error">Failed to load analytics dashboard. Is the server running?</div>;

    const { campaigns, users, funnel } = data;

    return (
        <div className="analytics-dashboard">
            <h2>🏢 Enterprise Phishing Awareness Analytics</h2>

            {/* NEW: CAmpaign Launcher UI */}
            <section className="dashboard-section highlight-section">
                <h3>🚀 Launch Mock Phishing Campaign</h3>
                <p>Launch a simulated attack to test the system and generate tracking links.</p>
                <button
                    className="launch-btn"
                    onClick={handleLaunchCampaign}
                    disabled={launcherLoading}
                >
                    {launcherLoading ? "Deploying..." : "Launch 'Microsoft 365' Campaign"}
                </button>

                {generatedLinks.length > 0 && (
                    <div className="generated-links-box">
                        <h4>Campaign Launched Successfully!</h4>
                        <p>Click the link below to experience the simulated phishing attack (Feature 9 & 10):</p>
                        <ul>
                            {generatedLinks.map((item, idx) => (
                                <li key={idx}>
                                    Target: <strong>{item.email}</strong> <br />
                                    Link: <a href={item.link} target="_blank" rel="noopener noreferrer">{item.link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>

            <section className="dashboard-section">
                <h3>Campaign Funnel Overview</h3>
                <div className="funnel-container">
                    <div className="funnel-step">
                        <div className="funnel-circle blue">{funnel.sent}</div>
                        <span>Emails Sent</span>
                    </div>
                    <div className="funnel-arrow">➡️</div>
                    <div className="funnel-step">
                        <div className="funnel-circle yellow">{funnel.clicked}</div>
                        <span>Links Clicked</span>
                    </div>
                    <div className="funnel-arrow">➡️</div>
                    <div className="funnel-step">
                        <div className="funnel-circle red">{funnel.submitted}</div>
                        <span>Credentials Compromised</span>
                    </div>
                </div>
            </section>

            <section className="dashboard-section">
                <h3>Employee Risk Profiles (Feature 11)</h3>
                <table className="risk-table">
                    <thead>
                        <tr>
                            <th>Employee Name</th>
                            <th>Email</th>
                            <th>Awareness Score</th>
                            <th>Sim Fails</th>
                            <th>Risk Level</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.score}/100</td>
                                <td>{user.fails}</td>
                                <td>
                                    <span className={`risk-badge ${user.riskLevel.toLowerCase()}`}>
                                        {user.riskLevel}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="dashboard-section">
                <h3>Active Simulation Campaigns</h3>
                <ul className="campaign-list">
                    {campaigns.length === 0 ? <li className="empty">No campaigns launched yet.</li> : null}
                    {campaigns.map(camp => (
                        <li key={camp.id} className="campaign-card">
                            <div className="camp-header">
                                <strong>{camp.title}</strong>
                                <span className="status-pill">Active</span>
                            </div>
                            <div className="camp-details">
                                <span>Template: {camp.template}</span>
                                <span>Targets: {camp.totalTargets}</span>
                                <span>Launched: {new Date(camp.launchedAt).toLocaleDateString()}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default SimulationAnalytics;
