const Turf = require('../models/Turf');

// @desc    Get all turfs with optional search/filter
// @route   GET /api/turfs
// @access  Public
exports.getTurfs = async (req, res) => {
  try {
    const { search, location, sport, minPrice, maxPrice } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { sport: { $regex: search, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (sport) {
      query.sport = { $regex: sport, $options: 'i' };
    }

    if (minPrice) {
      query.priceMorning = { $gte: Number(minPrice) };
    }

    if (maxPrice) {
      query.priceEvening = { $lte: Number(maxPrice) };
    }

    const turfs = await Turf.find(query);
    return res.json({ success: true, count: turfs.length, data: turfs });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single turf
// @route   GET /api/turfs/:id
// @access  Public
exports.getTurfById = async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ success: false, message: 'Turf not found' });
    }
    return res.json({ success: true, data: turf });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a turf
// @route   POST /api/turfs
// @access  Private/Admin
exports.createTurf = async (req, res) => {
  try {
    const { name, location, sport, priceMorning, priceEvening, description, images, availableSlots, rating } = req.body;

    if (priceMorning === undefined || priceEvening === undefined) {
      return res.status(400).json({ success: false, message: 'Morning and evening prices are required' });
    }

    if (Number(priceMorning) >= Number(priceEvening)) {
      return res.status(400).json({ success: false, message: 'Morning slot rate must be less than the evening slot rate' });
    }

    const turf = await Turf.create({
      name,
      location,
      sport: sport || 'Football',
      priceMorning: Number(priceMorning),
      priceEvening: Number(priceEvening),
      description,
      images: images || [],
      availableSlots: availableSlots || [],
      rating: rating ? Number(rating) : 4.5,
    });

    return res.status(201).json({ success: true, data: turf });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a turf
// @route   PUT /api/turfs/:id
// @access  Private/Admin
exports.updateTurf = async (req, res) => {
  try {
    const { name, location, sport, priceMorning, priceEvening, description, images, availableSlots, rating } = req.body;

    let turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ success: false, message: 'Turf not found' });
    }

    const fallbackPriceMorning = turf.priceMorning ?? turf.price ?? 0;
    const fallbackPriceEvening = turf.priceEvening ?? turf.price ?? 0;
    const newPriceMorning = priceMorning !== undefined && priceMorning !== '' ? Number(priceMorning) : fallbackPriceMorning;
    const newPriceEvening = priceEvening !== undefined && priceEvening !== '' ? Number(priceEvening) : fallbackPriceEvening;

    if (newPriceMorning >= newPriceEvening) {
      return res.status(400).json({ success: false, message: 'Morning slot rate must be less than the evening slot rate' });
    }

    turf = await Turf.findByIdAndUpdate(
      req.params.id,
      {
        name,
        location,
        sport: sport || turf.sport,
        priceMorning: newPriceMorning,
        priceEvening: newPriceEvening,
        description,
        images,
        availableSlots,
        rating: rating ? Number(rating) : turf.rating,
      },
      { new: true, runValidators: true }
    );

    return res.json({ success: true, data: turf });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a turf
// @route   DELETE /api/turfs/:id
// @access  Private/Admin
exports.deleteTurf = async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) {
      return res.status(404).json({ success: false, message: 'Turf not found' });
    }

    await Turf.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Turf deleted successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
