require('dotenv').config();
const express = require('express');
const path = require('path');
const mainRoutes = require('./routes/index.routes');
const loggerMiddleware = require('./middlewares/logger.middleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(loggerMiddleware); // Middleware para registrar accesos en archivos planos
app.use(express.static(path.join(__dirname, 'public'))); // Servir contenido estático
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/', mainRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado. Escuchando en el puerto ${PORT}`);
});
