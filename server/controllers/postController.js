const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { validId, sendNotFound, isOwnerOrAdmin } = require('../utils/helpers');
const authorFields = 'name email';
const allowed = body => Object.fromEntries(['title','content','tags','image'].filter(k => Object.hasOwn(body,k)).map(k => [k,body[k]]));
const validPostFields = b => (!Object.hasOwn(b,'title') || (typeof b.title === 'string' && b.title.trim())) &&
  (!Object.hasOwn(b,'content') || (typeof b.content === 'string' && b.content.trim())) &&
  (!Object.hasOwn(b,'tags') || (Array.isArray(b.tags) && b.tags.every(t => typeof t === 'string'))) &&
  (!Object.hasOwn(b,'image') || typeof b.image === 'string');
exports.create = async (req, res) => {
  const body = allowed(req.body);
  if (!body.title || !body.content || !validPostFields(body)) return res.status(400).json({ message: 'Valid title and content required' });
  const post = await Post.create({ ...body, author: req.user._id });
  res.status(201).json(post);
};
exports.getAll = async (req, res) => {
  const filter = {};
  if (typeof req.query.search === 'string' && req.query.search.trim()) {
    const search = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\$&');
    filter.$or = [{ title: { $regex: search, $options: 'i' } }, { content: { $regex: search, $options: 'i' } }];
  }
  if (typeof req.query.tag === 'string' && req.query.tag) filter.tags = req.query.tag;
  const posts = await Post.find(filter).populate('author', authorFields).sort({ createdAt: -1 });
  res.json(posts);
};
exports.getOne = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  const post = await Post.findById(req.params.id).populate('author', authorFields);
  if (!post) return sendNotFound(res);
  const plain = post.toObject();
  res.json({ ...plain, totalLikes: post.likes.length, likedByCurrentUser: !!req.user && post.likes.some(id => id.equals(req.user._id)) });
};
exports.update = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  const post = await Post.findById(req.params.id);
  if (!post) return sendNotFound(res);
  if (!isOwnerOrAdmin(req.user, post.author)) return res.status(403).json({ message: 'Forbidden' });
  const updates = allowed(req.body);
  if (!validPostFields(updates)) return res.status(400).json({ message: 'Invalid post fields' });
  Object.assign(post, updates);
  await post.save();
  res.json(post);
};
exports.remove = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  const post = await Post.findById(req.params.id);
  if (!post) return sendNotFound(res);
  if (!isOwnerOrAdmin(req.user, post.author)) return res.status(403).json({ message: 'Forbidden' });
  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();
  res.json({ message: 'Post deleted successfully' });
};
exports.like = async (req, res) => {
  if (!validId(req.params.id)) return sendNotFound(res);
  const post = await Post.findById(req.params.id);
  if (!post) return sendNotFound(res);
  const existing = post.likes.some(id => id.equals(req.user._id));
  if (existing) post.likes.pull(req.user._id);
  else post.likes.addToSet(req.user._id);
  await post.save();
  res.json({ message: existing ? 'Post unliked' : 'Post liked', totalLikes: post.likes.length });
};
exports.adminAll = async (req, res) => res.json(await Post.find().populate('author', authorFields).sort({ createdAt: -1 }));
