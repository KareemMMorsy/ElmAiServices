/**
 * Step 1: Prepare request data
 * Maps incoming request data to remote API format
 */

/**
 * Prepares request data for remote API call
 * @param {Object} inputData - Input data from controller
 * @returns {Object} - Formatted request data for remote API
 */
const prepareRequestData = async (inputData) => {
  const {
    headers = [],
    params = [],
    requestBodyParams = [],
    httpMethod,
    url,
    operationName,
    requestBody = '',
    response = '',
    recId,
    contentType = 3,
    readTimeout = 0,
    maximumRetries = 0,
    retryDelay = 0,
    multiPartRequest = false,
    downloadFile = false,
    multipleCalls = false,
  } = inputData;

  // Map HTTP method to numeric value (1 for GET, 2 for POST, etc.)
  const httpMethodMap = {
    GET: 1,
    POST: 2,
    PUT: 3,
    DELETE: 4,
    PATCH: 5,
  };

  const methodValue = typeof httpMethod === 'number' 
    ? httpMethod 
    : httpMethodMap[httpMethod?.toUpperCase()] || 2; // Default to POST

  // Format request headers
  const formattedHeaders = Array.isArray(headers)
    ? headers.map((header) => ({
        restHeaderName: header.key || header.restHeaderName || '',
        restHeaderValue: header.value || header.restHeaderValue || '',
      }))
    : [];

  // Format method get params
  const formattedParams = Array.isArray(params)
    ? params.map((param, index) => ({
        isQueryParam: param.isQueryParam || false,
        isFile: param.isFile || false,
        isFormData: param.isFormData || false,
        paramName: param.name || param.paramName || '',
        paramValue: param.value || param.paramValue || '',
        paramOrder: param.paramOrder || index + 1,
      }))
    : [];

  // Format request body params
  const formattedRequestBodyParams = Array.isArray(requestBodyParams)
    ? requestBodyParams.map((param, index) => ({
        isQueryParam: param.isQueryParam || false,
        isFile: param.isFile || false,
        isFormData: param.isFormData || false,
        paramName: param.name || param.paramName || '',
        paramValue: param.value || param.paramValue || '',
        paramOrder: param.paramOrder || index + 1,
      }))
    : [];

  // Build the request body for remote API
  const remoteRequestBody = {
    requestHeaders: formattedHeaders,
    methodGetParams: formattedParams,
    requestBodyParams: formattedRequestBodyParams,
    readTimeout: readTimeout || 0,
    maximumRetries: maximumRetries || 0,
    retryDelay: retryDelay || 0,
    recId: recId || 1075,
    contentType: contentType || 3,
    httpMethod: methodValue,
    url: url || '',
    operationName: operationName || '',
    requestBody: requestBody || '',
    response: response || '',
    multiPartRequest: multiPartRequest || false,
    downloadFile: downloadFile || false,
    multipleCalls: multipleCalls || false,
  };

  return remoteRequestBody;
};

module.exports = {
  prepareRequestData,
};
