/*const errorHandler = (err, req, res, next) => {

    console.error(err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });

};

module.exports = errorHandler; */
const multer = require('multer');

const errorHandler = (err, req, res, next) => {

    console.error(err.stack);

    let statusCode = err.status || 500;
    let message = err.message || 'Internal Server Error';

    // Handle Multer errors
    if (err instanceof multer.MulterError) {

        switch (err.code) {

            case 'LIMIT_FILE_SIZE':
                statusCode = 413;
                message = 'Image size cannot exceed 3 MB.';
                break;

            case 'LIMIT_FILE_COUNT':
            case 'LIMIT_UNEXPECTED_FILE':
                statusCode = 400;
                message = 'Maximum of 5 images are allowed per upload.';
                break;

            default:
                statusCode = 400;
                message = 'Image upload failed.';
        }
    }

    // Handle unsupported image formats
    if (
        err.message &&
        err.message.includes('Invalid file type')
    ) {
        statusCode = 400;
        message = err.message;
    }

    res.status(statusCode).json({
        success: false,
        message: message
    });

};

module.exports = errorHandler;