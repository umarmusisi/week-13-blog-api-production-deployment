/*const mongoose = require('mongoose');

// Define Article Schema
const articleSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    content: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    tags: {
        type: [String],
        default: []
    },

    // Reference to the user who created the article
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {
    timestamps: true
});

// Create text index for article searching
articleSchema.index({
    title: 'text',
    content: 'text',
    tags: 'text'
});

// Create Article Model
const Article = mongoose.model('Article', articleSchema);

// Export Article Model
module.exports = Article;  */

const mongoose = require('mongoose');

// Define Article Schema
const articleSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    content: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    tags: {
        type: [String],
        default: []
    },

    // Article images
    images: {
        type: [
            {
                url: {
                    type: String,
                    required: true
                },

                publicId: {
                    type: String,
                    required: true
                }
            }
        ],
        default: [],
        validate: {
            validator: function (images) {
                return images.length <= 5;
            },
            message: 'An article cannot have more than 5 images.'
        }
    },

    // Reference to the user who created the article
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {
    timestamps: true
});

// Create text index for article searching
articleSchema.index({
    title: 'text',
    content: 'text',
    tags: 'text'
});

// Create Article Model
const Article = mongoose.model('Article', articleSchema);

// Export Article Model
module.exports = Article;