/**
 * HTTP client utility for making requests to remote server
 * Uses Node.js built-in fetch API (available in Node.js 18+)
 */

const { REMOTE_SERVER_CONFIG } = require('../config/constants');

/**
 * Makes an HTTP request to the remote server
 * @param {string} endpoint - API endpoint path (e.g., '/auth/login')
 * @param {Object} options - Request options (method, body, headers, etc.)
 * @returns {Promise<Object>} - Response data
 * @throws {Error} - If request fails or returns error status
 */
const makeRequest = async (endpoint, options = {}) => {
  const {
    method = 'GET',
    body = null,
    headers = {},
    timeout = REMOTE_SERVER_CONFIG.TIMEOUT,
  } = options;

  // Construct full URL
  const url = `${REMOTE_SERVER_CONFIG.BASE_URL}${endpoint}`;

  // Create AbortController for timeout handling
  const abortController = new AbortController();
  const timeoutId = setTimeout(() => abortController.abort(), timeout);

  // Prepare request options
  const requestOptions = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    signal: abortController.signal,
  };

  // Add body for POST, PUT, PATCH requests
  if (body && ['POST', 'PUT', 'PATCH'].includes(method.toUpperCase())) {
    requestOptions.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, requestOptions);

    // Clear timeout on successful response
    clearTimeout(timeoutId);

    // Parse response body
    let responseData;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    // Check if response is successful
    if (!response.ok) {
      const errorMessage =
        responseData?.message ||
        responseData?.error ||
        `Remote API returned status ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = responseData;
      throw error;
    }

    return responseData;
  } catch (error) {
    // Clear timeout on error
    clearTimeout(timeoutId);
    // Handle network errors, timeouts, etc.
    if (error.name === 'AbortError' || error.name === 'TimeoutError') {
      const timeoutError = new Error('Request to remote server timed out');
      timeoutError.status = 408;
      throw timeoutError;
    }

    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      const networkError = new Error('Failed to connect to remote server');
      networkError.status = 503;
      throw networkError;
    }

    // Re-throw if it's already a handled error
    if (error.status) {
      throw error;
    }

    // Handle other errors
    const unknownError = new Error(
      error.message || 'Unknown error occurred while calling remote server'
    );
    unknownError.status = 500;
    throw unknownError;
  }
};

/**
 * Convenience method for GET requests
 */
const get = async (endpoint, options = {}) => {
  return makeRequest(endpoint, { ...options, method: 'GET' });
};

/**
 * Convenience method for POST requests
 */
const post = async (endpoint, body, options = {}) => {
  return makeRequest(endpoint, { ...options, method: 'POST', body });
};

/**
 * Convenience method for PUT requests
 */
const put = async (endpoint, body, options = {}) => {
  return makeRequest(endpoint, { ...options, method: 'PUT', body });
};

/**
 * Convenience method for DELETE requests
 */
const del = async (endpoint, options = {}) => {
  return makeRequest(endpoint, { ...options, method: 'DELETE' });
};

/**
 * Makes a POST request with multipart/form-data (for file uploads)
 * @param {string} endpoint - API endpoint path
 * @param {FormData} formData - FormData object with file and fields
 * @param {Object} options - Request options (headers, timeout, etc.)
 * @returns {Promise<Object>} - Response data
 * @throws {Error} - If request fails or returns error status
 */
const postMultipart = async (endpoint, formData, options = {}) => {
  const {
    headers = {},
    timeout = REMOTE_SERVER_CONFIG.TIMEOUT,
  } = options;

  // Construct full URL
  const url = `${REMOTE_SERVER_CONFIG.BASE_URL}${endpoint}`;

  // Create AbortController for timeout handling
  const abortController = new AbortController();
  const timeoutId = setTimeout(() => abortController.abort(), timeout);

  // Prepare request options
  // Note: Don't set Content-Type header - fetch will set it automatically with boundary
  const requestOptions = {
    method: 'POST',
    headers: {
      // Don't set Content-Type - let fetch set it with boundary for multipart/form-data
      ...headers,
    },
    body: formData,
    signal: abortController.signal,
  };

  try {
    const response = await fetch(url, requestOptions);

    // Clear timeout on successful response
    clearTimeout(timeoutId);

    // Parse response body
    let responseData;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    // Check if response is successful
    if (!response.ok) {
      const errorMessage =
        responseData?.message ||
        responseData?.error ||
        `Remote API returned status ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = responseData;
      throw error;
    }

    return responseData;
  } catch (error) {
    // Clear timeout on error
    clearTimeout(timeoutId);
    // Handle network errors, timeouts, etc.
    if (error.name === 'AbortError' || error.name === 'TimeoutError') {
      const timeoutError = new Error('Request to remote server timed out');
      timeoutError.status = 408;
      throw timeoutError;
    }

    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      const networkError = new Error('Failed to connect to remote server');
      networkError.status = 503;
      throw networkError;
    }

    // Re-throw if it's already a handled error
    if (error.status) {
      throw error;
    }

    // Handle other errors
    const unknownError = new Error(
      error.message || 'Unknown error occurred while calling remote server'
    );
    unknownError.status = 500;
    throw unknownError;
  }
};

module.exports = {
  makeRequest,
  get,
  post,
  put,
  delete: del,
  postMultipart,
};
