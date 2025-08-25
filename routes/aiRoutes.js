// file: backend/routes/aiRoutes.js
import express from 'express';
const router = express.Router();
import { getAiSuggestions } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

router.route('/suggest').post(protect, getAiSuggestions);

export default router;