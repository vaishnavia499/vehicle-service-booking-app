const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database connection check middleware
app.use((req, res, next) => {
    if (req.path.startsWith('/api') && mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            msg: 'Database connection is not established. Please check if MongoDB is running.'
        });
    }
    next();
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/cart', require('./routes/cart'));

// Root route
app.get('/', (req, res) => {
    res.send('Vehicle Booking API is running...');
});

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/vehicle-booking';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch(err => {
        console.error('MongoDB connection error. Please ensure MongoDB is running or update MONGO_URI in .env:', err.message);
    });

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
