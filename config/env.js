const dotenv = require('dotenv');

dotenv.config();

const env = {
  PORT: process.env.PORT || 4200,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/converzaa',
  JWT_SECRET: process.env.JWT_SECRET || 'converzaa-dev-secret',
};

module.exports = env;
