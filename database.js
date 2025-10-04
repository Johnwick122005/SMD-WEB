/**
 * Database Configuration
 * * This file initializes a new SQLite database and creates the necessary tables 
 * if they do not already exist. This provides persistence for appointments and chat logs.
 */

const sqlite3 = require('sqlite3').verbose();

// Use a file-based database. It will be created if it doesn't exist.
const DB_SOURCE = "medismart.db";

// Initialize the database connection
const db = new sqlite3.Database(DB_SOURCE, (err) => {
    if (err) {
        // Cannot open database
        console.error(err.message);
        throw err;
    } else {
        console.log('Connected to the SQLite database.');
        // Use serialize to ensure tables are created in order
        db.serialize(() => {
            // Create appointments table
            db.run(`CREATE TABLE IF NOT EXISTS appointments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                doctor_type TEXT NOT NULL,
                appointment_date TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`, (err) => {
                if (err) {
                    console.error("Error creating appointments table:", err.message);
                } else {
                    console.log("Appointments table is ready.");
                }
            });

            // Create chat_logs table
            db.run(`CREATE TABLE IF NOT EXISTS chat_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_query TEXT,
                ai_response TEXT,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`, (err) => {
                if (err) {
                    console.error("Error creating chat_logs table:", err.message);
                } else {
                    console.log("Chat logs table is ready.");
                }
            });
        });
    }
});

module.exports = db;
