const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Create database folder if it doesn't exist
const dbFolder = path.join(__dirname);

if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
}

// Database file
const dbPath = path.join(dbFolder, "tea.db");

// Connect to SQLite
const db = new Database(dbPath);

// Enable Foreign Keys
db.pragma("foreign_keys = ON");

// Create Tea Samples Table
db.prepare(`
CREATE TABLE IF NOT EXISTS tea_samples (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    image_path TEXT NOT NULL,

    tea_type TEXT,

    collector TEXT,

    location TEXT,

    lighting TEXT,

    remarks TEXT,

    device TEXT,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`).run();

console.log("✅ SQLite Database Connected");

module.exports = db;