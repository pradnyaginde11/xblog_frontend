const router = require('express').Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { asyncHandler } = require('../utils/helpers');
const upload = multer({
  storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) { cb(null, ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)); }
});
router.post('/', optionalAuth, requireAuth, upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'JPEG, PNG or WebP image required' });
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET)
    return res.status(503).json({ message: 'Cloudinary not configured' });
  cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: 'xblog', resource_type: 'image' }, (err, value) => err ? reject(err) : resolve(value));
    stream.end(req.file.buffer);
  });
  res.status(201).json({ url: result.secure_url });
}));
module.exports = router;
