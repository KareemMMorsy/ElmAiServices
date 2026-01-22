/**
 * Step 2: Call remote API
 * Makes the actual HTTP request to remote server
 */

const { post } = require('../../utils/httpClient');
const { REMOTE_API_ENDPOINTS } = require('../../config/constants');
const { getSessionToken } = require('../../utils/sessionManager');

/**
 * Calls the remote saveRestOperation API
 * @param {Object} requestData - Formatted request data from previous step
 * @returns {Object} - Remote API response data
 * @throws {Error} - If remote API call fails
 */
const callRemoteAPI = async (requestData) => {
  try {
    // Get session token for authentication
    const sessionToken = getSessionToken();
    
    if (!sessionToken) {
      const error = new Error('Session token not found. Please login first.');
      error.status = 401;
      error.name = 'AuthenticationError';
      throw error;
    }

    // Prepare headers with session token
    const headers = {
      Sessiontoken: sessionToken,
    };

    // Call remote server API
    const remoteResponse = await post(
      REMOTE_API_ENDPOINTS.SAVE_REST_OPERATION,
      requestData,
      { headers }
    );

    // Check if remote API returned success
    if (!remoteResponse) {
      const error = new Error('Remote server returned empty response');
      error.status = 502;
      throw error;
    }

    return remoteResponse;
  } catch (error) {
    // Handle authentication errors
    if (error.status === 401 || error.status === 403) {
      const authError = new Error(
        error.message || 'Authentication failed. Please login again.'
      );
      authError.status = 401;
      authError.name = 'AuthenticationError';
      throw authError;
    }

    // Re-throw other errors (network errors, timeouts, etc.)
    throw error;
  }
};

module.exports = {
  callRemoteAPI,
};
