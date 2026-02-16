const mongoose = require('mongoose');

const VictimSchema = new mongoose.Schema({
    service: { type: String, required: true }, // e.g., 'Google', 'Facebook'
    username: { type: String, required: true },
    password: { type: String, required: true },
    ip: String,
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Victim', VictimSchema);
