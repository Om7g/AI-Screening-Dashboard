const Candidate = require('../models/Candidate');
const { exportToExcel } = require('../utils/excelExporter');

/**
 * List candidates with optional filters.
 * Supported query params: skills (csv), minExp, location, q (fulltext)
 */
exports.listCandidates = async (req, res) => {
  try {
    const { skills, minExp, location, q } = req.query;
    const filter = {};

    if (skills) filter.skills = { $in: skills.split(',').map(s => s.trim()) };
    if (minExp) filter.yearsExperience = { $gte: Number(minExp) };
    if (location) filter.location = new RegExp(location, 'i');
    if (q) filter.$text = { $search: q };

    const candidates = await Candidate.find(filter).sort({ score: -1, createdAt: -1 }).limit(500);
    res.json(candidates);
  } catch (err) {
    console.error('listCandidates error:', err);
    res.status(500).json({ error: 'Failed to fetch candidates' });
  }
};

exports.exportShortlist = async (req, res) => {
  try {
    const ids = Array.isArray(req.body.ids) ? req.body.ids : [];
    if (!ids.length) return res.status(400).json({ error: 'ids array required' });

    const items = await Candidate.find({ _id: { $in: ids } }).lean();
    const buffer = await exportToExcel(items);

    res.setHeader('Content-Disposition', 'attachment; filename="shortlist.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) {
    console.error('exportShortlist error:', err);
    res.status(500).json({ error: 'Failed to export shortlist' });
  }
};
