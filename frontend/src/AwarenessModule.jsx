import React, { useState } from 'react';
import './AwarenessModule.css';

const AwarenessModule = () => {
    const [generatedLink, setGeneratedLink] = useState('');
    const [selectedAttack, setSelectedAttack] = useState(null);

    const attacks = [
        {
            id: 'google',
            name: 'Google Login',
            icon: '🔵',
            link: 'http://localhost:5000/simulation/google-secure-login',
            desc: 'Fake Gmail login page. Harvests email credentials.',
            tech: 'Subdomain Spoofing'
        },
        {
            id: 'facebook',
            name: 'Facebook',
            icon: '🔵',
            link: 'http://localhost:5000/simulation/facebook-verify-account',
            desc: 'Fake FB security check. Harvests profile credentials.',
            tech: 'URL Obfuscation'
        },
        {
            id: 'instagram',
            name: 'Instagram',
            icon: '🟣',
            link: 'http://localhost:5000/simulation/instagram-login',
            desc: 'Fake Photo login. Targets mobile users.',
            tech: 'Social Engineering'
        },
        {
            id: 'github',
            name: 'GitHub',
            icon: '⚫',
            link: 'http://localhost:5000/simulation/github-login',
            desc: 'Fake Repository access. Targets developers.',
            tech: 'Typosquatting'
        }
    ];

    const handleGenerate = (attack) => {
        setSelectedAttack(attack);
        setGeneratedLink(attack.link);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedLink);
        alert("Link copied! Paste it in the Detection Module.");
    };

    return (
        <div className="awareness-container">
            <h2>🎣 Phishing Attack Simulator</h2>
            <p>Select an attack vector to generate a simulated phishing link.</p>

            <div className="attack-grid">
                {attacks.map(attack => (
                    <div className="attack-card" key={attack.id} onClick={() => handleGenerate(attack)}>
                        <div className="icon">{attack.icon}</div>
                        <h3>{attack.name}</h3>
                        <p>{attack.desc}</p>
                    </div>
                ))}
            </div>

            {selectedAttack && (
                <div className="simulation-result">
                    <h3>Generated Phishing Link</h3>
                    <div className="terminal-box">
                        <span className="prompt">user@hacker:~$</span> generate_link --target {selectedAttack.id} <br />
                        <span className="success">[+] Link Generated:</span> <br />
                        <a href={generatedLink} target="_blank" rel="noopener noreferrer" className="generated-url">{generatedLink}</a>
                    </div>

                    <div className="action-buttons">
                        <button className="btn-copy" onClick={copyToClipboard}>📋 Copy Link</button>
                        <p className="instruction">Click the link above to open the fake page, or copy it to test the Detector.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AwarenessModule;
