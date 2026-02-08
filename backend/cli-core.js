import * as configHelpers from './utils/config-helpers.js';
import fs from 'fs/promises';
import path from 'path';

class CLITool {
  constructor() {
    this.configHelpers = configHelpers;
  }

  /**
   * Initialize the CLI tool
   * @returns {Promise<CLITool>} Initialized CLI tool instance
   */
  async initialize() {
    console.log('Initializing CloudWorker CLI...');
    return this;
  }

  /**
   * Process worker configuration
   * @param {string} configPath - Path to configuration file
   * @returns {Promise<Object>} Processed configuration
   */
  async processConfig(configPath) {
    try {
      const configFile = await fs.readFile(path.resolve(configPath), 'utf8');
      const config = JSON.parse(configFile);
      
      // Get compatibility date
      const compatibilityInfo = this.configHelpers.getLocalWorkerdCompatibilityDate();
      config.compatibility_date = compatibilityInfo.date;

      // Convert to Wrangler config
      const wranglerConfig = this.configHelpers.convertWorkerToWranglerConfig(config);
      
      // Optional: Write Wrangler config
      await fs.writeFile(
        path.resolve(process.cwd(), 'wrangler.json'), 
        JSON.stringify(wranglerConfig, null, 2)
      );

      console.log('Configuration processed successfully:', wranglerConfig);
      return wranglerConfig;
    } catch (error) {
      console.error('Error processing configuration:', error);
      throw error;
    }
  }
}

export default new CLITool();