/**
 * Seed script — populates MongoDB with Adil Bilal's portfolio data.
 * Usage: node server/seed.js   (or npm run seed)
 */
require('dotenv').config();
const mongoose = require('mongoose');

const Admin = require('./models/Admin');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Experience = require('./models/Experience');
const Message = require('./models/Message');
const Profile = require('./models/Profile');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

const projects = [
  {
    title: 'Brain Tumor Detection using CNN',
    description:
      'Deep learning pipeline that classifies MRI brain scans into tumor/no-tumor with 97.4% accuracy using a custom CNN with transfer learning (ResNet50).',
    longDescription:
      'Built an end-to-end medical imaging system: preprocessing (skull stripping, normalization), augmentation, fine-tuned ResNet50, Grad-CAM explainability, and a Flask web app for radiologists.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask', 'Grad-CAM'],
    category: 'Deep Learning',
    demoLink: '',
    githubLink: 'https://github.com/adilbilal/brain-tumor-detection',
    featured: true,
    order: 1,
  },
  {
    title: 'Urdu/Hindi Sentiment Analysis (BERT)',
    description:
      'Fine-tuned transformer model for sentiment classification of Roman-Urdu code-mixed social media text; F1-score of 0.91.',
    technologies: ['Python', 'PyTorch', 'HuggingFace Transformers', 'NLP', 'FastAPI'],
    category: 'NLP',
    githubLink: 'https://github.com/adilbilal/urdu-sentiment-bert',
    featured: true,
    order: 2,
  },
  {
    title: 'Real-Time Object Detection with YOLOv8',
    description:
      'Traffic monitoring system detecting vehicles, pedestrians and violations in real time at 45+ FPS on edge hardware.',
    technologies: ['Python', 'YOLOv8', 'Ultralytics', 'OpenCV', 'ONNX Runtime'],
    category: 'Computer Vision',
    githubLink: 'https://github.com/adilbilal/yolo-traffic-monitor',
    featured: true,
    order: 3,
  },
  {
    title: 'House Price Prediction — Ensemble ML',
    description:
      'Regression system combining XGBoost, Random Forest and Stacking with feature engineering; RMSE improved by 23% over baseline.',
    technologies: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'MLflow'],
    category: 'Machine Learning',
    githubLink: 'https://github.com/adilbilal/house-price-ml',
    order: 4,
  },
  {
    title: 'Sign Language Recognition (LSTM)',
    description:
      'Hand-gesture recognition from webcam using MediaPipe landmarks + LSTM classifier for real-time sign language translation.',
    technologies: ['Python', 'MediaPipe', 'TensorFlow', 'LSTM', 'Streamlit'],
    category: 'Deep Learning',
    githubLink: 'https://github.com/adilbilal/sign-language-lstm',
    order: 5,
  },
  {
    title: 'MERN E-Commerce with Recommendation Engine',
    description:
      'Full-stack e-commerce app (React + Node + MongoDB) with collaborative-filtering product recommendations and Stripe checkout.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'ALS Recommender'],
    category: 'Web',
    githubLink: 'https://github.com/adilbilal/mern-shop',
    order: 6,
  },
];

const skills = [
  // Programming
  { name: 'Python', category: 'Programming', proficiency: 92, order: 1 },
  { name: 'C++', category: 'Programming', proficiency: 75, order: 2 },
  { name: 'JavaScript / TypeScript', category: 'Programming', proficiency: 78, order: 3 },
  { name: 'SQL', category: 'Programming', proficiency: 80, order: 4 },
  // Machine Learning
  { name: 'scikit-learn', category: 'Machine Learning', proficiency: 90, order: 5 },
  { name: 'XGBoost / LightGBM', category: 'Machine Learning', proficiency: 85, order: 6 },
  { name: 'Feature Engineering', category: 'Machine Learning', proficiency: 88, order: 7 },
  { name: 'Model Evaluation & Tuning', category: 'Machine Learning', proficiency: 87, order: 8 },
  // Deep Learning
  { name: 'PyTorch', category: 'Deep Learning', proficiency: 88, order: 9 },
  { name: 'TensorFlow / Keras', category: 'Deep Learning', proficiency: 85, order: 10 },
  { name: 'CNNs / RNNs / Transformers', category: 'Deep Learning', proficiency: 84, order: 11 },
  { name: 'Computer Vision (OpenCV, YOLO)', category: 'Deep Learning', proficiency: 86, order: 12 },
  { name: 'NLP (HuggingFace, spaCy)', category: 'Deep Learning', proficiency: 82, order: 13 },
  // Data
  { name: 'Pandas / NumPy', category: 'Data', proficiency: 93, order: 14 },
  { name: 'Matplotlib / Seaborn', category: 'Data', proficiency: 88, order: 15 },
  { name: 'Data Pipelines (ETL)', category: 'Data', proficiency: 80, order: 16 },
  // Web
  { name: 'React.js', category: 'Web', proficiency: 80, order: 17 },
  { name: 'Node.js / Express', category: 'Web', proficiency: 78, order: 18 },
  { name: 'MongoDB / Mongoose', category: 'Web', proficiency: 76, order: 19 },
  { name: 'FastAPI / Flask', category: 'Web', proficiency: 85, order: 20 },
  // Tools
  { name: 'Git / GitHub', category: 'Tools', proficiency: 88, order: 21 },
  { name: 'Docker', category: 'Tools', proficiency: 75, order: 22 },
  { name: 'MLflow / Weights & Biases', category: 'Tools', proficiency: 78, order: 23 },
  { name: 'Jupyter / Colab', category: 'Tools', proficiency: 95, order: 24 },
];

const experiences = [
  {
    role: 'BS Computer Science (BSCS)',
    company: 'Bahria University, Lahore Campus',
    location: 'Lahore, Pakistan',
    startDate: 'Sep 2022',
    endDate: 'Present',
    current: true,
    type: 'Education',
    description:
      'Pursuing a Bachelor of Science in Computer Science with focus on AI, machine learning and data science coursework and research.',
    bullets: [
      'Coursework: Machine Learning, Deep Learning, Data Structures & Algorithms, Databases, Linear Algebra, Probability & Statistics',
      'Active member of the university AI/ML society; organized workshops on PyTorch and computer vision',
    ],
    order: 1,
  },
  {
    role: 'Machine Learning Engineer (Freelance)',
    company: 'Self-Employed / Upwork',
    location: 'Remote',
    startDate: 'Mar 2024',
    endDate: 'Present',
    current: true,
    type: 'Work',
    description: 'Delivering end-to-end ML solutions for clients across vision, NLP and tabular domains.',
    bullets: [
      'Built and deployed 10+ production models as REST APIs using FastAPI and Docker',
      'Improved client model accuracy by up to 25% through data-centric AI practices',
    ],
    order: 2,
  },
  {
    role: 'AI/ML Intern',
    company: 'Tech Startup (Computer Vision)',
    location: 'Lahore, Pakistan',
    startDate: 'Jun 2024',
    endDate: 'Aug 2024',
    current: false,
    type: 'Work',
    description: 'Worked on defect detection models for manufacturing quality assurance.',
    bullets: [
      'Trained YOLOv8 segmentation models reducing missed defects by 31%',
      'Automated dataset labeling pipeline cutting annotation time by 60%',
    ],
    order: 3,
  },
];

const profileKeys = {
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
};

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB. Clearing collections...');

  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Experience.deleteMany({}),
    Message.deleteMany({}),
    Profile.deleteMany({}),
  ]);

  await Project.insertMany(projects);
  console.log(`✔ Seeded ${projects.length} projects`);
  await Skill.insertMany(skills);
  console.log(`✔ Seeded ${skills.length} skills`);
  await Experience.insertMany(experiences);
  console.log(`✔ Seeded ${experiences.length} experiences`);

  for (const [key, value] of Object.entries(profileKeys)) {
    await Profile.findOneAndUpdate({ key }, { key, value }, { upsert: true });
  }
  console.log('✔ Seeded profile');

  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    await Admin.create({
      name: 'Adil Bilal',
      email: 'admin@adilbilal.dev',
      password: 'admin123', // change after first login!
    });
    console.log('✔ Created admin → admin@adilbilal.dev / admin123 (CHANGE THIS PASSWORD)');
  } else {
    console.log('• Admin already exists, skipped');
  }

  await mongoose.disconnect();
  console.log('🌱 Seeding complete!');
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
