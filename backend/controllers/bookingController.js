const Booking = require('../models/Booking');
const Turf = require('../models/Turf');

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { turfId, date, timeSlot, amount, customerName, customerPhone } = req.body;
    let userId = req.user.id; // From auth middleware

    if (!turfId || !date || !timeSlot || amount === undefined || amount === null || amount === '') {
      return res.status(400).json({ success: false, message: 'All booking fields are required' });
    }

    // Double Booking Prevention
    const existingBooking = await Booking.findOne({
      turfId,
      date,
      timeSlot,
      status: 'confirmed',
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'This time slot has already been booked for the selected date. Please choose another slot.',
      });
    }

    const turf = await Turf.findById(turfId);
    if (!turf) {
      return res.status(404).json({ success: false, message: 'Turf not found' });
    }

    const isMorningSlot = (slot) => {
      if (!slot) return false;
      const startTime = slot.split('-')[0].trim().toLowerCase();
      return startTime.includes('am');
    };

    const priceMorning = turf.priceMorning ?? turf.price ?? 0;
    const priceEvening = turf.priceEvening ?? turf.price ?? 0;
    const slotRate = isMorningSlot(timeSlot) ? priceMorning : priceEvening;

    if (req.user.role !== 'admin' && Number(amount) !== Number(slotRate)) {
      return res.status(400).json({
        success: false,
        message: `Incorrect booking amount. Expected slot rate is ₹${slotRate}.`
      });
    }

    // Admin manual booking user look-up/creation
    if (req.user.role === 'admin' && customerPhone) {
      const User = require('../models/User');
      const cleanPhone = customerPhone.trim();
      let user = await User.findOne({ phone: cleanPhone });
      if (!user) {
        user = await User.create({
          name: customerName ? customerName.trim() : 'Offline Customer',
          email: `${cleanPhone}@turfgamie.com`,
          password: `offline_${cleanPhone}`,
          phone: cleanPhone,
          role: 'user',
          dob: '1990-01-01',
          gender: 'Male',
        });
      }
      userId = user._id;
    }

    const booking = await Booking.create({
      userId,
      turfId,
      date,
      timeSlot,
      amount: Number(amount),
      status: 'confirmed',
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('turfId', 'name location images')
      .populate('userId', 'name phone email');

    return res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully!',
      data: populatedBooking,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/user/:id
// @access  Private
exports.getUserBookings = async (req, res) => {
  try {
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to access these bookings' });
    }

    const bookings = await Booking.find({ userId: req.params.id })
      .populate('turfId', 'name location priceMorning priceEvening images')
      .sort({ createdAt: -1 });

    return res.json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all bookings (Admin only, OR filter query for specific slots by normal user)
// @route   GET /api/bookings
// @access  Private
exports.getAllBookings = async (req, res) => {
  try {
    const { turfId, date } = req.query;

    // If querying specific slots, allow normal users
    const isSlotQuery = turfId && date;
    if (!isSlotQuery && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied: Admin role required for full report' });
    }

    let query = {};
    if (turfId) query.turfId = turfId;
    if (date) query.date = date;
    // If user is not admin, only fetch confirmed ones
    if (req.user.role !== 'admin') {
      query.status = 'confirmed';
    }

    const bookings = await Booking.find(query)
      .populate('turfId', 'name location priceMorning priceEvening')
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });

    return res.json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
