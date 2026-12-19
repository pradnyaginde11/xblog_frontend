const router = require('express').Router();
const c = require('../controllers/postController');
const cm = require('../controllers/commentController');
const { optionalAuth, requireAuth, requireAdmin } = require('../middleware/auth');
const { asyncHandler } = require('../utils/helpers');
router.use(optionalAuth);
router.get('/admin/all', requireAuth, requireAdmin, asyncHandler(c.adminAll));
router.get('/', asyncHandler(c.getAll));
router.post('/', requireAuth, asyncHandler(c.create));
router.get('/:id', asyncHandler(c.getOne));
router.put('/:id', requireAuth, asyncHandler(c.update));
router.post('/:id', requireAuth, asyncHandler(c.update)); // legacy assignment docs
router.delete('/:id', requireAuth, asyncHandler(c.remove));
router.post('/:id/like', requireAuth, asyncHandler(c.like));
router.post('/:id/comments', requireAuth, asyncHandler(cm.create));
router.get('/:id/comments', asyncHandler(cm.list));
module.exports = router;
