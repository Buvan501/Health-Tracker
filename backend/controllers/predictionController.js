const db = require('../models');

// Rule-based prediction logic
const generatePredictions = (healthLogs, user) => {
  const predictions = [];
  
  // Calculate averages
  const sleepSum = healthLogs.reduce((sum, log) => sum + (log.sleep_hours || 0), 0);
  const caloriesSum = healthLogs.reduce((sum, log) => sum + (log.calories_intake || 0), 0);
  const waterSum = healthLogs.reduce((sum, log) => sum + (log.water_intake || 0), 0);
  const stepsSum = healthLogs.reduce((sum, log) => sum + (log.steps || 0), 0);
  
  const sleepAvg = sleepSum / healthLogs.length;
  const caloriesAvg = caloriesSum / healthLogs.length;
  const waterAvg = waterSum / healthLogs.length;
  const stepsAvg = stepsSum / healthLogs.length;
  
  // Sleep prediction
  if (sleepAvg < 6) {
    predictions.push({
      prediction_text: `Your average sleep is ${sleepAvg.toFixed(1)} hours, which is below the recommended 7-9 hours. You're at high risk of fatigue and decreased cognitive function.`,
      risk_level: 'high'
    });
  } else if (sleepAvg < 7) {
    predictions.push({
      prediction_text: `Your average sleep is ${sleepAvg.toFixed(1)} hours, slightly below the recommended amount. Consider improving your sleep routine.`,
      risk_level: 'medium'
    });
  } else {
    predictions.push({
      prediction_text: `Your average sleep is ${sleepAvg.toFixed(1)} hours, within the healthy range. Keep up the good rest!`,
      risk_level: 'low'
    });
  }
  
  // Calories prediction
  // Estimated daily calorie needs based on Mifflin-St Jeor Equation
  const bmr = user.gender === 'male' 
    ? 10 * user.weight + 6.25 * user.height - 5 * user.age + 5
    : 10 * user.weight + 6.25 * user.height - 5 * user.age - 161;
  
  const dailyCalorieNeed = bmr * 1.375; // Assuming moderately active lifestyle
  
  if (caloriesAvg > dailyCalorieNeed * 1.1) {
    predictions.push({
      prediction_text: `Your average calorie intake (${caloriesAvg.toFixed(0)}) is above your estimated daily need (${dailyCalorieNeed.toFixed(0)}). This may lead to weight gain over time.`,
      risk_level: 'medium'
    });
  } else if (caloriesAvg < dailyCalorieNeed * 0.9) {
    predictions.push({
      prediction_text: `Your average calorie intake (${caloriesAvg.toFixed(0)}) is below your estimated daily need (${dailyCalorieNeed.toFixed(0)}). This may lead to weight loss over time.`,
      risk_level: 'medium'
    });
  } else {
    predictions.push({
      prediction_text: `Your average calorie intake (${caloriesAvg.toFixed(0)}) aligns well with your estimated daily need (${dailyCalorieNeed.toFixed(0)}). Good job maintaining balance!`,
      risk_level: 'low'
    });
  }
  
  // Water prediction
  if (waterAvg < 2000) {
    predictions.push({
      prediction_text: `Your average water intake (${waterAvg}ml) is below the recommended 2000ml. Dehydration can affect your energy levels and cognitive function.`,
      risk_level: 'medium'
    });
  } else {
    predictions.push({
      prediction_text: `Your average water intake (${waterAvg}ml) meets the recommended amount. Proper hydration supports all bodily functions!`,
      risk_level: 'low'
    });
  }
  
  // Steps prediction
  if (stepsAvg < 5000) {
    predictions.push({
      prediction_text: `Your average step count (${stepsAvg}) is below the recommended 5000 steps per day. Consider adding more movement to your daily routine.`,
      risk_level: 'medium'
    });
  } else if (stepsAvg < 10000) {
    predictions.push({
      prediction_text: `Your average step count (${stepsAvg}) is good but could be improved to reach the recommended 10000 steps for optimal health.`,
      risk_level: 'low'
    });
  } else {
    predictions.push({
      prediction_text: `Your average step count (${stepsAvg}) exceeds the recommended amount! You're maintaining an active lifestyle.`,
      risk_level: 'low'
    });
  }
  
  // Mood analysis (simple)
  const moodCounts = {};
  healthLogs.forEach(log => {
    if (log.mood) {
      moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
    }
  });
  
  const mostFrequentMood = Object.keys(moodCounts).reduce((a, b) => 
    moodCounts[a] > moodCounts[b] ? a : b, null);
  
  if (mostFrequentMood === 'sad' || mostFrequentMood === 'stressed') {
    predictions.push({
      prediction_text: `Your most frequent mood is ${mostFrequentMood}. Consider incorporating stress-reduction techniques like meditation or talking to a professional.`,
      risk_level: 'medium'
    });
  }
  
  return predictions;
};

// Get predictions for a user
const getPredictions = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get user data
    const user = await db.User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Get health logs from the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const healthLogs = await db.HealthLog.findAll({
      where: { 
        user_id: userId,
        date: { [db.Sequelize.Op.gte]: sevenDaysAgo }
      },
      order: [['date', 'DESC']]
    });
    
    if (healthLogs.length === 0) {
      return res.json([{
        prediction_text: "Not enough data to generate predictions. Please add health logs for at least a few days.",
        risk_level: "low"
      }]);
    }
    
    // Generate predictions
    const predictions = generatePredictions(healthLogs, user);
    
    // Save predictions to database
    const today = new Date().toISOString().split('T')[0];
    
    // Delete existing predictions for today
    await db.Prediction.destroy({
      where: {
        user_id: userId,
        date: today
      }
    });
    
    // Save new predictions
    for (const prediction of predictions) {
      await db.Prediction.create({
        user_id: userId,
        date: today,
        prediction_text: prediction.prediction_text,
        risk_level: prediction.risk_level
      });
    }
    
    res.json(predictions);
  } catch (error) {
    console.error('Get predictions error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get prediction history
const getPredictionHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const predictions = await db.Prediction.findAll({
      where: { user_id: userId },
      order: [['date', 'DESC']]
    });

    res.json(predictions);
  } catch (error) {
    console.error('Get prediction history error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getPredictions,
  getPredictionHistory
};