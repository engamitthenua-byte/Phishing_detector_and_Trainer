import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-brand">
                <span className="icon">🛡️</span> PhishGuard
            </div>
            <div className="nav-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/awareness" className="nav-link">Simulation Lab</Link>
                <Link to="/detection" className="nav-link">Detector</Link>
                <Link to="/guide" className="nav-link">How to Detect</Link>
                <Link to="/analytics" className="nav-link">Enterprise Analytics</Link>
                <Link to="/victims" className="nav-link admin">Victim Data</Link>
            </div>
        </nav>
    );
};

export default Navbar;
