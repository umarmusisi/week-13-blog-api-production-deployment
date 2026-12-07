const jwt = require('jsonwebtoken');
const env = require('../config/env');

const requireAuth = (req, res, next) => {

    try {
        // Get Authorization header
        const authHeader = req.headers.authorization;

        // Check whether token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required. Please provide a valid token.'
            });
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Verify JWT
        const decoded = jwt.verify(token, env.JWT_SECRET);

        // Attach authenticated user information to request
        req.user = decoded;

        // Continue to next middleware/controller
        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token.'
        });

    }
};

module.exports = requireAuth;