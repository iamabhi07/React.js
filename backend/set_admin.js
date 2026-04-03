const mysql = require('mysql2/promise');
require('dotenv').config();

async function setAdmin() {
    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        // 1. Ensure the 'role' column exists
        try {
            await db.query("ALTER TABLE users ADD COLUMN role ENUM('user', 'admin') DEFAULT 'user' AFTER password");
            console.log("Added 'role' column to users table.");
        } catch (e) {
            if (e.code === 'ER_DUP_COLUMN_NAME') {
                console.log("'role' column already exists.");
            } else {
                throw e;
            }
        }

        // 2. Promote the first user
        const [rows] = await db.query("SELECT id, name FROM users ORDER BY created_at ASC LIMIT 1");
        if (rows.length > 0) {
            await db.query("UPDATE users SET role = 'admin' WHERE id = ?", [rows[0].id]);
            console.log(`Successfully promoted '${rows[0].name}' to ADMIN.`);
        } else {
            console.log("No users found in database to promote.");
        }
        await db.end();
    } catch (err) {
        console.error("Error setting admin:", err.message);
    }
}

setAdmin();
