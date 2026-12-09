const { deleteFromCloudinary } = require('../services/cloudinaryService');
const Article = require('../models/Article');
const mongoose = require('mongoose');

// 1. CREATE ARTICLE
const createArticle = async (req, res) => {
    try {
        const article = await Article.create({
            ...req.body,
            author: req.user.name,
            userId: req.user.userId
        });

        res.status(201).json({
            success: true,
            message: 'Article created successfully',
            data: article
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create article',
            error: error.message
        });
    }
};

// 2. GET ALL ARTICLES
const getArticles = async (req, res) => {
    try {
        const articles = await Article.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: articles.length,
            data: articles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve articles',
            error: error.message
        });
    }
};

// 3. GET SINGLE ARTICLE
const getArticleById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid article ID'
            });
        }

        const article = await Article.findById(id);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        res.status(200).json({
            success: true,
            data: article
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve article',
            error: error.message
        });
    }
};

// 4. UPDATE ARTICLE
const updateArticle = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid article ID'
            });
        }

        // Only the article owner can update it
        const article = await Article.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.userId
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found or you are not authorized to update it'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Article updated successfully',
            data: article
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update article',
            error: error.message
        });
    }
};

// 5. DELETE ARTICLE
const deleteArticle = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate article ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid article ID'
            });
        }

        // Only the article owner can delete it
        const article = await Article.findOneAndDelete({
            _id: id,
            userId: req.user.userId
        });

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found or you are not authorized to delete it'
            });
        }

        // Delete associated images from Cloudinary
        const cleanupResults = await Promise.allSettled(
            article.images.map(image =>
                deleteFromCloudinary(image.publicId)
            )
        );

        // Log any failed Cloudinary deletions
        cleanupResults.forEach((result, index) => {
            if (result.status === 'rejected') {
                console.error(
                    `Failed to delete Cloudinary image ${article.images[index].publicId}:`,
                    result.reason
                );
            }
        });

        res.status(200).json({
            success: true,
            message: 'Article deleted successfully',
            imageCleanup: cleanupResults.every(
                result => result.status === 'fulfilled'
            ) ? 'successful' : 'partially failed'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete article',
            error: error.message
        });
    }
};
// 6. SEARCH ARTICLES
const searchArticles = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || !q.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a search keyword'
            });
        }

        const articles = await Article.find({
            $text: { $search: q }
        });

        res.status(200).json({
            success: true,
            count: articles.length,
            data: articles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to search articles',
            error: error.message
        });
    }
};

module.exports = {
    createArticle,
    getArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
};