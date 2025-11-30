require('dotenv').config();
const app = require('./src/app');
const http = require('http');

const port = Number(process.env.PORT || 4000);
const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Backend server listening on port ${port} (env=${process.env.NODE_ENV || 'development'})`);
});

// Graceful shutdown
const shutdown = (signal) => {
  console.info(`Received ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('Closed out remaining connections.');
    process.exit(0);
  });

  // Force exit after 10s
  setTimeout(() => {
    console.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
