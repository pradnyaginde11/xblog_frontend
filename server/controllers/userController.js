const User = require('../models/User');
const Post = require('../models/Post');
const { validId, sendNotFound } = require('../utils/helpers');
async function profile(user, res) {
  if (!user) return sendNotFound(res);
  const postCount = await Post.countDocuments({ author: user._id });
  res.json({ _id: user._id, name: user.name, email: user.email, avatar: user.avatar, postCount });
}
exports.me = (req, res) => profile(req.user, res);
exports.getById = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  return profile(await User.findById(req.params.id), res);
};
exports.updateMe = async (req, res) => {
  const updates = {};
  for (const key of ['name', 'avatar']) if (Object.hasOwn(req.body, key)) updates[key] = req.body[key];
  if ((updates.name !== undefined && (typeof updates.name !== 'string' || !updates.name.trim())) ||
      (updates.avatar !== undefined && typeof updates.avatar !== 'string')) return res.status(400).json({ message: 'Invalid profile fields' });
  const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, { new: true, runValidators: true });
  res.json({ _id: user._id, name: user.name, email: user.email, avatar: user.avatar });
};
exports.myPosts = async (req, res) => {
  const posts = await Post.find({ author: req.user._id }).populate('likes', '_id').sort({ createdAt: -1 });
  res.json(posts.map(p => ({ ...p.toObject(), commentCount: p.comments.length })));
};
