/*const express = require('express');

const router = express.Router();

// Import authentication controllers
const {
    registerUser,
    loginUser
} = require('../controllers/userController.js');

// USER REGISTRATION
router.post('/signup', registerUser);

// USER LOGIN
router.post('/login', loginUser);

module.exports = router; */

const validateImageContent = require('../middleware/validateImageContent');

const express = require('express');

const router = express.Router();

// Import authentication controllers
const {
    registerUser,
    loginUser
} = require('../controllers/userController.js');

// Import media controller
const {
    uploadAvatar
} = require('../controllers/mediaController');

// Import authentication middleware
const requireAuth = require('../middleware/requireAuth');

// Import Multer configuration
const upload = require('../middleware/upload');

// USER REGISTRATION
router.post('/signup', registerUser);

// USER LOGIN
router.post('/login', loginUser);

// UPLOAD OR REPLACE USER AVATAR
router.post(
    '/avatar',
    requireAuth,
    upload.single('avatar'),
    validateImageContent,
    uploadAvatar
);

module.exports = router;