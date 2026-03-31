const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const BookingSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    vehicleBrand: {
        type: String,
        required: true
    },
    serviceType: {
        type: String,
        required: true
    },
    problem: {
        type: String,
        required: true
    },
    pickupPreference: {
        type: String,
        required: true,
        default: 'drop-off'
    },
    status: {
        type: String,
        default: 'PENDING'
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = Booking = mongoose.model('booking', BookingSchema);
