const bcrypt = require('bcryptjs');
const db = require('../models');

// Get user profile
const getProfile = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, age, gender, height, weight } = req.body;
    const user = await db.User.findByPk(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await user.update({
      name: name || user.name,
      age: age || user.age,
      gender: gender || user.gender,
      height: height || user.height,
      weight: weight || user.weight
    });
    
    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        height: user.height,
        weight: user.weight
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Check streak (gamification)
const checkStreak = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get all health log dates
    const healthLogs = await db.HealthLog.findAll({
      where: { user_id: userId },
      attributes: ['date'],
      order: [['date', 'DESC']]
    });
    
    if (healthLogs.length === 0) {
      return res.json({ streak: 0, hasStreak: false });
    }
    
    // Calculate consecutive days with logs
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < healthLogs.length; i++) {
      const logDate = new Date(healthLogs[i].date);
      logDate.setHours(0, 0, 0, 0);
      
      const diffTime = Math.abs(currentDate - logDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
      
      currentDate.setDate(currentDate.getDate() - 1);
    }
    
    const hasStreak = streak >= 7;
    
    res.json({ streak, hasStreak });
  } catch (error) {
    console.error('Check streak error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  checkStreak
};