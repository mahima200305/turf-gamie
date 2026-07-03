const express = require('express');
const router = express.Router();
const { register, login, quickLogin, getMe, updateProfile, getUsers } = require('../controllers/authController');
const { protect, admin } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/quick-login', quickLogin);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.get('/users', protect, admin, getUsers);

module.exports = router;
