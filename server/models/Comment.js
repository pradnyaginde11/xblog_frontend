const mongoose = require('mongoose');
const { Schema } = mongoose;
const schema = new Schema({
  text: { type: String, required: true, trim: true },
  post: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = mongoose.model('Comment', schema);
