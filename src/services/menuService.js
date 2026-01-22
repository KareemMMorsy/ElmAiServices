/**
 * Menu service
 * Orchestrates step execution for create-menu API
 */

const { prepareFileData } = require('./steps/prepareFileData');
const { uploadFile } = require('./steps/uploadFile');
const { getMenuApps } = require('./steps/getMenuApps');
const { generateMenuNumber } = require('./steps/generateMenuNumber');
const { importApp } = require('./steps/importApp');

/**
 * Create menu service method
 * Executes all steps in sequence:
 * 1. Prepare file data
 * 2. Upload file to remote API
 * 3. Get menu apps from remote API
 * 4. Generate menu number (N)
 * 5. Import app using remote API
 * 
 * @returns {Promise<Object>} - Response from remote importApp API
 * @throws {Error} - If any step fails
 */
const createMenu = async () => {
  try {
    // Step 1: Prepare file data
    const fileData = await prepareFileData();

    // Step 2: Upload file to remote API
    const uploadResponse = await uploadFile(fileData);

    // Step 3: Get menu apps from remote API
    const menuAppsResponse = await getMenuApps();

    // Step 4: Generate menu number (N) from menu apps
    const menuNumberData = await generateMenuNumber(menuAppsResponse);

    // Step 5: Import app using remote API
    // Return only the importApp response
    const importResponse = await importApp(uploadResponse, menuNumberData);

    return importResponse;
  } catch (error) {
    // Re-throw error to be handled by error middleware
    // Each step already throws errors with appropriate status codes
    throw error;
  }
};

module.exports = {
  createMenu,
};
