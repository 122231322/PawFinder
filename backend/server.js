const path = require('path');
require('dotenv').config({
  path: path.join(__dirname, '.env'),
});

const express = require('express');
const cors = require('cors');

const connectMongoDB = require('./config/mongoose');
const reportsRouter = require('./routes/reports');
const petsRouter = require('./routes/pets');
const authRouter = require('./routes/auth');
const aiRouter = require('./routes/ai');
const favoritesRouter = require('./routes/favorites');
const newsRouter = require('./routes/news');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Check environment variables
if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing from backend/.env');
  process.exit(1);
}

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is missing from backend/.env');
  process.exit(1);
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API routes
app.use('/api/reports', reportsRouter);
app.use('/api/pets', petsRouter);
app.use('/api/auth', authRouter);
app.use('/api/ai', aiRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/news', newsRouter);

// Start server
async function startServer() {
  try {
    await connectMongoDB();

    app.listen(PORT, () => {
      console.log(`PawFinder backend listening on http://localhost:${PORT}`);
      console.log('JWT_SECRET loaded successfully.');
      console.log('GEMINI_API_KEY loaded successfully.');
    });
  } catch (error) {
    console.error(
      'Failed to start server:',
      error.message
    );
    process.exit(1);
  }
}

startServer();