/**
 * Step 3: Generate result
 * Formats the final result for the controller
 */

/**
 * Generates the final result from processed data
 * @param {Object} processedData - Processed data from remote API
 * @returns {Object} - Formatted result data
 */
const generateResult = async (processedData) => {
  // Extract relevant data from remote API response
  // UserSessionToken is already validated and saved in processData step
  // Try multiple possible field names for session token
  const sessionToken = 
    processedData.UserSessionToken || 
    processedData.userSessionToken || 
    processedData.user_session_token ||
    processedData.data?.UserSessionToken ||
    processedData.data?.userSessionToken ||
    processedData.result?.UserSessionToken ||
    processedData.result?.userSessionToken ||
    processedData.Sessiontoken || 
    processedData.SessionToken || 
    processedData.sessionToken;

  // Extract user fullname from mainLoginInfo
  const userFullname = 
    processedData.mainLoginInfo?.fullname ||
    processedData.mainLoginInfo?.fullName ||
    processedData.mainLoginInfo?.FullName ||
    processedData.MainLoginInfo?.fullname ||
    processedData.MainLoginInfo?.fullName ||
    processedData.data?.mainLoginInfo?.fullname ||
    processedData.data?.MainLoginInfo?.fullname ||
    null;

  const result = {
    sessionToken: sessionToken,
    user: userFullname,
    ...(processedData.expiresIn && { expiresIn: processedData.expiresIn }),
    // Include full response for debugging if needed
    ...(process.env.NODE_ENV === 'development' && { rawResponse: processedData }),
  };

  return result;
};

module.exports = {
  generateResult,
};
