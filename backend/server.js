const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const scanRoutes = require('./routes/scanRoutes');
const simulationRoutes = require('./routes/simulationRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
// IMPORTANT: Enable body parsing for HTML forms and JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
// Database Connection (Optional for Demo)
if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 5000 // Timeout after 5s instead of 30s
    }).then(() => console.log("MongoDB Connected"))
        .catch(err => console.log("MongoDB Connection Error (Running in Offline Mode):", err.message));
} else {
    console.log("No MONGO_URI found. Running in Offline Mode (No Database).");
}

// Routes
app.use('/api', scanRoutes);
app.use('/simulation', simulationRoutes);

app.get('/', (req, res) => {
    res.send("Phishing Detection API is running...");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
