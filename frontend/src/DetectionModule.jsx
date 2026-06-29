import React, { useState } from 'react';
import axios from 'axios';
import './DetectionModule.css';

const DetectionModule = () => {
    const [activeTab, setActiveTab] = useState('URL');
    const [url, setUrl] = useState('');
    const [emailContent, setEmailContent] = useState('');
    const [result, setResult] = useState(null);
    const [emailResult, setEmailResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleScanUrl = async () => {
        if (!url) return;
        setLoading(true);
        setResult(null);

        try {
            const response = await axios.post('http://localhost:5000/api/scan', { url });
            setResult(response.data);
        } catch (err) {
            console.error("Scan Error:", err);
            alert("Error scanning URL. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    const handleScanEmail = async () => {
        if (!emailContent) return;
        setLoading(true);
        setEmailResult(null);

        try {
            const response = await axios.post('http://localhost:5000/api/email-scan', { emailContent });
            setEmailResult(response.data);
        } catch (err) {
            console.error("Email Scan Error:", err);
            alert("Error analyzing email content.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="detection-container">
            <h2>🛡️ Advanced Threat Intelligence Scanner</h2>
            <p>Analyze URLs or raw Email content below.</p>

            <div className="tabs">
                <button className={activeTab === 'URL' ? 'active' : ''} onClick={() => setActiveTab('URL')}>URL Scanner</button>
                <button className={activeTab === 'EMAIL' ? 'active' : ''} onClick={() => setActiveTab('EMAIL')}>Email Analyzer (Feature 7)</button>
            </div>

            {/* URL SCANNER TAB */}
            {activeTab === 'URL' && (
                <div className="scan-interface">
                    <input
                        type="text"
                        placeholder="http://suspicious-link.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="url-input"
                    />
                    <button onClick={handleScanUrl} disabled={loading} className="scan-btn">
                        {loading ? 'ANALYZING...' : 'SCAN URL'}
                    </button>

                    {result && (
                        <div className={`scan-result ${result.finalVerdict ? result.finalVerdict.toLowerCase() : 'unknown'}`}>
                            <div className="result-header">
                                <h3>Verdict: {result.finalVerdict ? result.finalVerdict.toUpperCase() : 'UNKNOWN'}</h3>
                                <div className="score-container">
                                    <span className="score">Hybrid Risk Score: {result.finalRiskScore}%</span>
                                    {result.breakdown && (
                                        <div className="hybrid-breakdown">
                                            <span>ML (60% weights): {result.breakdown.ml_score}%</span> |
                                            <span>Rule (30%): {result.breakdown.rule_score}%</span> |
                                            <span>Intel (10%): {result.breakdown.ti_score}%</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* EXPLAINABLE AI SECTION (Feature 2) */}
                            {result.xai_explanation && (
                                <div className="xai-section">
                                    <h4>🧠 Explainable AI (XAI) Feature Breakdown</h4>
                                    <div className="analysis-grid">
                                        {Object.entries(result.xai_explanation).map(([featureName, data]) => (
                                            <div key={featureName} className={`analysis-item xai-${data.risk_level?.toLowerCase()}`}>
                                                <label>{featureName}</label>
                                                <span>{data.value}</span>
                                                <small className={`risk-badge ${data.risk_level?.toLowerCase()}`}>Impact: {data.risk_level}</small>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* THREAT FLAGS */}
                            {(result.rule_flags?.length > 0 || result.ti_flags?.length > 0) && (
                                <div className="threat-flags">
                                    <h4>🚨 Heuristic & Intel Flags</h4>
                                    <ul>
                                        {result.ti_flags?.map((flag, i) => <li key={`ti-${i}`} className="ti-flag">🌍 {flag}</li>)}
                                        {result.rule_flags?.map((flag, i) => <li key={`rule-${i}`}>⚙️ {flag}</li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* EMAIL ANALYZER TAB */}
            {activeTab === 'EMAIL' && (
                <div className="scan-interface">
                    <textarea
                        className="email-textarea"
                        placeholder="Paste raw email content here..."
                        value={emailContent}
                        onChange={(e) => setEmailContent(e.target.value)}
                        rows="6"
                    />
                    <button onClick={handleScanEmail} disabled={loading} className="scan-btn">
                        {loading ? 'ANALYZING...' : 'EXTRACT & ANALYZE'}
                    </button>

                    {emailResult && (
                        <div className="email-result-card">
                            <h3>Email Content Analysis</h3>

                            <div className="email-stats">
                                <div className="stat-box">
                                    <strong>{emailResult.social_engineering_score} / 100</strong>
                                    <span>Social Eng. Score</span>
                                </div>
                                <div className="stat-box">
                                    <strong>{emailResult.urls_extracted.length}</strong>
                                    <span>URLs Found</span>
                                </div>
                            </div>

                            {emailResult.keywords_detected?.length > 0 && (
                                <div className="keyword-flags">
                                    <h4>Suspicious Keywords Detected:</h4>
                                    <div className="pills">
                                        {emailResult.keywords_detected.map(kw => <span key={kw} className="pill red">{kw}</span>)}
                                    </div>
                                </div>
                            )}

                            {emailResult.urls_extracted?.length > 0 && (
                                <div className="extracted-urls">
                                    <h4>Extracted URLs:</h4>
                                    <ul>
                                        {emailResult.urls_extracted.map((u, i) => <li key={i}>{u}</li>)}
                                    </ul>
                                </div>
                            )}

                            {emailResult.top_url_analysis && (
                                <div className="inline-url-result">
                                    <h4>Primary Link Hybrid Analysis:</h4>
                                    <div className={`mini-verdict ${emailResult.top_url_analysis.finalVerdict.toLowerCase()}`}>
                                        Verdict: {emailResult.top_url_analysis.finalVerdict} (Risk: {emailResult.top_url_analysis.finalRiskScore}%)
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DetectionModule;
