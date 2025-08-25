// file: backend/routes/userRoutes.js
import express from 'express';
const router = express.Router();
import { registerUser, authUser } from '../controllers/userController.js';

// When a POST request is made to '/', it will call the registerUser function
router.post('/', registerUser);

// When a POST request is made to '/login', it will call the authUser function
router.post('/login', authUser);

export default router;