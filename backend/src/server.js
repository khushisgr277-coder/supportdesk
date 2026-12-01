import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import connectDatabase from './config/database.js';

const port = Number(process.env.PORT || 5000);

try {
  await connectDatabase();
  const server = app.listen(port, () => {
    console.log(`SupportDesk API listening on http://localhost:${port}`);
  });

  server.on('error', error => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Stop the other server or set a different PORT in backend/.env.`);
      process.exitCode = 1;
      return;
    }
    console.error('HTTP server failed:', error);
    process.exitCode = 1;
  });

  const shutdown = signal => {
    console.log(`${signal} received; closing SupportDesk API.`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
} catch (error) {
  console.error(`MongoDB connection failed: ${error.message}`);
  console.error('Set MONGODB_URI in backend/.env to a running MongoDB URI.');
  process.exit(1);
}
