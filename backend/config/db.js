const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI;

const mongoStatus = {
  isConnected: false
};

async function connectDB() {
  try {
    if (!MONGO_URI) throw new Error('MONGO_URI is not configured');
    await mongoose.connect(MONGO_URI);
    mongoStatus.isConnected = true;
    console.log('MongoDB connected');
  } catch (err) {
    mongoStatus.isConnected = false;
    console.error('MongoDB connection failed:', err.message);
  }
}

module.exports = { connectDB, mongoStatus };


