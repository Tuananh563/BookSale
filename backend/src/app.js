const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const connectDB = require('./config/connectDB');
const router = require('./router/index.router');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// CORS
app.use(
    cors({
        origin: ['http://localhost:5173', 'https://book-sale-tau.vercel.app'],
        credentials: true,
    }),
);

app.use(cookieParser());

// Chờ MongoDB kết nối trước khi xử lý API
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('MongoDB connection error:', error);
        next(error);
    }
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
    return res.json({
        message: 'ok',
        metadata: { message: 'Ok' },
    });
});

router(app);

// Xử lý lỗi
app.use((err, req, res, next) => {
    console.error('Server error:', err);

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: err.message || 'Loi server',
    });
});

module.exports = app;
