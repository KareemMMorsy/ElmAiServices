/**
 * Centralized error handling middleware
 * Catches all errors and returns consistent error responses
 */

const { sendError } = require('../utils/responseHelper');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Error handling middleware
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const errorHandler = (err, req, res, next) => {
  // Log error for debugging
  console.error('Error:', err);

  // If response already sent, delegate to default Express error handler
  if (res.headersSent) {
    return next(err);
  }

  // Handle errors with status codes
  if (err.status) {
    return sendError(
      res,
      err.status,
      err.message || 'An error occurred',
      err.data || null
    );
  }

  // Handle validation errors
  if (err.name === 'ValidationError') {
    return sendError(
      res,
      HTTP_STATUS.BAD_REQUEST,
      err.message || 'Validation error',
      err.data || null
    );
  }

  // Handle remote API errors
  if (err.message && err.message.includes('remote')) {
    return sendError(
      res,
      err.status || HTTP_STATUS.BAD_GATEWAY,
      err.message || 'Remote server error',
      err.data || null
    );
  }

  // Handle default/unknown errors
  return sendError(
    res,
    HTTP_STATUS.INTERNAL_SERVER_ERROR,
    err.message || 'Internal server error',
    null
  );
};

/**
 * 404 Not Found handler
 */
const notFoundHandler = (req, res, next) => {
  return sendError(
    res,
    HTTP_STATUS.NOT_FOUND,
    `Route ${req.originalUrl} not found`,
    null
  );
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
