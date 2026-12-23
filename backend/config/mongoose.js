const mongoose = require('mongoose');

async function connectMongoDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set in backend/.env.');
  }

  try {
    await mongoose.connect(uri, { dbName: 'pawfinder' });
    console.log('Connected to MongoDB (database: pawfinder)');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
}

module.exports = connectMongoDB;
