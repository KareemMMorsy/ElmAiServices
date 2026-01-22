/**
 * Authentication service
 * Orchestrates step execution in sequence
 */

const { validateInput } = require('./steps/validateInput');
const { processData } = require('./steps/processData');
const { generateResult } = require('./steps/generateResult');

/**
 * Login service method
 * Executes all steps in sequence:
 * 1. Validate input
 * 2. Process data (call remote API)
 * 3. Generate result
 * 
 * @param {Object} inputData - Login input data (username, password)
 * @returns {Promise<Object>} - Final result data
 * @throws {Error} - If any step fails
 */
const login = async (inputData) => {
  try {
    // Step 1: Validate input
    const validatedData = await validateInput(inputData);

    // Step 2: Process data (call remote API)
    const processedData = await processData(validatedData);

    // Step 3: Generate result
    const result = await generateResult(processedData);

    return result;
  } catch (error) {
    // Re-throw error to be handled by error middleware
    // Each step already throws errors with appropriate status codes
    throw error;
  }
};

module.exports = {
  login,
};
