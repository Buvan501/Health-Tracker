require('dotenv').config();
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const db = require('./models');

// Routes
const authRoutes = require('./routes/auth');
const healthLogRoutes = require('./routes/healthLogs');
const userRoutes = require('./routes/users');
const predictionRoutes = require('./routes/predictions');
const passwordRoutes = require('./routes/password');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(compression());
app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: false,
  })
);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'health-tracker-backend' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/health-logs', healthLogRoutes);
app.use('/api/users', userRoutes);
app.use('/api/predictions', predictionRoutes);
app.use('/api/password', passwordRoutes);

// Start server after DB init
const start = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Database connected');
    // Do not force sync in production; for dev ensure tables exist
    await db.sequelize.sync();
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();