const multer = require('multer');
const sharp = require('sharp');
const { v4: uuidv4 } = require('uuid');
const config = require('../config');
const { ValidationError } = require('./errorHandler');

// Configure multer for memory storage
const storage = multer.memoryStorage();

// File filter
const fileFilter = (req, file, cb) => {
  if (config.allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ValidationError(`File type ${file.mimetype} not allowed`), false);
  }
};

// Configure multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: config.maxFileSize,
    files: 10 // Maximum 10 files
  }
});

// Image processing middleware
const processImage = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return next();
    }

    const processedFiles = [];

    for (const file of req.files) {
      if (file.mimetype.startsWith('image/')) {
        // Process image with Sharp
        const processedBuffer = await sharp(file.buffer)
          .resize(1200, 1200, { 
            fit: 'inside',
            withoutEnlargement: true 
          })
          .jpeg({ quality: 85 })
          .toBuffer();

        processedFiles.push({
          originalname: file.originalname,
          mimetype: 'image/jpeg',
          buffer: processedBuffer,
          size: processedBuffer.length
        });
      } else {
        // Keep non-image files as is
        processedFiles.push(file);
      }
    }

    req.files = processedFiles;
    next();
  } catch (error) {
    next(new ValidationError('Error processing images'));
  }
};

// Single file upload
const uploadSingle = (fieldName) => {
  return [
    upload.single(fieldName),
    processImage
  ];
};

// Multiple files upload
const uploadMultiple = (fieldName, maxCount = 10) => {
  return [
    upload.array(fieldName, maxCount),
    processImage
  ];
};

// Mixed file uploads
const uploadFields = (fields) => {
  return [
    upload.fields(fields),
    processImage
  ];
};

module.exports = {
  upload,
  processImage,
  uploadSingle,
  uploadMultiple,
  uploadFields
};
