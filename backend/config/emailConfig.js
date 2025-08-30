const nodemailer = require('nodemailer');

// Email configuration - using Gmail as example
const emailConfig = {
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
};

const transporter = nodemailer.createTransport(emailConfig); // FIXED: createTransport instead of createTransporter

// Verify connection (optional)
if (process.env.EMAIL_VERIFY !== 'false') {
  transporter.verify((error, success) => {
    if (error) {
      console.log('Email connection error:', error);
    } else {
      console.log('Email server is ready to send messages');
    }
  });
}

module.exports = transporter;