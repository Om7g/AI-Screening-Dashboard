const express = require('express');
const candidateController = require('../controllers/candidateController');

const router = express.Router();

router.get('/', candidateController.listCandidates);
router.post('/export', candidateController.exportShortlist);

module.exports = router;
