const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    category: {
      type: String,
      enum: ['Programming', 'Machine Learning', 'Deep Learning', 'Data', 'Web', 'Tools'],
      default: 'Programming',
    },
    proficiency: { type: Number, min: 0, max: 100, default: 70 }, // percentage
    icon: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
