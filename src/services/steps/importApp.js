/**
 * Step 5: Import app
 * Calls remote API to import the app
 */

const { post } = require('../../utils/httpClient');
const { REMOTE_API_ENDPOINTS } = require('../../config/constants');
const { getSessionToken } = require('../../utils/sessionManager');

/**
 * Imports app using remote API
 * @param {Object} uploadResponse - Response from uploadFile API
 * @param {Object} menuNumberData - Generated menu number data
 * @returns {Object} - Remote API response data
 * @throws {Error} - If import fails
 */
const importApp = async (uploadResponse, menuNumberData) => {
  try {
    // Get session token for authentication
    const sessionToken = getSessionToken();
    
    if (!sessionToken) {
      const error = new Error('Session token not found. Please login first.');
      error.status = 401;
      error.name = 'AuthenticationError';
      throw error;
    }

    // Extract data from uploadFile response
    // Handle different possible response structures
    const appName = 
      uploadResponse.appName || 
      uploadResponse.app_name || 
      uploadResponse.data?.appName || 
      '';
    
    const appIdentifier = 
      uploadResponse.appIdentifier || 
      uploadResponse.app_identifier || 
      uploadResponse.data?.appIdentifier || 
      '';
    
    const appUuid = 
      uploadResponse.appUuid || 
      uploadResponse.app_uuid || 
      uploadResponse.data?.appUuid || 
      '';
    
    const appPath = 
      uploadResponse.appPath || 
      uploadResponse.app_path || 
      uploadResponse.data?.appPath || 
      '';

    // Validate required fields
    if (!appName || !appIdentifier || !appUuid || !appPath) {
      const error = new Error(
        'Invalid upload response: Missing required fields (appName, appIdentifier, appUuid, appPath)'
      );
      error.status = 502;
      error.data = { uploadResponse };
      throw error;
    }

    // Build request body for importApp API
    const requestBody = {
      appName: appName,
      appIdentifier: appIdentifier,
      appUuid: appUuid,
      enableMerge: false,
      appPath: appPath,
      newerVersion: false,
      oldSchema: 'public.',
      version: '8.0.0-Dev',
      replaceAppIdentifier: true,
      newAppIdentifier: menuNumberData.newAppIdentifier,
      newAppName: menuNumberData.newAppName,
    };

    // Prepare headers with session token
    const headers = {
      Sessiontoken: sessionToken,
    };

    // Call remote server API
    const remoteResponse = await post(
      REMOTE_API_ENDPOINTS.IMPORT_APP,
      requestBody,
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
  importApp,
};
