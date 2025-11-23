import fs from "fs";
import path from "path";

const LOG_FILE = path.resolve("logs.txt");

export function logAction(action) {
  const entry = `[${new Date().toISOString()}] ${action}\n`;
  fs.appendFile(LOG_FILE, entry, (e) => {
    if (e) console.log("Log write error:", e);
  });
}
