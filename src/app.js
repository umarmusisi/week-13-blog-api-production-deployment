const express = require('express');

const app = express();

// Import routes
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

// Global middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to Blog API'
    });
});

// API routes
app.use('/api', articleRoutes);
app.use('/api/auth', userRoutes);

// Handle undefined routes
app.use(notFound);

// Global error handler (must come last)
app.use(errorHandler);

module.exports = app;
