import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only image and PDF files are allowed'), false);
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter,
});

export const uploadToCloudinary = async (file, folder = 'portfolio') => {
  const { default: cloudinary, configureCloudinary } = await import('../config/cloudinary.js');
  configureCloudinary();

  if (!process.env.CLOUDINARY_API_KEY) {
    throw new Error('Cloudinary is not configured. Check CLOUDINARY_API_KEY in backend/.env');
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'auto' },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(file.buffer);
  });
};
