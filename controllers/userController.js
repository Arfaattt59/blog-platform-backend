// file: backend/controllers/userController.js
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// Helper function to generate a token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, username } = req.body; // 1. Get username from body

  if (!name || !email || !password || !username) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  // 2. Check if email OR username already exists
  const userExists = await User.findOne({ $or: [{ email }, { username }] });
  if (userExists) {
    res.status(400);
    throw new Error('User with that email or username already exists');
  }

 const user = await User.create({ name, email, password, username });

  if (user) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Authenticate a user (login)
// @route   POST /api/users/login
// @access  Public
// @desc    Authenticate a user (login)
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body; // User can send email or username in the "email" field

  // 4. Find user by EITHER email or username
  const user = await User.findOne({ 
    $or: [{ email: email }, { username: email }] 
  });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid credentials');
  }
});

export { registerUser, authUser };