const express = require('express');
const router = express.Router();
const mainController = require('../controllers/main.controller');

// Ruta de estado en JSON
router.get('/status', mainController.getStatus);

module.exports = router;
