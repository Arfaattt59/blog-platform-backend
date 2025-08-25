// file: backend/models/postModel.js
import mongoose from 'mongoose';

const commentSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
   // name: { type: String, required: true }, // Store user's name for easy display
    text: { type: String, required: true },
}, { timestamps: true });

const postSchema = mongoose.Schema({
  // This creates a link between this Post and a User
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  title: { 
    type: String, 
    required: true 
  },
  content: { 
    type: String, 
    required: true 
  },
  coverImage: { 
    type: String, 
    required: false // Not required, can be added later
  },
   likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [commentSchema],
}, { 
  timestamps: true 
});


const Post = mongoose.model('Post', postSchema);
export default Post;