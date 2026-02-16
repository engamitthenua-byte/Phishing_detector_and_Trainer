import React, { useState } from 'react';
import axios from 'axios';
import './DetectionModule.css';

const DetectionModule = () => {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleScan = async () => {
        if (!url) return;
        setLoading(true);
        setResult(null);

        try {
            console.log("Scanning URL:", url);
            const response = await axios.post('http://localhost:5000/api/scan', { url });
            console.log("Scan Result:", response.data);
            setResult(response.data);
        } catch (err) {
            console.error("Scan Error:", err);
            let errorMessage = "An error occurred during scanning.";
            if (err.response) {
                // The request was made and the server responded with a status code
                // that falls out of the range of 2xx
                errorMessage = `Server Error: ${err.response.status} - ${err.response.data.error || err.response.statusText}`;
            } else if (err.request) {
                // The request was made but no response was received
                errorMessage = "Network Error: Could not connect to the Backend/ML Service. Please ensure 'start.bat' is running.";
            } else {
                errorMessage = err.message;
            }
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="detection-container">
            <h2>🛡️ Threat Intelligence Scanner</h2>
            <p>Paste a suspicious URL to analyze it against our ML engine.</p>

            <div className="scan-interface">
                <input
                    type="text"
                    placeholder="http://suspicious-link.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="url-input"
                />
                <button onClick={handleScan} disabled={loading} className="scan-btn">
                    {loading ? 'ANALYZING...' : 'SCAN NOW'}
                </button>
            </div>

            {result && (
                <div className={`scan-result ${result.prediction.toLowerCase()}`}>
                    <div className="result-header">
                        <h3>Verdict: {result.prediction.toUpperCase()}</h3>
                        <span className="score">Risk Score: {result.risk_score}%</span>
                    </div>

                    <div className="analysis-grid">
                        <div className="analysis-item">
                            <label>URL Length</label>
                            <span>{result.features.length} chars</span>
                        </div>
                        <div className="analysis-item">
                            <label>Subdomains</label>
                            <span>{result.features.subdomains}</span>
                        </div>
                        <div className="analysis-item">
                            <label>HTTPS</label>
                            <span className={result.features.is_https ? 'safe' : 'danger'}>{result.features.is_https ? 'Valid' : 'Missing'}</span>
                        </div>
                        <div className="analysis-item">
                            <label>Suspicious Chars</label>
                            <span>{result.features.suspicious_chars}</span>
                        </div>
                    </div>

                    {result.features.note && <div className="note">{result.features.note}</div>}
                </div>
            )}
        </div>
    );
};

export default DetectionModule;
