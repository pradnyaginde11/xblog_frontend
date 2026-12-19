const router = require('express').Router();
const c = require('../controllers/authController');
const { asyncHandler } = require('../utils/helpers');
router.post('/register', asyncHandler(c.register));
router.post('/login', asyncHandler(c.login));
router.post('/google-login', asyncHandler(c.googleLogin));
module.exports = router;
