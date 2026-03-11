const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, '../logs/log.txt');

const loggerMiddleware = (req, res, next) => {
    const date = new Date();
    const formattedDate = date.toISOString().split('T')[0];
    const formattedTime = date.toISOString().split('T')[1].split('.')[0];

    const logEntry = `[${formattedDate} ${formattedTime}] Ruta accedida: ${req.method} ${req.originalUrl}\n`;

    fs.appendFile(logFilePath, logEntry, (err) => {
        if (err) {
            console.error('Error al guardar el log de acceso:', err);
        }
    });

    next();
};

module.exports = loggerMiddleware;
