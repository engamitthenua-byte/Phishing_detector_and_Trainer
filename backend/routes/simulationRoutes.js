const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Mock Data Storage for Demo without MongoDB dependency
let activeCampaigns = [];
let mockUsers = [
    { id: '1', name: 'Alice Smith', email: 'alice@company.com', riskLevel: 'Low', score: 100, fails: 0 },
    { id: '2', name: 'Bob Jones', email: 'bob@company.com', riskLevel: 'Medium', score: 85, fails: 1 },
    { id: '3', name: 'Charlie Dave', email: 'charlie@company.com', riskLevel: 'High', score: 60, fails: 3 }
];
let interactionLogs = [];

// Generator: Create a new Phishing Simulation Campaign
router.post('/launch-campaign', (req, res) => {
    const { title, template, targetEmails } = req.body;

    if (!title || !template || !targetEmails) {
        return res.status(400).json({ error: "Missing campaign configuration" });
    }

    const campaignId = 'CAMP_' + Math.random().toString(36).substr(2, 9).toUpperCase();

    const uniqueLinks = targetEmails.map(email => {
        const token = Math.random().toString(36).substr(2, 12);
        // Map token to email internally
        interactionLogs.push({ token, email, campaignId, clicked: false, credentialsSubmitted: false, timeClicked: null });
        return { email, link: `http://localhost:5173/sim/${token}` }; // Note: Vite frontend is usually 5173
    });

    activeCampaigns.push({
        id: campaignId,
        title,
        template,
        totalTargets: targetEmails.length,
        launchedAt: new Date()
    });

    res.json({
        message: "Campaign launched successfully. Emails dispatched.",
        campaignId: campaignId,
        generatedLinks: uniqueLinks // Returned for demo purposes
    });
});

// Tracker: User clicks the Simulation Link
router.get('/track/:token', (req, res) => {
    const { token } = req.params;
    const log = interactionLogs.find(l => l.token === token);

    if (!log) return res.status(404).json({ error: "Invalid simulation token" });

    // Mark as clicked if first time
    if (!log.clicked) {
        log.clicked = true;
        log.timeClicked = new Date();
    }

    res.json({ message: "Interaction tracked.", loggedEmail: log.email });
});

// Ethical Payload Processing: Emulates capturing credentials, but discards them and logs the action
router.post('/submit-credentials', (req, res) => {
    const { token, payload } = req.body;
    const log = interactionLogs.find(l => l.token === token);

    if (!log) return res.status(404).json({ error: "Invalid simulation token" });

    // FEATURE 14: ETHICAL COMPLIANCE
    // We actively DO NOT store the `payload` object. We just record that the user submitted data.
    log.credentialsSubmitted = true;

    // Feature 11: User Risk Profiling Update
    const userToUpdate = mockUsers.find(u => u.email === log.email);
    if (userToUpdate) {
        userToUpdate.fails += 1;
        userToUpdate.score -= 25; // Large penalty for critical failure
        if (userToUpdate.score < 50) userToUpdate.riskLevel = 'High';
        else if (userToUpdate.score < 80) userToUpdate.riskLevel = 'Medium';
    }

    // Redirect or return success for the frontend Attack Flow Visualization
    res.json({ message: "Action logged successfully. User Risk Profile updated.", redirectTo: `/sim/learning?token=${token}` });
});

// Analytics Dashboard Endpoint
router.get('/analytics', (req, res) => {
    // Aggregate campaign data
    let totalClicks = interactionLogs.filter(l => l.clicked).length;
    let totalSubmits = interactionLogs.filter(l => l.credentialsSubmitted).length;

    res.json({
        campaigns: activeCampaigns,
        users: mockUsers, // Risk Profiles
        funnel: {
            sent: interactionLogs.length,
            clicked: totalClicks,
            submitted: totalSubmits
        }
    });
});

module.exports = router;
