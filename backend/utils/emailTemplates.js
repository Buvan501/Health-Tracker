const getWelcomeEmailTemplate = (userName) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Health Tracker!</h1>
        </div>
        <div class="content">
          <h2>Hello ${userName},</h2>
          <p>Thank you for joining Health Tracker! We're excited to help you monitor your health and achieve your wellness goals.</p>
          <p>With our app, you can:</p>
          <ul>
            <li>Track your sleep, nutrition, and activity</li>
            <li>Get personalized health predictions</li>
            <li>Monitor your progress with beautiful charts</li>
            <li>Receive insights to improve your wellbeing</li>
          </ul>
          <p>Start your health journey today by adding your first health log!</p>
        </div>
        <div class="footer">
          <p>Best regards,<br>The Health Tracker Team</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const getPasswordResetTemplate = (userName, resetLink) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #DC2626; color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; }
        .button { background: #DC2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; }
        .footer { text-align: center; padding: 20px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Password Reset Request</h1>
        </div>
        <div class="content">
          <h2>Hello ${userName},</h2>
          <p>We received a request to reset your password for your Health Tracker account.</p>
          <p>Click the button below to reset your password:</p>
          <p style="text-align: center;">
            <a href="${resetLink}" class="button">Reset Password</a>
          </p>
          <p>This link will expire in 1 hour for security reasons.</p>
          <p>If you didn't request a password reset, please ignore this email.</p>
        </div>
        <div class="footer">
          <p>Best regards,<br>The Health Tracker Team</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const getDailyReportTemplate = (userName, reportData) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #059669; color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; }
        .stats { background: white; padding: 15px; border-radius: 5px; margin: 10px 0; }
        .footer { text-align: center; padding: 20px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Your Daily Health Report</h1>
        </div>
        <div class="content">
          <h2>Hello ${userName},</h2>
          <p>Here's your health summary for ${new Date().toLocaleDateString()}:</p>
          
          <div class="stats">
            <h3>📊 Today's Stats:</h3>
            <p>🛌 Sleep: ${reportData.sleep_hours || 'Not logged'} hours</p>
            <p>🍎 Calories: ${reportData.calories_intake || 'Not logged'} cal</p>
            <p>💧 Water: ${reportData.water_intake || 'Not logged'} ml</p>
            <p>🚶 Steps: ${reportData.steps || 'Not logged'} steps</p>
            <p>😊 Mood: ${reportData.mood || 'Not logged'}</p>
          </div>

          ${reportData.predictions ? `
          <div class="stats">
            <h3>💡 Health Insights:</h3>
            ${reportData.predictions.map(pred => `<p>${pred}</p>`).join('')}
          </div>
          ` : ''}

          <p>Keep up the good work! Consistency is key to better health.</p>
        </div>
        <div class="footer">
          <p>Best regards,<br>The Health Tracker Team</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = {
  getWelcomeEmailTemplate,
  getPasswordResetTemplate,
  getDailyReportTemplate
};