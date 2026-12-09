const mongoose = require('mongoose');
const Article = require('../models/Article');
const User = require('../models/user');

const {
    uploadToCloudinary,
    deleteFromCloudinary
} = require('../services/cloudinaryService');

// Upload or replace user avatar
const uploadAvatar = async (req, res, next) => {
    try {
        // Check whether an image was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select an avatar image.'
            });
        }

        // Find authenticated user
        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found.'
            });
        }

        // Upload new avatar to Cloudinary
        const uploadedImage = await uploadToCloudinary(
            req.file.buffer,
            'blog-api/avatars'
        );

        // Remember the previous avatar
        const oldPublicId = user.avatar?.publicId;

        try {
            // Save new avatar information
            user.avatar = {
                url: uploadedImage.url,
                publicId: uploadedImage.publicId
            };

            await user.save();

        } catch (databaseError) {

            // Clean up newly uploaded image if database save fails
            await deleteFromCloudinary(uploadedImage.publicId)
                .catch(() => {});

            throw databaseError;
        }

        // Delete previous avatar after successful database update
        if (oldPublicId) {
            try {
                await deleteFromCloudinary(oldPublicId);
            } catch (deleteError) {
                console.error(
                    'Previous avatar cleanup failed:',
                    deleteError.message
                );
            }
        }

        return res.status(200).json({
            success: true,
            message: 'Avatar uploaded successfully.',
            avatar: user.avatar
        });

    } catch (error) {
        next(error);
    }
};

// Upload images to an article
const uploadArticleImages = async (req, res, next) => {
    let uploadedImages = [];

    try {
        // Check whether images were uploaded
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please select at least one image.'
            });
        }
        
        // Validate article ID
    if (!mongoose.Types.ObjectId.isValid(req.params.articleId)) {
    return res.status(400).json({
        success: false,
        message: 'Invalid article ID.'
     });
 }
        // Find the article
        const article = await Article.findById(req.params.articleId);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found.'
            });
        }

        // Check article ownership
        if (article.userId.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: 'You are not authorized to upload images to this article.'
            });
        }

        // Enforce maximum of five images per article
        if (article.images.length + req.files.length > 5) {
            return res.status(400).json({
                success: false,
                message: 'An article cannot have more than 5 images.'
            });
        }

        // Upload images to Cloudinary
        for (const file of req.files) {
            const uploadedImage = await uploadToCloudinary(
                file.buffer,
                'blog-api/articles'
            );

            uploadedImages.push(uploadedImage);
        }

        // Add uploaded images to article
        article.images.push(
            ...uploadedImages.map(image => ({
                url: image.url,
                publicId: image.publicId
            }))
        );

        await article.save();

        return res.status(200).json({
            success: true,
            message: 'Article images uploaded successfully.',
            images: article.images
        });

    } catch (error) {

        // Clean up uploaded images if an operation fails
        for (const image of uploadedImages) {
            await deleteFromCloudinary(image.publicId)
                .catch(() => {});
        }

        next(error);
    }
};

module.exports = {
    uploadAvatar,
    uploadArticleImages
};
