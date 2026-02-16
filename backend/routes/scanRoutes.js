const express = require('express');
const router = express.Router();
const axios = require('axios');
const mongoose = require('mongoose');
const ScanResult = require('../models/ScanResult');

// Proxy to Python ML Service
router.post('/scan', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: "URL is required" });
    }

    try {
        // call Python Service
        const response = await axios.post('http://127.0.0.1:5001/predict', { url });
        const mlResult = response.data;

        // Save to MongoDB (Non-blocking / Optional for Demo)
        // If DB is down, we still want to show the result to the user.
        try {
            const newScan = new ScanResult({
                url: url,
                prediction: mlResult.prediction,
                riskScore: mlResult.risk_score,
                features: mlResult.features
            });
            await newScan.save();
        } catch (dbError) {
            console.error("Warning: Could not save to MongoDB (Scan result returned anyway):", dbError.message);
        }

        res.json(mlResult);
    } catch (error) {
        console.error("Error connecting to ML Service:", error.message);
        // Provide a clearer error if ML service is down
        if (error.code === 'ECONNREFUSED') {
            res.status(500).json({ error: "ML Service is not running. Please run 'python app.py' in the ml_service folder." });
        } else {
            res.status(500).json({ error: "ML Service Error: " + error.message });
        }
    }
});

module.exports = router;
