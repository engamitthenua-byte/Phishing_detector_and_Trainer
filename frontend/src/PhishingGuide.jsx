import React from 'react';
import './PhishingGuide.css';

const PhishingGuide = () => {
    const points = [
        {
            title: "🔐 HTTP vs HTTPS",
            desc: "Always check if the site uses HTTPS (look for the padlock icon). HTTP sites are not encrypted and often used in quick phishing setups.",
            example: {
                bad: "http://secure-bank-login.com",
                good: "https://yourbank.com"
            }
        },
        {
            title: "🎭 Misspelled Domains",
            desc: "Hackers use 'Typosquatting'—changing one letter to fool you. Look closely at the spelling of the brand name.",
            example: {
                bad: "faceb0ok.com",
                good: "facebook.com"
            }
        },
        {
            title: "🔗 Subdomain Tricks",
            desc: "The real domain is the word right before '.com' or '.org'. Don't be fooled by long URLs where the brand name is at the start.",
            example: {
                bad: "paypal.com.secure-update.net",
                good: "paypal.com"
            }
        },
        {
            title: "🔡 Strange Characters",
            desc: "Punycode or special characters (like '-') in places they don't belong can be a red flag for a fake site.",
            example: {
                bad: "amazоn.com (with a Cyrillic 'о')",
                good: "amazon.com"
            }
        },
        {
            title: "📟 IP Addresses in URL",
            desc: "Legitimate brands almost never use IP addresses (numbers) in their public links. If you see numbers, stay away.",
            example: {
                bad: "http://192.168.1.45/login",
                good: "https://google.com"
            }
        }
    ];

    return (
        <div className="guide-container">
            <h2>🔎 How to Spot a Phishing Link</h2>
            <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#888' }}>
                Before you click, always hover over a link and inspect these key areas.
            </p>

            <div className="guide-grid">
                {points.map((point, index) => (
                    <div className="guide-card" key={index}>
                        <h3>{point.title}</h3>
                        <p>{point.desc}</p>
                        <div className="example-box">
                            <label>Examples</label>
                            <div className="example-text">
                                <span className="suspicious">❌ Bad:</span> {point.example.bad}
                            </div>
                            <div className="example-text">
                                <span className="safe">✅ Good:</span> {point.example.good}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PhishingGuide;
