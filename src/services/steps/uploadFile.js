/**
 * Step 2: Upload file to remote API
 * Creates FormData and uploads file to remote server
 */

const { postMultipart } = require('../../utils/httpClient');
const { REMOTE_API_ENDPOINTS } = require('../../config/constants');
const { getSessionToken } = require('../../utils/sessionManager');

/**
 * Uploads file to remote API
 * @param {Object} fileData - File data from previous step
 * @returns {Object} - Remote API response data
 * @throws {Error} - If upload fails
 */
const uploadFile = async (fileData) => {
  try {
    // Get session token for authentication
    const sessionToken = getSessionToken();
    
    if (!sessionToken) {
      const error = new Error('Session token not found. Please login first.');
      error.status = 401;
      error.name = 'AuthenticationError';
      throw error;
    }

    // Create FormData for multipart/form-data
    const formData = new FormData();
    
    // Append file to FormData
    // Create a Blob from the buffer
    const fileBlob = new Blob([fileData.buffer], {
      type: 'application/octet-stream',
    });
    
    // Append file with field name 'file' and filename
    // FormData.append accepts: (name, value, filename)
    formData.append('file', fileBlob, fileData.filename);

    // Prepare headers with session token
    // Note: Don't set Content-Type - FormData will set it automatically with boundary
    const headers = {
      Sessiontoken: sessionToken,
    };

    // Call remote server API
    const remoteResponse = await postMultipart(
      REMOTE_API_ENDPOINTS.UPLOAD_FILE,
      formData,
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
  uploadFile,
};
