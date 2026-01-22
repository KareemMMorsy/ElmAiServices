/**
 * Step 2: Process data by calling remote server API
 * Authenticates user with remote server
 */

const { post } = require('../../utils/httpClient');
const { REMOTE_API_ENDPOINTS } = require('../../config/constants');
const { setSessionToken } = require('../../utils/sessionManager');

/**
 * Processes login data by calling remote server API
 * @param {Object} validatedData - Validated input data from previous step
 * @returns {Object} - Remote API response data
 * @throws {Error} - If remote API call fails or authentication fails
 */
const processData = async (validatedData) => {
  const { username, password } = validatedData;

  try {
    // Format request body according to remote API specification
    const requestBody = {
      LoginUserInfo: {
        loginUserName: username,
        companyName: 'NTG',
      },
      Password: password,
    };

    // Call remote server API for authentication
    // Include static Sessiontoken header with value 'NTG' as required by remote API
    const remoteResponse = await post(REMOTE_API_ENDPOINTS.LOGIN, requestBody, {
      headers: {
        Sessiontoken: 'NTG',
      },
    });

    // Check if remote API returned success
    if (!remoteResponse) {
      const error = new Error('Remote server returned empty response');
      error.status = 502;
      throw error;
    }

    // Extract UserSessionToken from response (check multiple possible field names)
    // Try different case variations and nested structures
    let sessionToken = 
      remoteResponse.UserSessionToken || 
      remoteResponse.userSessionToken || 
      remoteResponse.user_session_token ||
      remoteResponse.data?.UserSessionToken ||
      remoteResponse.data?.userSessionToken ||
      remoteResponse.result?.UserSessionToken ||
      remoteResponse.result?.userSessionToken ||
      remoteResponse.Sessiontoken || 
      remoteResponse.SessionToken || 
      remoteResponse.sessionToken;

    // If still not found, log the response structure for debugging
    if (!sessionToken) {
      console.error('Remote API response structure:', JSON.stringify(remoteResponse, null, 2));
      const error = new Error('Invalid response: UserSessionToken not found in remote server response');
      error.status = 502;
      error.name = 'InvalidResponseError';
      error.data = { responseStructure: remoteResponse };
      throw error;
    }

    // Save session token for use in other APIs
    setSessionToken(sessionToken);

    // Return processed data from remote API
    return remoteResponse;
  } catch (error) {
    // Handle authentication errors from remote server
    if (error.status === 401 || error.status === 403) {
      const authError = new Error(
        error.message || 'Invalid username or password'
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
  processData,
};
