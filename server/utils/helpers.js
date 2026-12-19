const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const validId = id => mongoose.isValidObjectId(id);
const sendNotFound = res => res.status(404).json({ message: 'Not found' });
const safeUser = u => ({ id: String(u._id), name: u.name, email: u.email, avatar: u.avatar, role: u.role });
const signToken = u => jwt.sign({ id: String(u._id), role: u.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const isOwnerOrAdmin = (user, authorId) => user.role === 'admin' || String(user._id) === String(authorId);
module.exports = { validId, sendNotFound, safeUser, signToken, asyncHandler, isOwnerOrAdmin };
