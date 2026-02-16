import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './VictimData.css';

const VictimData = () => {
    const [victims, setVictims] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchVictims = async () => {
        try {
            console.log("Fetching victims...");
            const response = await axios.get('http://localhost:5000/simulation/victims');
            console.log("Victims fetched:", response.data);
            setVictims(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching victims:", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVictims();
        const interval = setInterval(fetchVictims, 5000); // Auto-refresh
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="victim-container">
            <h2>🕵️ Victim Data (Hacker View)</h2>
            <p>This page displays credentials captured from the phishing simulations.</p>

            {loading ? <p>Loading data...</p> : (
                <div className="table-responsive">
                    <table className="victim-table">
                        <thead>
                            <tr>
                                <th>Service</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>IP Address</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {victims.length === 0 ? (
                                <tr><td colSpan="5">No victims captured yet. Go run a simulation!</td></tr>
                            ) : (
                                victims.map((victim) => (
                                    <tr key={victim._id}>
                                        <td><span className={`tag ${victim.service.toLowerCase()}`}>{victim.service}</span></td>
                                        <td>{victim.username}</td>
                                        <td className="password">{victim.password}</td>
                                        <td>{victim.ip}</td>
                                        <td>{new Date(victim.timestamp).toLocaleTimeString()}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default VictimData;
