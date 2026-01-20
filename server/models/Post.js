const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  username: String,
  description: String,
  image: String, // URL of the image
  likes: { type: Number, default: 0 },
  comments: [{ text: String, user: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', PostSchema);