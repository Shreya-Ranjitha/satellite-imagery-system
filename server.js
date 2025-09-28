const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());
app.use(express.static('public'));

// View Engine Setup (ADD THIS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Database connection
const connectDB = require('./config/database');
connectDB();

// Authentication Routes
app.use('/api/auth', require('./routes/auth'));

// API Routes (for JSON responses)
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/satellites', require('./routes/satellites'));
app.use('/api/images', require('./routes/images'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/requests', require('./routes/requests'));

// Web Routes (for HTML pages) - ADD THESE
app.use('/tasks', require('./routes/web/tasks'));
app.use('/images', require('./routes/web/images'));
app.use('/satellites', require('./routes/web/satellites'));
app.use('/requests', require('./routes/web/requests'));
app.use('/reports', require('./routes/web/reports'));

// Static HTML Pages (your existing routes)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
});

// Error handling middleware (ADD THIS)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { 
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// 404 handler (ADD THIS)
app.use('*', (req, res) => {
    res.status(404).render('error', {
        message: 'Page not found',
        error: {}
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Dashboard: http://localhost:${PORT}/dashboard`);
    console.log(`Tasks: http://localhost:${PORT}/tasks`);
});
