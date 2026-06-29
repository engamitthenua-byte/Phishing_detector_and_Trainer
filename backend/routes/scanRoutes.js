const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const ScanResult = require('../models/ScanResult');
const hybridEngine = require('../services/hybridEngine');

// Main URL Scan Endpoint utilizing the Hybrid Engine (Feature #4)
router.post('/scan', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: "URL is required" });
    }

    try {
        console.log(`[Aggregator] Scanning URL: ${url}`);

        // 1. Process URL through the Hybrid Engine
        const hybridResult = await hybridEngine.scanURL(url);

        // 2. Save complete breakdown to MongoDB asynchronously
        try {
            // Note: Update Schema locally to support new nested fields later if needed
            const newScan = new ScanResult({
                url: url,
                prediction: hybridResult.finalVerdict,
                riskScore: parseFloat(hybridResult.finalRiskScore) || 0,
                // Converting XAI objects back to simple features format for legacy Mongoose Schema compatibility
                features: hybridResult.xai_explanation ? {
                    length: hybridResult.xai_explanation['URL Length']?.value || 0,
                    subdomains: hybridResult.xai_explanation['Subdomain Count']?.value || 0,
                    is_https: hybridResult.xai_explanation['HTTPS']?.value == 1,
                    suspicious_chars: hybridResult.xai_explanation['Suspicious Keywords']?.value || 0,
                    note: hybridResult.xai_explanation['Note'] || ""
                } : {}
            });
            await newScan.save();
        } catch (dbError) {
            console.error("Warning: Could not save to MongoDB:", dbError.message);
        }

        // 3. Return extensive XAI + Hybrid Evaluation to Frontend
        res.json(hybridResult);

    } catch (error) {
        console.error("Error connecting to Engine:", error.message);
        res.status(500).json({ error: "Engine Error: " + error.message });
    }
});

// Email Phishing Analysis Module (Feature #7)
router.post('/email-scan', async (req, res) => {
    const { emailContent } = req.body;

    if (!emailContent) {
        return res.status(400).json({ error: "Email text is required" });
    }

    // 1. Regex to extract URLs from plain-text Email Block
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const extractedUrls = emailContent.match(urlRegex) || [];

    // 2. Identify Suspicious "Urgency" Keywords
    const socialEngineeringTerms = ['urgent', 'password', 'suspension', 'verify your account', 'locked', 'billing issue'];
    let foundKeywords = [];
    socialEngineeringTerms.forEach(term => {
        if (emailContent.toLowerCase().includes(term)) {
            foundKeywords.push(term);
        }
    });

    // 3. Score the Text-Content Danger
    let contentDangerScore = 0;
    if (foundKeywords.length > 0) contentDangerScore += 30;
    if (extractedUrls.length > 2) contentDangerScore += 10;

    // 4. In a full production system you would iterate through extractedUrls
    // and run 'await hybridEngine.scanURL(url)' for each. We return the first one decoded for Demo.
    let bestLinkScan = null;
    if (extractedUrls.length > 0) {
        bestLinkScan = await hybridEngine.scanURL(extractedUrls[0]);
    }

    res.json({
        social_engineering_score: contentDangerScore,
        keywords_detected: foundKeywords,
        urls_extracted: extractedUrls,
        top_url_analysis: bestLinkScan
    });
});

module.exports = router;
