const path = require('path');

// Load environment variables from project root
require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')
});

// Required environment variables
const requiredVariables = [
    'MONGODB_URI',
    'JWT_SECRET'
];

// Validate required variables
const missingVariables = requiredVariables.filter(
    variable => !process.env[variable] ||
                !process.env[variable].trim()
);

if (missingVariables.length > 0) {
    console.error(
        'Missing required environment variables:',
        missingVariables.join(', ')
    );

    process.exit(1);
}

// Export validated configuration
const env = Object.freeze({
    PORT: Number(process.env.PORT) || 3003,
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET: process.env.JWT_SECRET
});

module.exports = env;
