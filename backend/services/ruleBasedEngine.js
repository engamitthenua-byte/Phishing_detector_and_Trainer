/**
 * Rule-Based Analysis Engine.
 * Evaluates raw strings and structures against heuristic logic.
 */
class RuleBasedEngine {

    /**
     * Evaluates a URL and returns a heuristic risk score (0-100)
     */
    evaluate(url) {
        let score = 0;
        let flags = [];

        const urlLower = url.toLowerCase();

        // 1. IP Address Rule
        const ipRegex = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;
        if (ipRegex.test(url)) {
            score += 40;
            flags.push("IP Address used instead of Domain Name (+40%)");
        }

        // 2. Multi-subdomain Rule
        const domainParts = url.replace('http://', '').replace('https://', '').split('/')[0].split('.');
        if (domainParts.length > 4) {
            score += 30;
            flags.push("Excessive subdomains detected (+30%)");
        }

        // 3. Typo-Squatting / Homograph Rule (Simple mock)
        const typoTargets = ['paypa1', 'go0gle', 'rnicrosoft', 'appl3'];
        for (const typo of typoTargets) {
            if (urlLower.includes(typo)) {
                score += 50;
                flags.push(`Potential typo-squatting detected: '${typo}' (+50%)`);
            }
        }

        // 4. Excessive Hyphens
        const domainOnly = url.replace('http://', '').replace('https://', '').split('/')[0];
        const hyphenCount = (domainOnly.match(/-/g) || []).length;
        if (hyphenCount >= 3) {
            score += 20;
            flags.push(`Suspicious domain formatting (Multiple hyphens) (+20%)`);
        }

        // 5. Shorteners
        const shorteners = ['bit.ly', 'tinyurl.com', 'is.gd', 't.co', 'goo.gl'];
        for (const short of shorteners) {
            if (domainOnly.includes(short)) {
                score += 15;
                flags.push("URL Shortener in use (+15%)");
            }
        }

        return {
            score: Math.min(score, 100), // Cap at 100
            ruleFlags: flags
        };
    }
}

module.exports = new RuleBasedEngine();
