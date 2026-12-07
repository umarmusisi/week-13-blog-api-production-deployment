const express = require('express');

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

module.exports = router;