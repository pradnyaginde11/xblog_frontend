const jwt = require('jsonwebtoken');
const User = require('../models/User');
async function optionalAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header) return next();
  if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Invalid authorization header' });
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    req.user = await User.findById(payload.id);
    if (!req.user) return res.status(401).json({ message: 'User no longer exists' });
    next();
  } catch (err) { return res.status(401).json({ message: 'Invalid or expired token' }); }
}
function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ message: 'Authentication required' });
  next();
}
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });
  next();
}
module.exports = { optionalAuth, requireAuth, requireAdmin };
