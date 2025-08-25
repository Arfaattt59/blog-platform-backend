// file: backend/controllers/postController.js
import asyncHandler from 'express-async-handler';
import Post from '../models/postModel.js';

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
const getPosts = asyncHandler(async (req, res) => {
const posts = await Post.find({}).populate('user', 'name').populate('comments.user');
  res.json(posts);
});

const getMyPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ user: req.user._id });
  
  console.log('--- DATA BEING SENT FROM BACKEND ---');
  console.log(JSON.stringify(posts, null, 2));
  console.log('------------------------------------');

  res.json(posts);
  
});

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = asyncHandler(async (req, res) => {
  const { title, content, coverImage } = req.body;

  if (!title || !content) {
    res.status(400);
    throw new Error('Please add a title and content');
  }

  const post = new Post({
    title,
    content,
    coverImage: coverImage || '/images/sample.jpg', // Default image if none provided
    user: req.user._id,
  });

  const createdPost = await post.save();
  res.status(201).json(createdPost);
});

// @desc    Get post by ID
// @route   GET /api/posts/:id
// @access  Public
const getPostById = asyncHandler(async (req, res) => {
const post = await Post.findById(req.params.id).populate('user', 'name').populate('comments.user');
    if (post) {
        res.json(post);
    } else {
        res.status(404);
        throw new Error('Post not found');
    }
});

// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  // Check if the post belongs to the user
  if (post.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedPost);
});

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  if (post.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized');
  }
  await post.deleteOne();
  res.json({ message: 'Post removed' });
});

// @desc    Get logged in user's posts
// @route   GET /api/posts/dashboard
// @access  Private
const getUserPosts = asyncHandler(async (req, res) => {
  // The 'protect' middleware adds the user's ID to the request object (req.user._id)
  // Find all posts where the 'user' field matches the logged-in user's ID
  const posts = await Post.find({ user: req.user._id }).sort({ createdAt: -1 }); // Sort by newest first
  res.status(200).json(posts);
});

// (We will add Update and Delete functions later if needed)

// Add this new function to postController.js
// @desc    Like a post
// @route   PUT /api/posts/:id/like
// @access  Private
const likePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }

  // Check if the post has already been liked by this user
  const alreadyLiked = post.likes.find(
    (like) => like.toString() === req.user.id.toString()
  );

  if (alreadyLiked) {
    // If already liked, unlike it
    post.likes = post.likes.filter(
      (like) => like.toString() !== req.user.id.toString()
    );
  } else {
    // Otherwise, like it
    post.likes.push(req.user.id);
  }

  await post.save();
  res.json(post);
});

// Add this new function inside postController.js
// @desc    Comment on a post
// @route   POST /api/posts/:id/comments
// @access  Private
const createComment = asyncHandler(async (req, res) => {
  const { text } = req.body;
const post = await Post.findById(req.params.id).populate('user', 'name').populate('comments.user', 'name');

  if (post) {
    const comment = {
      text,
      // name: req.user.name,
      user: req.user._id,
    };

    post.comments.push(comment);
    await post.save();
    res.status(201).json({ message: 'Comment added' });
  } else {
    res.status(404);
    throw new Error('Post not found');
  }
});

// Add this new function to backend/controllers/postController.js
// @desc    Delete a comment
// @route   DELETE /api/posts/:id/comments/:commentId
// @access  Private
const deleteComment = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (post) {
    const comment = post.comments.find(c => c._id.toString() === req.params.commentId);
    if (!comment) {
      res.status(404);
      throw new Error('Comment not found');
    }
    // Check if user is the comment owner
    if (comment.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }
    post.comments = post.comments.filter(c => c._id.toString() !== req.params.commentId);
    await post.save();
    res.json({ message: 'Comment removed' });
  } else {
    res.status(404);
    throw new Error('Post not found');
  }
});

// Make sure to add getUserPosts to the export list!
export { getPosts, createPost, getPostById, getMyPosts, updatePost, deletePost, likePost, createComment, deleteComment };
