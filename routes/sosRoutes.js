const express = require('express');
const router = express.Router();
const { createSOS, listSOS } = require('../controllers/sosController');

// POST /api/sos/  -> create SOS
router.post('/', createSOS);

// GET /api/sos/   -> list recent SOS
router.get('/', listSOS);

module.exports = router;
