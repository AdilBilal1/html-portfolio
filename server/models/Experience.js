const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, default: '' },
    startDate: { type: String, required: true }, // e.g. "Jan 2024"
    endDate: { type: String, default: 'Present' },
    current: { type: Boolean, default: false },
    description: { type: String, required: true },
    bullets: [{ type: String }],
    type: { type: String, enum: ['Work', 'Education'], default: 'Work' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Experience', experienceSchema);
