const mongoose = require('mongoose');

const ScanSchema = new mongoose.Schema({
    url: { type: String, required: true },
    prediction: { type: String, required: true },
    riskScore: Number,
    features: Object,
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ScanResult', ScanSchema);
