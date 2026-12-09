/*const express = require('express');
const router = express.Router();

// Controllers
const {
    createArticle,
    getArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
} = require('../controllers/articleController');

// Middleware
const {
    validateCreateArticle,
    validateUpdateArticle
} = require('../middleware/validateArticle');

const requireAuth = require('../middleware/requireAuth');

// CREATE ARTICLE
router.post('/', requireAuth, validateCreateArticle, createArticle);

// GET ALL ARTICLES
router.get('/', requireAuth, getArticles);

// SEARCH ARTICLES
router.get('/search', requireAuth, searchArticles);

// GET SINGLE ARTICLE
router.get('/:id', requireAuth, getArticleById);

// UPDATE ARTICLE
router.put('/:id', requireAuth, validateUpdateArticle, updateArticle);

// DELETE ARTICLE
router.delete('/:id', requireAuth, deleteArticle);

module.exports = router; */

const validateImageContent = require('../middleware/validateImageContent');
const express = require('express');
const router = express.Router();

// Controllers
const {
    createArticle,
    getArticles,
    getArticleById,
    updateArticle,
    deleteArticle,
    searchArticles
} = require('../controllers/articleController');

// Media Controller
const {
    uploadArticleImages
} = require('../controllers/mediaController');

// Middleware
const {
    validateCreateArticle,
    validateUpdateArticle
} = require('../middleware/validateArticle');

const requireAuth = require('../middleware/requireAuth');

// Multer configuration
const upload = require('../middleware/upload');

// CREATE ARTICLE
router.post('/', requireAuth, validateCreateArticle, createArticle);

// GET ALL ARTICLES
router.get('/', requireAuth, getArticles);

// SEARCH ARTICLES
router.get('/search', requireAuth, searchArticles);

// UPLOAD ARTICLE IMAGES
router.post(
    '/:articleId/images',
    requireAuth,
    upload.array('images', 5),
    validateImageContent,
    uploadArticleImages
);

// GET SINGLE ARTICLE
router.get('/:id', requireAuth, getArticleById);

// UPDATE ARTICLE
router.put('/:id', requireAuth, validateUpdateArticle, updateArticle);

// DELETE ARTICLE
router.delete('/:id', requireAuth, deleteArticle);

module.exports = router;