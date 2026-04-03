const fs = require('fs');
const mysql = require('mysql2/promise');
require('dotenv').config();

const DATA_FILE = './backend/users.json';

async function migrate() {
    if (!fs.existsSync(DATA_FILE)) {
        console.log("No users.json found to migrate.");
        return;
    }

    const users = JSON.parse(fs.readFileSync(DATA_FILE));
    if (users.length === 0) {
        console.log("users.json is empty.");
        return;
    }

    console.log(`Found ${users.length} users to migrate.`);

    const db = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME
    });

    for (const user of users) {
        try {
            await db.query(
                "INSERT IGNORE INTO users (name, email, password) VALUES (?, ?, ?)",
                [user.name, user.email, user.password]
            );
            console.log(`Migrated: ${user.email}`);
        } catch (err) {
            console.error(`Failed to migrate ${user.email}:`, err.message);
        }
    }

    await db.end();
    console.log("Migration complete! Check HeidiSQL now.");
}

migrate();
