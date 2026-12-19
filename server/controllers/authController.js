const User = require('../models/User');
const bcrypt = require('bcryptjs');
const admin = require('firebase-admin');
const { safeUser, signToken } = require('../utils/helpers');

exports.register = async (req, res) => {
  const { name, email, password, avatar } = req.body;
  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof password !== 'string' || password.length < 8)
    return res.status(400).json({ message: 'Valid name, email and password (8+ characters) required' });
  if (await User.exists({ email: email.toLowerCase().trim() })) return res.status(409).json({ message: 'Email already registered' });
  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed, avatar: avatar || '' });
  res.status(201).json({ user: safeUser(user), token: signToken(user) });
};
exports.login = async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.toLowerCase().trim() : '';
  const user = await User.findOne({ email }).select('+password');
  if (!user || !user.password || typeof req.body.password !== 'string' || !(await bcrypt.compare(req.body.password, user.password)))
    return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ user: safeUser(user), token: signToken(user) });
};
// Require a valid Firebase ID token. Never trust user-provided email/role alone for Google login.
exports.googleLogin = async (req, res) => {
  if (!req.body.idToken || typeof req.body.idToken !== 'string') return res.status(400).json({ message: 'Firebase idToken required' });
  if (!admin.apps.length) admin.initializeApp({ credential: admin.credential.applicationDefault() });
  let decoded;
  try { decoded = await admin.auth().verifyIdToken(req.body.idToken); }
  catch (err) { return res.status(401).json({ message: 'Invalid Firebase ID token' }); }
  if (!decoded.email || decoded.email_verified !== true) return res.status(401).json({ message: 'Verified email required' });
  let user = await User.findOne({ email: decoded.email.toLowerCase() });
  if (!user) user = await User.create({ name: decoded.name || decoded.email.split('@')[0], email: decoded.email, avatar: decoded.picture || '', firebaseUid: decoded.uid });
  else if (!user.firebaseUid) { user.firebaseUid = decoded.uid; await user.save(); }
  res.json({ user: { _id: user._id, name: user.name, email: user.email, avatar: user.avatar, role: user.role }, token: signToken(user) });
};
