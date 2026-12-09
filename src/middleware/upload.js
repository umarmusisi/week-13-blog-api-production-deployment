const multer = require('multer');

// Configure temporary memory storage
const storage = multer.memoryStorage();

// Maximum image size: 3MB
const MAX_FILE_SIZE = 3 * 1024 * 1024;

// Allowed image MIME types
const allowedMimeTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

// Validate uploaded files
const fileFilter = (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(
            new Error(
                'Invalid file type. Only JPEG, PNG and WEBP images are allowed.'
            ),
            false
        );
    }
};

// Configure Multer
const upload = multer({
    storage: storage,

    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 5
    },

    fileFilter: fileFilter
});

module.exports = upload;
