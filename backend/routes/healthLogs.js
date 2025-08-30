const express = require('express');
const {
  getHealthLogs,
  getHealthLogById,
  createHealthLog,
  updateHealthLog,
  deleteHealthLog
} = require('../controllers/healthLogController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getHealthLogs);
router.get('/:id', getHealthLogById);
router.post('/', createHealthLog);
router.put('/:id', updateHealthLog);
router.delete('/:id', deleteHealthLog);

module.exports = router;