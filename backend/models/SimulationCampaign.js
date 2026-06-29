const mongoose = require('mongoose');

const simulationCampaignSchema = new mongoose.Schema({
    orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
    title: { type: String, required: true },
    templateUsed: { type: String, required: true },
    launchedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['Active', 'Completed'], default: 'Active' }
});

module.exports = mongoose.model('SimulationCampaign', simulationCampaignSchema);
