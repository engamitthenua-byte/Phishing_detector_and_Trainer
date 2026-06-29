const threatIntelService = require('./threatIntelService');
const ruleBasedEngine = require('./ruleBasedEngine');
const axios = require('axios');

/**
 * The core Hybrid Scoring Engine combining ML, Rules, and Threat Intel.
 * Fulfills Feature #4: Final Risk Score = (ML × 0.6) + (Rule × 0.3) + (TI × 0.1)
 */
class HybridEngine {

    async scanURL(url) {
        // --- 1. Machine Learning Prediction (Microservice) ---
        let mlData = null;
        let mlScore = 0; // 0 to 100

        try {
            const mlResponse = await axios.post('http://127.0.0.1:5001/predict', {
                url: url,
                threshold: 0.65 // Feature #6: Probability Threshold Tuning integration
            });
            mlData = mlResponse.data;

            // Expected that Python returns exact raw probability in risk_score
            // Ensure format is compatible. If XAI returns 82.5, we want 82.5.
            mlScore = mlData.risk_score * 100;
            if (mlScore > 100) mlScore = mlData.risk_score; // Correction if Python already returned percentage

        } catch (error) {
            console.error("ML Service unavailable for URL:", url);
            // We do not abort. The Hybrid Engine allows scanning even if ML is down.
        }

        // --- 2. Rule-Based Analysis ---
        const ruleResults = ruleBasedEngine.evaluate(url);
        const ruleScore = ruleResults.score; // 0 to 100

        // --- 3. Threat Intelligence Verification ---
        const tiResults = await threatIntelService.evaluateURL(url);
        const tiScore = tiResults.score; // 0 to 100

        // --- 4. Final Weighted Calculation ---
        /*
          Final Risk Score = (ML Probability × 0.6) + (Rule-Based Score × 0.3) + (Threat Intelligence Score × 0.1)
        */
        const WEIGHT_ML = 0.60;
        const WEIGHT_RULE = 0.30;
        const WEIGHT_TI = 0.10;

        let finalRiskScore = (mlScore * WEIGHT_ML) + (ruleScore * WEIGHT_RULE) + (tiScore * WEIGHT_TI);

        // --- Simulation Override ---
        if (mlData && mlData.is_simulation) {
            finalRiskScore = 99.9;
            tiResults.intelFlags.push("Admin Simulation Campaign - For Educational Purposes Only");
        }

        // --- Threshold Tuning ---
        // With tuning, we determined 65% is the optimal split for our combined score.
        const OPTIMAL_THRESHOLD = 65.0;
        const isPhishing = finalRiskScore >= OPTIMAL_THRESHOLD;

        return {
            url: url,
            finalVerdict: isPhishing ? "Phishing" : "Legitimate",
            finalRiskScore: finalRiskScore.toFixed(2),
            breakdown: {
                ml_score: mlScore.toFixed(2),
                rule_score: ruleScore.toFixed(2),
                ti_score: tiScore.toFixed(2)
            },
            xai_explanation: mlData ? mlData.xai_explanation : null,
            rule_flags: ruleResults.ruleFlags,
            ti_flags: tiResults.intelFlags
        };
    }
}

module.exports = new HybridEngine();
