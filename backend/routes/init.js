/**
 * Initialization Routes
 */

const express = require('express');
const router = express.Router();
const { initialize } = require('../controllers/initController');

// POST /api/init
router.post('/', initialize);

module.exports = router;

