/**
 * Step 1: Pass through input data
 * No validation - sends data as-is to remote API
 */

/**
 * Passes through login input data without validation
 * @param {Object} inputData - Input data containing username and password
 * @returns {Object} - Input data as-is
 */
const validateInput = async (inputData) => {
  // Return input data as-is without any validation
  // Remote API will handle validation
  return inputData;
};

module.exports = {
  validateInput,
};
