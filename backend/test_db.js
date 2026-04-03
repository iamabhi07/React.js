const mysql = require('mysql2/promise');

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '', 
        });
        console.log("SUCCESS: Connected to MySQL host.");
        await connection.query("CREATE DATABASE IF NOT EXISTS coffee_db");
        console.log("SUCCESS: Database 'coffee_db' ensured.");
        await connection.end();
    } catch (err) {
        console.error("ERROR: Connection failed.");
        console.error("Code:", err.code);
        console.error("Message:", err.message);
    }
}

testConnection();
