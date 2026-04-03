require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.SECRET_KEY || 'coffee_secret_key';
const DB_NAME = process.env.DB_NAME || 'coffee_db';

app.use(cors());
app.use(express.json());

// Global Request Logger to see everything hitting the server
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Initialize Database & Tables
const initDB = async () => {
    try {
        await db.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME}`);
        await db.query(`USE ${DB_NAME}`);
        
        // 1. Users Table (with Role)
        await db.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role ENUM('user', 'admin') DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 2. Products Table
        await db.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                sub_heading VARCHAR(255),
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                image_url VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 3. Orders Table
        await db.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                user_name VARCHAR(255),
                email VARCHAR(255),
                total_price DECIMAL(10, 2),
                status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
            )
        `);

        console.log(`MySQL Database '${DB_NAME}' & admin tables initialized successfully.`);
    } catch (err) {
        console.error("Database Error:", err.message);
    }
};

initDB();

// --- MULTER CONFIGURATION FOR IMAGE UPLOADS ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        try {
            const uploadPath = path.resolve(__dirname, '../public/img');
            console.log("MULTER: Attempting to save to:", uploadPath);
            if (!fs.existsSync(uploadPath)) {
                console.log("MULTER: Creating directory:", uploadPath);
                fs.mkdirSync(uploadPath, { recursive: true });
            }
            cb(null, uploadPath);
        } catch (err) {
            console.error("MULTER DESTINATION ERROR:", err.message);
            cb(err);
        }
    },
    filename: (req, file, cb) => {
        try {
            const fileName = Date.now() + '-' + file.originalname.replace(/\s+/g, '-');
            console.log("MULTER: File name generated:", fileName);
            cb(null, fileName);
        } catch (err) {
            console.error("MULTER FILENAME ERROR:", err.message);
            cb(err);
        }
    }
});

const upload = multer({ storage: storage });

// Middleware to verify JWT and check if user is Admin
const isAdmin = (req, res, next) => {
    console.log("AUTH: Checking admin permissions...");
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        console.log("AUTH: No authorization header found.");
        return res.status(401).json({ message: 'Access denied. No token.' });
    }

    try {
        const token = authHeader.split(' ')[1];
        if (!token) throw new Error("Null token");
        
        const decoded = jwt.verify(token, SECRET_KEY);
        console.log(`AUTH: Decoded role: ${decoded.role} for email: ${decoded.email}`);
        
        if (decoded.role !== 'admin') {
            console.log("AUTH: Permission denied. User is not an admin.");
            return res.status(403).json({ message: 'Access denied. Admin only.' });
        }
        
        req.user = decoded;
        next();
    } catch (ex) {
        console.error("AUTH: Token verification failed:", ex.message);
        res.status(400).json({ message: 'Invalid token.' });
    }
};

// --- AUTH ROUTES ---
app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const [existingUser] = await db.query(`SELECT * FROM users WHERE email = ?`, [email]);
        if (existingUser.length > 0) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const [totalUsers] = await db.query(`SELECT COUNT(*) as count FROM users`);
        const role = totalUsers[0].count === 0 ? 'admin' : 'user';

        await db.query(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`, [name, email, hashedPassword, role]);
        res.status(201).json({ message: 'User created successfully', role });
    } catch (err) { res.status(500).json({ message: 'Server error during registration' }); }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const [users] = await db.query(`SELECT * FROM users WHERE email = ?`, [email]);
        const user = users[0];
        if (!user || !(await bcrypt.compare(password, user.password))) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (err) { res.status(500).json({ message: 'Server error during login' }); }
});

// --- PRODUCT ROUTES ---

// Get all products (Public)
app.get('/api/products', async (req, res) => {
    try {
        const [products] = await db.query(`SELECT * FROM products ORDER BY created_at DESC`);
        res.json(products);
    } catch (err) { res.status(500).json({ message: 'Fetch products failed' }); }
});

// Add a product (Admin) - HANDLES FILE UPLOAD
app.post('/api/admin/products', (req, res, next) => {
    console.log("ROUTE: Hit POST /api/admin/products");
    next();
}, isAdmin, upload.single('image'), async (req, res) => {
    console.log("ROUTE: Handling product data...");
    const { name, sub_heading, description, price } = req.body;
    const image_url = req.file ? req.file.filename : 'img4.jpg'; // Default if no image uploaded
    console.log(`Adding product: ${name}, image: ${image_url}`);
    try {
        await db.query(`INSERT INTO products (name, sub_heading, description, price, image_url) VALUES (?, ?, ?, ?, ?)`, 
            [name, sub_heading, description, price, image_url]);
        res.status(201).json({ message: 'Product added successfully' });
    } catch (err) { 
        console.error("Add product SQL Error:", err.message);
        res.status(500).json({ message: 'Add product failed: ' + err.message }); 
    }
});

// Update a product (Admin) - HANDLES OPTIONAL FILE REPLACEMENT
app.put('/api/admin/products/:id', isAdmin, upload.single('image'), async (req, res) => {
    const { id } = req.params;
    const { name, sub_heading, description, price } = req.body;
    let image_url = req.body.image_url; // Keep old image by default
    if (req.file) {
        image_url = req.file.filename; // Use new image if uploaded
    }
    console.log(`Updating product ${id}: ${name}, image: ${image_url}`);
    try {
        await db.query(`UPDATE products SET name=?, sub_heading=?, description=?, price=?, image_url=? WHERE id=?`, 
            [name, sub_heading, description, price, image_url, id]);
        res.json({ message: 'Product updated successfully' });
    } catch (err) { 
        console.error("Update product SQL Error:", err.message);
        res.status(500).json({ message: 'Update product failed: ' + err.message }); 
    }
});

app.delete('/api/admin/products/:id', isAdmin, async (req, res) => {
    const { id } = req.params;
    try {
        await db.query(`DELETE FROM products WHERE id=?`, [id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (err) { res.status(500).json({ message: 'Delete product failed' }); }
});

// --- USER MANAGEMENT ROUTES ---

app.get('/api/admin/users', isAdmin, async (req, res) => {
    try {
        const [users] = await db.query(`SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC`);
        res.json(users);
    } catch (err) { res.status(500).json({ message: 'Fetch users failed' }); }
});

app.put('/api/admin/users/:id/role', isAdmin, async (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    try {
        if (req.user.id == id && role !== 'admin') return res.status(400).json({ message: 'Cannot demote yourself' });
        await db.query(`UPDATE users SET role = ? WHERE id = ?`, [role, id]);
        res.json({ message: 'User role updated successfully' });
    } catch (err) { res.status(500).json({ message: 'Update role failed' }); }
});

// Orders
app.get('/api/admin/orders', isAdmin, async (req, res) => {
    try {
        const [orders] = await db.query(`SELECT * FROM orders ORDER BY created_at DESC`);
        res.json(orders);
    } catch (err) { res.status(500).json({ message: 'Fetch orders failed' }); }
});

app.listen(PORT, () => {
    console.log(`Upload-Ready Server running on http://localhost:${PORT}`);
});

// Final error handler to catch EVERYTHING
app.use((err, req, res, next) => {
    console.error("GLOBAL ERROR CATCHER:", err);
    res.status(500).json({ 
        message: 'Internal Server Error', 
        error: err.message, 
        stack: err.stack 
    });
});
