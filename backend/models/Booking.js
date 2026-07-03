const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  turfId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Turf',
    required: true,
  },
  date: {
    type: String, // Format: YYYY-MM-DD
    required: [true, 'Please add a booking date'],
  },
  timeSlot: {
    type: String, // Format: e.g. "06:00 AM - 07:00 AM"
    required: [true, 'Please add a time slot'],
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Booking', BookingSchema);
