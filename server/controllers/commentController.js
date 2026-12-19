const Comment = require('../models/Comment');
const Post = require('../models/Post');
const { validId, sendNotFound, isOwnerOrAdmin } = require('../utils/helpers');
exports.create = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  if (typeof req.body.text !== 'string' || !req.body.text.trim()) return res.status(400).json({ message: 'Comment text required' });
  const post = await Post.findById(req.params.id);
  if (!post) return sendNotFound(res);
  const comment = await Comment.create({ text: req.body.text, post: post._id, author: req.user._id });
  post.comments.push(comment._id);
  await post.save();
  res.status(201).json(comment);
};
exports.list = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  if (!await Post.exists({ _id: req.params.id })) return sendNotFound(res);
  res.json(await Comment.find({ post: req.params.id }).populate('author', 'name email').sort({ createdAt: 1 }));
};
exports.remove = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  const comment = await Comment.findById(req.params.id);
  if (!comment) return sendNotFound(res);
  if (!isOwnerOrAdmin(req.user, comment.author)) return res.status(403).json({ message: 'Forbidden' });
  await Post.updateOne({ _id: comment.post }, { $pull: { comments: comment._id } });
  await comment.deleteOne();
  res.json({ message: 'Comment deleted successfully' });
};
