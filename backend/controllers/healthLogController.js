const db = require('../models');

// Get all health logs for a user
const getHealthLogs = async (req, res) => {
  try {
    const userId = req.user.id;
    const healthLogs = await db.HealthLog.findAll({
      where: { user_id: userId },
      order: [['date', 'DESC']]
    });

    res.json(healthLogs);
  } catch (error) {
    console.error('Get health logs error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get a specific health log by ID
const getHealthLogById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const healthLog = await db.HealthLog.findOne({
      where: { id, user_id: userId }
    });

    if (!healthLog) {
      return res.status(404).json({ message: 'Health log not found' });
    }

    res.json(healthLog);
  } catch (error) {
    console.error('Get health log by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Create a new health log
const createHealthLog = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date, sleep_hours, calories_intake, water_intake, steps, mood } = req.body;

    // Check if log already exists for this date
    const existingLog = await db.HealthLog.findOne({
      where: { user_id: userId, date }
    });

    if (existingLog) {
      return res.status(400).json({ message: 'Health log already exists for this date' });
    }

    const healthLog = await db.HealthLog.create({
      user_id: userId,
      date,
      sleep_hours,
      calories_intake,
      water_intake,
      steps,
      mood
    });

    res.status(201).json(healthLog);
  } catch (error) {
    console.error('Create health log error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update a health log
const updateHealthLog = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { date, sleep_hours, calories_intake, water_intake, steps, mood } = req.body;

    const healthLog = await db.HealthLog.findOne({
      where: { id, user_id: userId }
    });

    if (!healthLog) {
      return res.status(404).json({ message: 'Health log not found' });
    }

    await healthLog.update({
      date,
      sleep_hours,
      calories_intake,
      water_intake,
      steps,
      mood
    });

    res.json(healthLog);
  } catch (error) {
    console.error('Update health log error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete a health log
const deleteHealthLog = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const healthLog = await db.HealthLog.findOne({
      where: { id, user_id: userId }
    });

    if (!healthLog) {
      return res.status(404).json({ message: 'Health log not found' });
    }

    await healthLog.destroy();
    res.json({ message: 'Health log deleted successfully' });
  } catch (error) {
    console.error('Delete health log error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getHealthLogs,
  getHealthLogById,
  createHealthLog,
  updateHealthLog,
  deleteHealthLog
};