const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

// IMPORTANT: load index first to register all models
require('./models/index');
require('./models/User');
require('./models/Course');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth',         require('./routes/auth'));
app.use('/api/courses',      require('./routes/courses'));
app.use('/api/modules',      require('./routes/modules'));
app.use('/api/videos',       require('./routes/videos'));
app.use('/api/enrollments',  require('./routes/enrollments'));
app.use('/api/progress',     require('./routes/progress'));
app.use('/api/certificates', require('./routes/certificates'));
app.use('/api/payments',     require('./routes/payments'));
app.use('/api/admin',        require('./routes/admin'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'LearnSphere API is running', timestamp: new Date() });
});

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/learnsphere')
  .then(() => {
    console.log('✅ Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 LearnSphere server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

module.exports = app;