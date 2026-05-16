const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

const SECRET_KEY = "your_secret_key_here";

// Mock Database
let users = []; 

// --- AUTHENTICATION ---

// Registration
app.post('/api/register', async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now(), email, password: hashedPassword, balance: 0, portfolio: [] };
    users.push(newUser);
    res.status(201).json({ message: "User created" });
});

// Login
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, balance: user.balance });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

// --- WALLET & TRADING ---

// Add Funds (Simplified)
app.post('/api/add-funds', (req, res) => {
    const { email, amount } = req.body; // In production, get ID from JWT
    const user = users.find(u => u.email === email);
    if (user) {
        user.balance += parseFloat(amount);
        return res.json({ newBalance: user.balance });
    }
    res.status(404).send("User not found");
});

// Trade Logic (BTC Example)
app.post('/api/trade', (req, res) => {
    const { email, type, amount, price } = req.body; 
    const user = users.find(u => u.email === email);
    
    if (type === 'BUY') {
        const cost = amount * price;
        if (user.balance >= cost) {
            user.balance -= cost;
            user.portfolio.push({ coin: 'BTC', amount });
            return res.json({ message: "Trade successful", balance: user.balance });
        }
        return res.status(400).json({ message: "Insufficient funds" });
    }
});


// --- UPDATED REGISTRATION ROUTE ---
app.post('/api/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user already exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash password and save user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = { 
            id: Date.now(), 
            email, 
            password: hashedPassword, 
            balance: 0, 
            portfolio: [] 
        };
        
        users.push(newUser);
        console.log(`New user registered: ${email}`);
        res.status(201).json({ message: "Registration successful! Please login." });
    } catch (error) {
        res.status(500).json({ message: "Server error during registration" });
    }
});

server.listen(5000, () => console.log('Server running on port 5000'));