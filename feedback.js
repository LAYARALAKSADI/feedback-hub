const express = require('express');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const feedbacksFile = path.join(__dirname, '../data/feedbacks.json');

// Helper functions
const readFeedbacks = () => {
  if (!fs.existsSync(feedbacksFile)) {
    fs.writeFileSync(feedbacksFile, JSON.stringify([]));
  }
  const data = fs.readFileSync(feedbacksFile);
  return JSON.parse(data);
};

const writeFeedbacks = (feedbacks) => {
  fs.writeFileSync(feedbacksFile, JSON.stringify(feedbacks, null, 2));
};

// GET all feedbacks (public)
router.get('/', (req, res) => {
  const feedbacks = readFeedbacks();
  res.json(feedbacks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

// POST new feedback (protected)
router.post('/', authMiddleware, (req, res) => {
  try {
    const feedbacks = readFeedbacks();
    const { title, content, rating, category } = req.body;
    
    const newFeedback = {
      id: uuidv4(),
      userId: req.user.id,
      userName: req.user.name,
      userEmail: req.user.email,
      title: title || 'Untitled',
      content: content || '',
      rating: rating || 3,
      category: category || 'general',
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    feedbacks.push(newFeedback);
    writeFeedbacks(feedbacks);
    
    res.status(201).json(newFeedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE feedback (protected)
router.delete('/:id', authMiddleware, (req, res) => {
  try {
    let feedbacks = readFeedbacks();
    const feedback = feedbacks.find(f => f.id === req.params.id);
    
    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    
    if (feedback.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    feedbacks = feedbacks.filter(f => f.id !== req.params.id);
    writeFeedbacks(feedbacks);
    
    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// LIKE feedback
router.post('/:id/like', authMiddleware, (req, res) => {
  try {
    let feedbacks = readFeedbacks();
    const index = feedbacks.findIndex(f => f.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Feedback not found' });
    }
    
    const likeIndex = feedbacks[index].likes.indexOf(req.user.id);
    
    if (likeIndex === -1) {
      feedbacks[index].likes.push(req.user.id);
    } else {
      feedbacks[index].likes.splice(likeIndex, 1);
    }
    
    writeFeedbacks(feedbacks);
    res.json({ likes: feedbacks[index].likes.length, liked: likeIndex === -1 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;