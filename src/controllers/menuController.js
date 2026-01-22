/**
 * Menu controller
 * Handles HTTP request/response for menu endpoints
 */

const { sendSuccess, sendError } = require('../utils/responseHelper');
const { HTTP_STATUS } = require('../config/constants');
const { createMenu } = require('../services/menuService');

/**
 * Create menu controller
 * Handles POST /api/integration/create-menu
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const createMenuController = async (req, res, next) => {
  try {
    // Call service method
    const result = await createMenu();

    // Return success response
    return sendSuccess(
      res,
      HTTP_STATUS.OK,
      'Menu file uploaded successfully',
      result
    );
  } catch (error) {
    // Pass error to error handling middleware
    next(error);
  }
};

module.exports = {
  createMenuController,
};
