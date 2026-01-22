import path from "path";
import fs from "fs";

const logFilePath = path.resolve(process.cwd(), "_log.txt");
// Helper to append logs to file
function writeLog(data: any) {
    const logEntry = `[${new Date().toISOString()}] ${JSON.stringify(data)}\n\n`;
    fs.appendFileSync(logFilePath, logEntry);
}


async function play() {
    writeLog('log');
}

play();
