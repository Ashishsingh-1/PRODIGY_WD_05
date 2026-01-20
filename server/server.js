const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Post = require('./models/Post');

const app = express();

// --- ⚠️ VIDEO SUPPORT KE LIYE LIMIT 50MB KI GAYI HAI ---
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));
// -------------------------------------------------------

app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/socialApp')
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Connection Error:", err));

// ... Baaki ka code same rahega ...
// (Routes wagarah change karne ki zaroorat nahi hai)
// ...

// 1. GET: Fetch all posts
app.get('/api/posts', async (req, res) => {
    try {
      const posts = await Post.find().sort({ createdAt: -1 });
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Error fetching posts" });
    }
  });
  
  // 2. POST: Create a new post
  app.post('/api/posts', async (req, res) => {
    try {
      const newPost = new Post(req.body);
      await newPost.save();
      res.json(newPost);
    } catch (error) {
      res.status(500).json({ error: "Error creating post" });
    }
  });
  
  // 3. PUT: Like a post
  app.put('/api/posts/like/:id', async (req, res) => {
    try {
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ error: "Post not found" });
      
      post.likes += 1;
      await post.save();
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Error liking post" });
    }
  });
  
  // 4. POST: Add a comment
  app.post('/api/posts/comment/:id', async (req, res) => {
    try {
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ error: "Post not found" });
  
      post.comments.push({ 
          text: req.body.text, 
          user: "Anonymous" 
      });
      
      await post.save();
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Error commenting" });
    }
  });
  
  // 5. DELETE: Delete a post
  app.delete('/api/posts/:id', async (req, res) => {
    try {
      await Post.findByIdAndDelete(req.params.id);
      res.json({ message: "Post deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Error deleting post" });
    }
  });
  
  // 6. PUT: Update/Edit a post
  app.put('/api/posts/:id', async (req, res) => {
    try {
      const { description, image } = req.body;
      const updatedPost = await Post.findByIdAndUpdate(
        req.params.id,
        { description, image },
        { new: true } 
      );
      res.json(updatedPost);
    } catch (error) {
      res.status(500).json({ error: "Error updating post" });
    }
  });
  
  const PORT = 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));