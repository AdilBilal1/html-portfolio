require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// ---------- Middleware ----------
app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : '*',
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// ---------- API Routes ----------
app.get('/api/health', (req, res) =>
  res.json({ success: true, message: 'Adil Bilal Portfolio API is running', uptime: process.uptime() })
);
app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/skills', require('./routes/skills'));
app.use('/api/experiences', require('./routes/experiences'));
app.use('/api/contact', require('./routes/messages'));
app.use('/api/profile', require('./routes/profile'));

// ---------- Serve React build in production ----------
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

// ---------- Error handling ----------
app.use(notFound);
app.use(errorHandler);

// ---------- DB + start ----------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.warn(`⚠️  MongoDB connection failed (${err.message}).`);
    console.warn('   The API will still start — run "mongod" or set MONGO_URI in server/.env');
  }
  app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
}

start();

module.exports = app;
