/**
 * Server entry point
 * Initializes and starts the Express server
 */

const app = require('./app');
const { SERVER_CONFIG } = require('./config/constants');

// Start server
const PORT = SERVER_CONFIG.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Login endpoint: POST http://localhost:${PORT}/api/auth/login`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});
