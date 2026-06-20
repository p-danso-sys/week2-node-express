require('dotenv').config();
const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(logger); // Custom logging middleware
app.use(express.static('public')); // Serve static files

// Routes

// GET / - Serve static HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /user - Accepts {name, email}; responds "Hello, [name]"
app.post('/user', (req, res) => {
    const { name, email } = req.body;
    
    // Error handling for missing data
    if (!name || !email) {
        return res.status(400).json({
            error: 'Missing required fields',
            message: 'Both name and email are required'
        });
    }
    
    res.json({
        message: `Hello, ${name}!`,
        email: email
    });
});

// GET /user/:id - "User [id] profile"
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.json({
        message: `User ${userId} profile`,
        userId: userId
    });
});

// Error handling middleware (404)
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested resource was not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});