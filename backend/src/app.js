const express = require('express');
const mongoose = require('mongoose');
const candidateRoutes = require('./routes/candidates');
const uploadRoutes = require('./routes/upload');

const app = express();
app.use(express.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ai_screening';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/candidates', candidateRoutes);
app.use('/api/upload', uploadRoutes);

// simple health check
app.get('/api/health', (req,res)=> res.json({status: 'ok'}));

module.exports = app;
