const express = require('express');
const {
  getPredictions,
  getPredictionHistory
} = require('../controllers/predictionController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getPredictions);
router.get('/history', getPredictionHistory);

module.exports = router;