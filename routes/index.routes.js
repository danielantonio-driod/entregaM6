const express = require('express');
const router = express.Router();
const mainController = require('../controllers/main.controller');

// Ruta principal que delega la respuesta en el controlador
// (Normalmente serviría el index.html de public, pero mostramos cómo responder explícitamente si se usa)
router.get('/', mainController.getHome);

// Ruta de estado en JSON
router.get('/status', mainController.getStatus);

module.exports = router;
