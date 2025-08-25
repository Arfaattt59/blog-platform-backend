// file: backend/index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

// We will create and import these route files in the next steps
import userRoutes from './routes/userRoutes.js';
import postRoutes from './routes/postRoutes.js';
import aiRoutes from './routes/aiRoutes.js'; // 1. Import AI routes

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// This allows our server to accept requests from different origins
app.use(cors({
  origin: [
    'https://blog-platform-frontendd.netlify.app',      // without trailing slash
    'https://blog-platform-frontendd.netlify.app/'     // WITH trailing slash
  ]
}));

// This allows our server to accept JSON data in the body of requests
app.use(express.json()); 

app.get('/', (req, res) => {
  res.send('API is running...');
});

// We will uncomment these lines when our routes are ready
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/ai', aiRoutes); // 2. Add the AI route

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));