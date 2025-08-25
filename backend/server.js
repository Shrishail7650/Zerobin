// ZeroBin Backend - Express + MongoDB
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/utils/connectDB');

// ✅ Import routes
const donationRoutes = require('./src/routes/donations');
const authRoutes = require('./src/routes/auth');

const app = express();

// CORS: allow from provided origins or all in dev
const corsOrigins = (process.env.CORS_ORIGIN || '*')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(cors({
  origin: corsOrigins.includes('*') ? '*' : corsOrigins,
  credentials: false
}));

app.use(express.json({ limit: '1mb' }));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ✅ Use routes
app.use('/api/donations', donationRoutes);
app.use('/api/auth', authRoutes);

// 👇 Log that routes are mounted
console.log("✅ Routes loaded: /api/donations, /api/auth");

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ ZeroBin API running on port ${PORT}`);
  });
}).catch((e) => {
  console.error('MongoDB connection failed:', e.message);
  process.exit(1);
});
