/**
 * Authentication controller
 * Handles HTTP request/response for authentication endpoints
 */

const { sendSuccess, sendError } = require('../utils/responseHelper');
const { HTTP_STATUS } = require('../config/constants');
const { login } = require('../services/authService');

/**
 * Login controller
 * Handles POST /api/auth/login
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const loginController = async (req, res, next) => {
  try {
    // Extract request data
    const { username, password } = req.body;

    // Call service method
    const result = await login({ username, password });

    // Return success response
    return sendSuccess(
      res,
      HTTP_STATUS.OK,
      'Login successful',
      result
    );
  } catch (error) {
    // Pass error to error handling middleware
    next(error);
  }
};

module.exports = {
  loginController,
};
