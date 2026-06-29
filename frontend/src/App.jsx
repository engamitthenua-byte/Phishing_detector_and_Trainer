import React, { useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './Home';
import AwarenessModule from './AwarenessModule';
import DetectionModule from './DetectionModule';
import VictimData from './VictimData';
import PhishingGuide from './PhishingGuide';
import SimulationAnalytics from './components/SimulationAnalytics';
import SimulatedLogin from './components/SimulatedLogin';
import AttackFlowVisualization from './components/AttackFlowVisualization';
import homeBg from './components/home.jpeg';
import insideBg from './components/bg.jpeg';
import './App.css';

function AppContent() {
    const location = useLocation();

    const backgroundStyle = useMemo(() => {
        const bgImage = location.pathname === '/' ? homeBg : insideBg;
        return { backgroundImage: `url(${bgImage})` };
    }, [location.pathname]);

    return (
        <div className="app-container" style={backgroundStyle}>
            <Navbar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/awareness" element={<AwarenessModule />} />
                    <Route path="/detection" element={<DetectionModule />} />
                    <Route path="/victims" element={<VictimData />} />
                    <Route path="/guide" element={<PhishingGuide />} />

                    {/* Enterprise / Advanced Features Routes */}
                    <Route path="/analytics" element={<SimulationAnalytics />} />
                    <Route path="/sim/learning" element={<AttackFlowVisualization />} />
                    <Route path="/sim/:token" element={<SimulatedLogin />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
