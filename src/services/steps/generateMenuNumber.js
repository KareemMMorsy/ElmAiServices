/**
 * Step 4: Generate menu number
 * Extracts highest N from Menu apps and generates new N
 */

/**
 * Generates the next menu number by finding the highest N from Menu apps
 * @param {Object} menuAppsResponse - Response from getMenuApps API
 * @returns {Object} - Generated menu number and identifiers
 */
const generateMenuNumber = async (menuAppsResponse) => {
  try {
    // Extract apps array from response
    // Handle different possible response structures
    const apps = 
      menuAppsResponse.apps || 
      menuAppsResponse.data || 
      menuAppsResponse || 
      [];

    if (!Array.isArray(apps)) {
      const error = new Error('Invalid response: apps list not found or not an array');
      error.status = 502;
      throw error;
    }

    // Filter apps where appName starts with "Menu"
    const menuApps = apps.filter((app) => {
      const appName = app.appName || app.app_name || '';
      return typeof appName === 'string' && appName.toLowerCase().startsWith('menu');
    });

    // Extract numbers from Menu app names (Menu1, Menu2, Menu10, etc.)
    const menuNumbers = menuApps
      .map((app) => {
        const appName = app.appName || app.app_name || '';
        // Extract number from "MenuN" pattern
        const match = appName.match(/menu(\d+)$/i);
        return match ? parseInt(match[1], 10) : null;
      })
      .filter((num) => num !== null && !isNaN(num));

    // Find the highest N
    const highestN = menuNumbers.length > 0 ? Math.max(...menuNumbers) : 0;

    // Generate new N by incrementing by 1
    const newN = highestN + 1;

    // Generate new app identifier and name
    const newAppIdentifier = `MN${newN}`;
    const newAppName = `Menu${newN}`;

    return {
      newN,
      newAppIdentifier,
      newAppName,
    };
  } catch (error) {
    // Re-throw if it's already a handled error
    if (error.status) {
      throw error;
    }

    // Handle other errors
    const numberError = new Error(
      `Failed to generate menu number: ${error.message}`
    );
    numberError.status = 500;
    throw numberError;
  }
};

module.exports = {
  generateMenuNumber,
};
