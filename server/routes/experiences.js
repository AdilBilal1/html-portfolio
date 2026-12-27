const express = require('express');
const Experience = require('../models/Experience');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/experiences (public, supports ?type=Work|Education)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.type && req.query.type !== 'All') filter.type = req.query.type;
    const experiences = await Experience.find(filter).sort({ order: 1, startDate: -1 });
    res.json({ success: true, count: experiences.length, data: experiences });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/experiences (admin)
router.post('/', protect, async (req, res) => {
  try {
    const experience = await Experience.create(req.body);
    res.status(201).json({ success: true, data: experience });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/experiences/:id (admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!experience) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, data: experience });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/experiences/:id (admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, message: 'Experience deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
