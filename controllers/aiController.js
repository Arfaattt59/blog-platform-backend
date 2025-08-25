// file: backend/controllers/aiController.js
import asyncHandler from 'express-async-handler';

// @desc    Get MOCK AI suggestions for a post
// @route   POST /api/ai/suggest
// @access  Private
const getAiSuggestions = asyncHandler(async (req, res) => {
  const { content } = req.body;

  // We still check for content to make it realistic
  if (!content || content.trim().length < 50) {
    res.status(400);
    throw new Error('Content must be at least 50 characters long.');
  }

  // --- This is our mock AI response ---
  const mockSuggestions = {
    title: "A Creative Title Based on Your Content",
    summary: "This is a short, AI-generated summary that perfectly captures the essence of your blog post.",
  };

  // We use a timeout to simulate a real API call's delay
  setTimeout(() => {
    res.json(mockSuggestions);
  }, 2000); // 2-second delay
});

export { getAiSuggestions };