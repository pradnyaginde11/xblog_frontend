const mongoose = require('mongoose');
const { Schema } = mongoose;
const schema = new Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  tags: { type: [String], default: [] },
  image: { type: String, default: '' },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  comments: [{ type: Schema.Types.ObjectId, ref: 'Comment' }]
}, { timestamps: true });
module.exports = mongoose.model('Post', schema);
