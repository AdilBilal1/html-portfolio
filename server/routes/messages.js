const express = require('express');
const rateLimit = require('express-rate-limit');
const Message = require('../models/Message');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Rate limit contact form submissions
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages, please try again later.' },
});

// POST /api/contact (public)
router.post('/', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email and message are required' });
    }
    const created = await Message.create({ name, email, subject, message });
    res.status(201).json({ success: true, message: 'Thanks for reaching out! Your message has been saved.', data: created });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// GET /api/contact (admin — list all messages)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/contact/:id/read (admin — mark read/unread)
router.put('/:id/read', protect, async (req, res) => {
  try {
    const msg = await Message.findById(req.params.id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    msg.read = req.body.read ?? !msg.read;
    await msg.save();
    res.json({ success: true, data: msg });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/contact/:id (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
