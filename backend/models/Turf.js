const mongoose = require('mongoose');

const TurfSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a turf name'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Please add a location'],
    trim: true,
  },
  sport: {
    type: String,
    required: [true, 'Please specify the sport category'],
    trim: true,
  },
  priceMorning: {
    type: Number,
    required: [true, 'Please add a morning hourly price'],
  },
  priceEvening: {
    type: Number,
    required: [true, 'Please add an evening hourly price'],
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  images: {
    type: [String],
    default: [],
  },
  availableSlots: {
    type: [String],
    default: [],
  },
  rating: {
    type: Number,
    default: 4.5,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Turf', TurfSchema);
