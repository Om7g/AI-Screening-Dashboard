const mongoose = require('mongoose');

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  location: { type: String },
  yearsExperience: { type: Number, default: 0 },
  skills: [String],
  education: String,
  rawText: String,
  score: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Candidate', CandidateSchema);
