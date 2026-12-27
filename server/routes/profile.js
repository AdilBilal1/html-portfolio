const express = require('express');
const Profile = require('../models/Profile');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Default profile document used when DB is empty
const DEFAULT_PROFILE = {
  name: 'Adil Bilal',
  title: 'ML / DL Engineer',
  tagline: 'Turning data into intelligent systems',
  about:
    "I'm Adil Bilal, a Machine Learning / Deep Learning Engineer currently pursuing a BS in Computer Science (BSCS) at Bahria University, Lahore Campus. I build end-to-end AI solutions — from data pipelines and model research to deployment — with a strong focus on computer vision, NLP and MLOps.",
  location: 'Lahore, Pakistan',
  email: 'adilbilal@example.com',
  phone: '+92 300 0000000',
  resumeLink: '',
  social: {
    github: 'https://github.com/adilbilal',
    linkedin: 'https://linkedin.com/in/adilbilal',
    kaggle: 'https://kaggle.com/adilbilal',
    twitter: '',
  },
  stats: [
    { label: 'Projects Completed', value: '15+' },
    { label: 'Models Deployed', value: '10+' },
    { label: 'CGPA', value: '3.6+' },
    { label: 'Certifications', value: '8+' },
  ],
  services: [
    {
      icon: '🧠',
      title: 'Machine Learning Solutions',
      description: 'Custom supervised/unsupervised models for prediction, classification, and recommendation tasks.',
    },
    {
      icon: '👁️',
      title: 'Deep Learning & Computer Vision',
      description: 'CNNs, Transformers and YOLO-based models for image recognition, detection and segmentation.',
    },
    {
      icon: '💬',
      title: 'NLP & LLM Applications',
      description: 'Text analytics, chatbots, RAG pipelines and fine-tuning of large language models.',
    },
    {
      icon: '⚙️',
      title: 'MLOps & Deployment',
      description: 'Production-grade model APIs with FastAPI/Docker, monitoring and CI/CD for ML workflows.',
    },
  ],
};

// GET /api/profile (public)
router.get('/', async (req, res) => {
  try {
    const docs = await Profile.find();
    const profile = { ...DEFAULT_PROFILE };
    docs.forEach((d) => {
      profile[d.key] = d.value;
    });
    res.json({ success: true, data: profile });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/profile (admin — upsert one or more keys)
router.put('/', protect, async (req, res) => {
  try {
    const updates = req.body || {};
    for (const [key, value] of Object.entries(updates)) {
      await Profile.findOneAndUpdate(
        { key },
        { key, value },
        { upsert: true, new: true, runValidators: true }
      );
    }
    const docs = await Profile.find();
    const profile = { ...DEFAULT_PROFILE };
    docs.forEach((d) => {
      profile[d.key] = d.value;
    });
    res.json({ success: true, data: profile });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
