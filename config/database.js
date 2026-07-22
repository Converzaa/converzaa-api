const mongoose = require('mongoose');
const env = require('./env');

const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log('Connected to MongoDB via Mongoose');
  } catch (error) {
    console.error('Mongoose connection error:', error);
    throw error;
  }
};

const getDb = () => mongoose.connection;

module.exports = {
  connectDB,
  getDb,
};
