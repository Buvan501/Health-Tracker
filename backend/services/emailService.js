const transporter = require('../config/emailConfig');
const {
  getWelcomeEmailTemplate,
  getPasswordResetTemplate,
  getDailyReportTemplate
} = require('../utils/emailTemplates');

const sendWelcomeEmail = async (email, userName) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Health Tracker! 🎉',
      html: getWelcomeEmailTemplate(userName)
    };

    await transporter.sendMail(mailOptions);
    console.log('Welcome email sent to:', email);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
};

const sendPasswordResetEmail = async (email, userName, resetToken) => {
  try {
    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request - Health Tracker',
      html: getPasswordResetTemplate(userName, resetLink)
    };

    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent to:', email);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw new Error('Failed to send password reset email');
  }
};

const sendDailyReportEmail = async (email, userName, reportData) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Your Daily Health Report - ${new Date().toLocaleDateString()}`,
      html: getDailyReportTemplate(userName, reportData)
    };

    await transporter.sendMail(mailOptions);
    console.log('Daily report email sent to:', email);
  } catch (error) {
    console.error('Error sending daily report email:', error);
  }
};

const sendPredictionAlert = async (email, userName, predictions) => {
  try {
    const highRiskPredictions = predictions.filter(p => p.risk_level === 'high');
    
    if (highRiskPredictions.length > 0) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: '⚠️ Important: Health Alert from Health Tracker',
        html: `
          <h2>Hello ${userName},</h2>
          <p>We've detected some health patterns that need your attention:</p>
          <ul>
            ${highRiskPredictions.map(p => `<li>${p.prediction_text}</li>`).join('')}
          </ul>
          <p>Please consider taking appropriate action.</p>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log('Prediction alert email sent to:', email);
    }
  } catch (error) {
    console.error('Error sending prediction alert email:', error);
  }
};

module.exports = {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendDailyReportEmail,
  sendPredictionAlert
};