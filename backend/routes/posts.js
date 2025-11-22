const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');

// create post
router.post('/', auth, async (req,res)=>{
  try{
    const { text } = req.body;
    if(!text) return res.status(400).json({ msg: 'Post text required' });
    const user = await User.findById(req.user.id);
    const post = new Post({ author: user._id, authorName: user.name, text });
    await post.save();
    res.json(post);
  }catch(err){
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// get all posts (latest first)
router.get('/', async (req,res)=>{
  try{
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  }catch(err){
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
