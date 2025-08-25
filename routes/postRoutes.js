// file: backend/routes/postRoutes.js
import express from 'express';
const router = express.Router();
import { getPosts, createPost, getPostById, getMyPosts, updatePost, deletePost, likePost, createComment, deleteComment } from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';

// This is the correct route for a user's own posts
router.route('/myposts').get(protect, getMyPosts);

// These are your other existing routes
router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').get(getPostById).put(protect, updatePost).delete(protect, deletePost);
router.route('/:id/like').put(protect, likePost);
router.route('/:id/comments').post(protect, createComment); // 2. Add this new route
router.route('/:id/comments/:commentId').delete(protect, deleteComment);

export default router;