const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    orgId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: { type: String, default: 'General' },
    role: { type: String, enum: ['Admin', 'User'], default: 'User' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
