const dotenv = require('dotenv');

dotenv.config();

const app = require('./app');
const { connectDB } = require('../config/database');
const env = require('../config/env');

const startServer = async () => {
  try {
    await connectDB();

    const PORT = Number(env.PORT) || 4200;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();
