
const sharp = require('sharp');

// Validate actual image content using Sharp
const validateImageContent = async (req, res, next) => {
    try {
        // Collect uploaded files from either upload.single() or upload.array()
        const files = req.file
            ? [req.file]
            : (req.files || []);

        for (const file of files) {

            // Decode image metadata to verify that the file is a valid image
            const metadata = await sharp(file.buffer).metadata();

            // Allow only JPEG, PNG and WEBP
            const allowedFormats = ['jpeg', 'png', 'webp'];

            if (!allowedFormats.includes(metadata.format)) {
                return res.status(400).json({
                    success: false,
                    message: 'Only JPEG, PNG and WEBP images are allowed.'
                });
            }

            // Ensure file MIME type matches the actual image format
            const expectedMimeTypes = {
                jpeg: 'image/jpeg',
                png: 'image/png',
                webp: 'image/webp'
            };

            if (file.mimetype !== expectedMimeTypes[metadata.format]) {
                return res.status(400).json({
                    success: false,
                    message: 'Image content does not match the declared file type.'
                });
            }
        }

        next();

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: 'Invalid or corrupted image file.'
        });
    }
};

module.exports = validateImageContent;