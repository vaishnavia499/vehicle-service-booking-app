const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Booking = require('../models/Booking');

// @route   POST api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', auth, async (req, res) => {
    try {
        const { userName, vehicleBrand, serviceType, problem, pickupPreference } = req.body;

        // Basic validation
        if (!userName || !vehicleBrand || !serviceType || !problem) {
            return res.status(400).json({ msg: 'Please provide all required fields: userName, vehicleBrand, serviceType, and problem.' });
        }

        const newBooking = new Booking({
            user: req.user.userId, // from auth middleware
            userName,
            vehicleBrand,
            serviceType,
            problem,
            pickupPreference: pickupPreference || 'drop-off'
        });

        const booking = await newBooking.save();
        res.json(booking);
    } catch (err) {
        console.error("Booking Error:", err.message);
        res.status(500).json({ msg: 'Server Error during booking creation', error: err.message });
    }
});

// @route   GET api/bookings
// @desc    Get all bookings for logged in user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.userId }).sort({ date: -1 });
        res.json(bookings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
