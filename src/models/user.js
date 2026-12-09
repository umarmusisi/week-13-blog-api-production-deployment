/*const mongoose = require('mongoose');

// Define User Schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8
    }

}, {
    timestamps: true
});

// Create User Model
const User = mongoose.model('User', userSchema);

// Export User Model
module.exports = User;   */

const mongoose = require('mongoose');

// Define User Schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8
    },

    // User profile avatar
    avatar: {
        url: {
            type: String,
            default: null
        },

        publicId: {
            type: String,
            default: null
        }
    }

}, {
    timestamps: true
});

// Create User Model
const User = mongoose.model('User', userSchema);

// Export User Model
module.exports = User;