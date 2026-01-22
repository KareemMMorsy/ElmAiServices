/**
 * Step 6: Format upload response
 * Formats the final result for the controller
 */

/**
 * Formats the response from remote API
 * @param {Object} importResponse - Response data from importApp API
 * @returns {Object} - Formatted result data
 */
const formatUploadResponse = async (importResponse) => {
  // Return the remote API response as-is
  // You can customize this to format the response as needed
  return importResponse;
};

module.exports = {
  formatUploadResponse,
};
