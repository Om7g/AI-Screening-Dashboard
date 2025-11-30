const express = require('express');
const multer = require('multer');
const uploadController = require('../controllers/uploadController');
const upload = multer(); // memory storage

const router = express.Router();
router.post('/', upload.single('resume'), uploadController.uploadResume);

module.exports = router;
