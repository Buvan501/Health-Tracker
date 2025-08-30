const express = require('express');
const {
  getProfile,
  updateProfile,
  checkStreak
} = require('../controllers/userController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/streak', checkStreak);

module.exports = router;