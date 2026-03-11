const path = require('path');

const getHome = (req, res) => {
    // Si queremos responder explícitamente con un HTML distinto o delegar simplemente al estático
    res.sendFile(path.join(__dirname, '../public/index.html'));
};

const getStatus = (req, res) => {
    res.json({
        status: 'success',
        message: 'El servidor está funcionando correctamente',
        data: {
            timestamp: new Date().toISOString()
        }
    });
};

module.exports = {
    getHome,
    getStatus
};
