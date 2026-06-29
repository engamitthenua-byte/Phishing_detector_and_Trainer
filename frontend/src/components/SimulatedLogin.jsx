import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './SimulatedLogin.css';

const SimulatedLogin = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        // Feature 10: Track when user clicks the link
        axios.get(`http://localhost:5000/simulation/track/${token}`).catch(console.error);
    }, [token]);

    const handleSimulationSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post('http://localhost:5000/simulation/submit-credentials', {
                token: token,
                payload: { username: email, pass: password } // Backend discards this gracefully
            });

            // Redirect immediately to the educational warning
            navigate(`/sim/learning?token=${token}`);
        } catch (err) {
            console.error("Simulation submit err:", err);
            // Fallback routing even if backend fails
            navigate(`/sim/learning?token=${token}`);
        }
    };

    return (
        <div className="sim-container">
            <div className="sim-login-box">
                {/* Deliberately using standard trusting logos but with spelling mistakes 
                    to simulate a real phishing attack user scenario */}
                <h1 className="sim-brand">MicroSoft 365</h1>
                <p>Sign in to confirm your identity required for security update.</p>

                <form onSubmit={handleSimulationSubmit}>
                    <input
                        type="email"
                        placeholder="someone@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className="sim-btn">Sign in</button>
                </form>

                <div className="sim-footer">
                    <a href="#reset">Can't access your account?</a>
                </div>
            </div>
        </div>
    );
};

export default SimulatedLogin;
