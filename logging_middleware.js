const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'app.log');

function logInfo(message, data) {
    const log = `[INFO] ${new Date().toISOString()} - ${message} ${data ? JSON.stringify(data) : ''}\n`;
    fs.appendFileSync(logFile, log);
}

function logError(message, error) {
    const log = `[ERROR] ${new Date().toISOString()} - ${message} ${error ? error.toString() : ''}\n`;
    fs.appendFileSync(logFile, log);
}

module.exports = { logInfo, logError };
