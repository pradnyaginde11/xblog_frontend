const router = require('express').Router();
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { asyncHandler } = require('../utils/helpers');
router.delete('/:id', optionalAuth, requireAuth, asyncHandler(require('../controllers/commentController').remove));
module.exports = router;
