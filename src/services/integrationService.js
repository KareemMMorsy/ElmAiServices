/**
 * Integration service
 * Orchestrates step execution for saveRestOperation API
 */

const { prepareRequestData } = require('./steps/prepareRequestData');
const { callRemoteAPI } = require('./steps/callRemoteAPI');
const { formatResponse } = require('./steps/formatResponse');

/**
 * Save rest operation service method
 * Executes all steps in sequence:
 * 1. Prepare request data
 * 2. Call remote API
 * 3. Format response
 * 
 * @param {Object} inputData - Input data from controller
 * @returns {Promise<Object>} - Final result data
 * @throws {Error} - If any step fails
 */
const saveRestOperation = async (inputData) => {
  try {
    // Step 1: Prepare request data
    const requestData = await prepareRequestData(inputData);

    // Step 2: Call remote API
    const remoteResponse = await callRemoteAPI(requestData);

    // Step 3: Format response
    const result = await formatResponse(remoteResponse);

    return result;
  } catch (error) {
    // Re-throw error to be handled by error middleware
    // Each step already throws errors with appropriate status codes
    throw error;
  }
};

module.exports = {
  saveRestOperation,
};
