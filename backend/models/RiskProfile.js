const mongoose = require('mongoose');

const riskProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
    overallScore: { type: Number, default: 100 }, // 100 = Perfect, drops on failures
    simulationLinksFailed: { type: Number, default: 0 },
    simulationLinksSent: { type: Number, default: 0 },
    realThreatsBlocked: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RiskProfile', riskProfileSchema);
