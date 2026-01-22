/**
 * Integration controller
 * Handles HTTP request/response for integration endpoints
 */

const { sendSuccess, sendError } = require('../utils/responseHelper');
const { HTTP_STATUS } = require('../config/constants');
const { saveRestOperation } = require('../services/integrationService');

/**
 * Save rest operation controller
 * Handles POST /api/integration/save-rest-operation
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const saveRestOperationController = async (req, res, next) => {
  try {
    // Extract request data from body
    const inputData = req.body;

    // Call service method
    const result = await saveRestOperation(inputData);

    // Return success response
    return sendSuccess(
      res,
      HTTP_STATUS.OK,
      'Rest operation saved successfully',
      result
    );
  } catch (error) {
    // Pass error to error handling middleware
    next(error);
  }
};

module.exports = {
  saveRestOperationController,
};
