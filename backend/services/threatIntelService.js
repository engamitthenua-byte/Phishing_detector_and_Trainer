const axios = require('axios');

/**
 * Service to interface with External Threat Intelligence feeds.
 * Integrates: Google Safe Browsing and OpenPhish/PhishTank mocks.
 */
class ThreatIntelService {
    constructor() {
        this.googleApiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY;
        this.apiUrl = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${this.googleApiKey}`;

        // Mock Blacklists for OpenPhish & PhishTank
        this.mockBlacklist = [
            'secure-login-paypal.com/update-account',
            'go0gle.com-security.verify.net/login',
            'apple-id-security-confirm.com',
            'account-verification-amazon.service-update.info'
        ];
    }

    /**
     * Checks if URL exists in mock PhishTank / OpenPhish datasets
     */
    checkMockFeeds(url) {
        return this.mockBlacklist.some(maliciousUrl => url.includes(maliciousUrl));
    }

    /**
     * Queries Google Safe Browsing API.
     * Yields gracefully if no API key is provided.
     */
    async checkGoogleSafeBrowsing(url) {
        if (!this.googleApiKey) {
            console.log("No Google Safe Browsing API Key provided. Skipping check.");
            return false;
        }

        const payload = {
            client: {
                clientId: "phishing-detection-system",
                clientVersion: "1.0.0"
            },
            threatInfo: {
                threatTypes: ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
                platformTypes: ["ANY_PLATFORM"],
                threatEntryTypes: ["URL"],
                threatEntries: [{ url: url }]
            }
        };

        try {
            const response = await axios.post(this.apiUrl, payload);
            if (response.data && response.data.matches && response.data.matches.length > 0) {
                return true; // Match found -> Threat
            }
            return false;
        } catch (error) {
            console.error("Error querying Google Safe Browsing:", error.message);
            return false;
        }
    }

    /**
     * Aggregates all threat feeds into a single score.
     * Required by Feature #1: Multi-layer hybrid detection system.
     */
    async evaluateURL(url) {
        let threatLevel = 0;
        let triggers = [];

        // 1. Check OpenPhish/PhishTank
        if (this.checkMockFeeds(url)) {
            threatLevel = 100;
            triggers.push("Found in OpenPhish / PhishTank Database");
        }

        // 2. Check Google Safe Browsing
        const isSafeBrowsingThreat = await this.checkGoogleSafeBrowsing(url);
        if (isSafeBrowsingThreat) {
            threatLevel = 100;
            triggers.push("Flagged by Google Safe Browsing");
        }

        return {
            score: threatLevel, // 0 to 100 max
            intelFlags: triggers
        };
    }
}

module.exports = new ThreatIntelService();
