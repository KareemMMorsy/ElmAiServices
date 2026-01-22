/**
 * Session Manager Utility
 * Manages session token storage and retrieval
 * Stores token in memory and optionally in a config file
 */

const fs = require('fs');
const path = require('path');

const SESSION_CONFIG_FILE = path.join(__dirname, '../config/session.json');

// In-memory storage
let sessionToken = null;

/**
 * Gets the current session token
 * Priority: Environment variable > In-memory > Config file
 * @returns {string|null} - Session token or null if not set
 */
const getSessionToken = () => {
  // Check environment variable first
  if (process.env.SESSION_TOKEN) {
    return process.env.SESSION_TOKEN;
  }

  // Check in-memory storage
  if (sessionToken) {
    return sessionToken;
  }

  // Try to read from config file
  try {
    if (fs.existsSync(SESSION_CONFIG_FILE)) {
      const configData = fs.readFileSync(SESSION_CONFIG_FILE, 'utf8');
      const config = JSON.parse(configData);
      if (config.sessionToken) {
        sessionToken = config.sessionToken;
        return sessionToken;
      }
    }
  } catch (error) {
    console.error('Error reading session config file:', error.message);
  }

  return null;
};

/**
 * Saves the session token
 * Saves to in-memory storage and config file
 * @param {string} token - Session token to save
 */
const setSessionToken = (token) => {
  if (!token || typeof token !== 'string') {
    throw new Error('Invalid session token provided');
  }

  // Save to in-memory storage
  sessionToken = token;

  // Save to config file
  try {
    const configDir = path.dirname(SESSION_CONFIG_FILE);
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }

    const configData = {
      sessionToken: token,
      updatedAt: new Date().toISOString(),
    };

    fs.writeFileSync(SESSION_CONFIG_FILE, JSON.stringify(configData, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing session config file:', error.message);
    // Don't throw - in-memory storage is still available
  }
};

/**
 * Clears the session token
 */
const clearSessionToken = () => {
  sessionToken = null;

  // Remove config file if it exists
  try {
    if (fs.existsSync(SESSION_CONFIG_FILE)) {
      fs.unlinkSync(SESSION_CONFIG_FILE);
    }
  } catch (error) {
    console.error('Error removing session config file:', error.message);
  }
};

module.exports = {
  getSessionToken,
  setSessionToken,
  clearSessionToken,
};
