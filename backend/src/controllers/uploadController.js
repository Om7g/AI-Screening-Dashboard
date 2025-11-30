const multer = require('multer');
const Candidate = require('../models/Candidate');
const { parseResumeBuffer } = require('../services/resumeParser');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

exports.uploadMiddleware = upload.single('resume');

exports.handleUpload = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const buffer = req.file.buffer;
    const parsed = await parseResumeBuffer(buffer);

    // Map parsed fields to Candidate model
    const candidate = new Candidate({
      name: parsed.name || 'Unknown',
      email: parsed.email || '',
      location: parsed.location || '',
      yearsExperience: parsed.yearsExperience || 0,
      skills: parsed.skills || [],
      education: parsed.education || '',
      score: parsed.score || 0,
      raw: parsed.rawText || ''
    });

    await candidate.save();
    res.status(201).json({ id: candidate._id, message: 'Uploaded and parsed' });
  } catch (err) {
    console.error('handleUpload error:', err);
    res.status(500).json({ error: 'Upload failed' });
  }
};
