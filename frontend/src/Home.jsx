import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <header className="hero">
                <h1>The Ultimate Phishing Defense Platform</h1>
                <p>Learn how attackers think. Test your defenses. Detect threats.</p>
                <div className="cta-buttons">
                    <Link to="/awareness" className="btn btn-primary">Start Simulation</Link>
                    <Link to="/detection" className="btn btn-secondary">Scan URL</Link>
                </div>
            </header>

            <section className="features">
                <div className="feature-card">
                    <h3>🎭 Simulation Lab</h3>
                    <p>Generate realistic phishing pages (Zphisher style) to understand social engineering.</p>
                </div>
                <div className="feature-card">
                    <h3>🧠 AI Detection</h3>
                    <p>Analyze URLs using our advanced Logistic Regression machine learning model.</p>
                </div>
                <div className="feature-card">
                    <h3>🔓 Credential Capture</h3>
                    <p>See exactly what hackers steal when you fall for a phishing scam.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
