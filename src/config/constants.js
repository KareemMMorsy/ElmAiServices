/**
 * Application configuration and constants
 */

// Server configuration
const SERVER_CONFIG = {
  PORT: process.env.PORT || 3000,
};

// Remote server configuration
const REMOTE_SERVER_CONFIG = {
  BASE_URL: process.env.REMOTE_SERVER_BASE_URL || 'http://localhost:7070/Smart2Go',
  TIMEOUT: 30000, // 30 seconds
};

// Remote API endpoints
const REMOTE_API_ENDPOINTS = {
  LOGIN: '/rest/MainFunciton/login',
  SAVE_REST_OPERATION: '/rest/integrationRepo/saveRestOperation',
  UPLOAD_FILE: '/rest/importExport/uploadFile',
  GET_MENU_APPS: '/rest/Menu/getMenuApps',
  IMPORT_APP: '/rest/importExport/importApp',
};

// File paths
const FILE_PATHS = {
  MENU_FILE: 'Menu.NTGapps',
};

// HTTP status codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  REQUEST_TIMEOUT: 408,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
};

module.exports = {
  SERVER_CONFIG,
  REMOTE_SERVER_CONFIG,
  REMOTE_API_ENDPOINTS,
  HTTP_STATUS,
  FILE_PATHS,
};
