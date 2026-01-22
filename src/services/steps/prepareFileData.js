/**
 * Step 1: Prepare file data
 * Reads the file from project directory and prepares it for upload
 */

const fs = require('fs');
const path = require('path');
const { FILE_PATHS } = require('../../config/constants');

/**
 * Prepares file data for upload
 * Reads the Menu.NTGapps file from project directory
 * @returns {Object} - File data with buffer and metadata
 * @throws {Error} - If file doesn't exist or can't be read
 */
const prepareFileData = async () => {
  try {
    // Get the file path (project root directory)
    const projectRoot = path.resolve(__dirname, '../../..');
    const filePath = path.join(projectRoot, FILE_PATHS.MENU_FILE);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      const error = new Error(`File not found: ${FILE_PATHS.MENU_FILE}`);
      error.status = 404;
      error.name = 'FileNotFoundError';
      throw error;
    }

    // Read file as buffer
    const fileBuffer = fs.readFileSync(filePath);
    const fileStats = fs.statSync(filePath);

    return {
      buffer: fileBuffer,
      filename: FILE_PATHS.MENU_FILE,
      size: fileStats.size,
      path: filePath,
    };
  } catch (error) {
    // Re-throw if it's already a handled error
    if (error.status) {
      throw error;
    }

    // Handle file read errors
    const fileError = new Error(
      `Failed to read file: ${error.message}`
    );
    fileError.status = 500;
    fileError.name = 'FileReadError';
    throw fileError;
  }
};

module.exports = {
  prepareFileData,
};
