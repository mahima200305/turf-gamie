const express = require('express');
const router = express.Router();
const {
  getTurfs,
  getTurfById,
  createTurf,
  updateTurf,
  deleteTurf,
} = require('../controllers/turfController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
  .get(getTurfs)
  .post(protect, admin, createTurf);

router.route('/:id')
  .get(getTurfById)
  .put(protect, admin, updateTurf)
  .delete(protect, admin, deleteTurf);

module.exports = router;
