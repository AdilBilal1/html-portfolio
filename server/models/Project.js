const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    longDescription: { type: String, default: '' },
    technologies: [{ type: String }],
    category: {
      type: String,
      enum: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Web', 'Other'],
      default: 'Machine Learning',
    },
    image: { type: String, default: '' },
    demoLink: { type: String, default: '' },
    githubLink: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
