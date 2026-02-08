import assert from 'assert';
import module from 'module';

/**
 * Get local Workerd compatibility date
 * @param {Object} options - Configuration options
 * @returns {Object} Compatibility date information
 */
export function getLocalWorkerdCompatibilityDate(options = { projectPath: process.cwd() }) {
  try {
    const projectRequire = module.createRequire(options.projectPath);
    const miniflareEntry = projectRequire.resolve('miniflare');
    const miniflareRequire = module.createRequire(miniflareEntry);
    const miniflareWorkerd = miniflareRequire('workerd');
    const workerdDate = miniflareWorkerd.compatibilityDate;
    
    return {
      date: toSafeCompatibilityDate(new Date(workerdDate)),
      source: 'workerd'
    };
  } catch (error) {
    console.warn('Could not determine Workerd compatibility date:', error);
    return {
      date: '2025-09-27',
      source: 'fallback'
    };
  }
}

/**
 * Ensure compatibility date is safe and not in the future
 * @param {Date} date - Input date
 * @returns {string} Formatted compatibility date
 */
export function toSafeCompatibilityDate(date) {
  if (date.getTime() > Date.now()) {
    return formatCompatibilityDate(new Date());
  }
  return formatCompatibilityDate(date);
}

/**
 * Check if a string is a valid compatibility date
 * @param {string} str - Date string to validate
 * @returns {boolean} Whether the string is a valid compatibility date
 */
export function isCompatDate(str) {
  return /^\d{4}-\d{2}-\d{2}$/.test(str);
}

/**
 * Format a date to compatibility date string
 * @param {Date} date - Date to format
 * @returns {string} Formatted compatibility date
 */
export function formatCompatibilityDate(date) {
  const compatDate = date.toISOString().slice(0, 10);
  assert(isCompatDate(compatDate), 'Invalid compatibility date');
  return compatDate;
}

/**
 * Convert worker metadata bindings to Wrangler configuration
 * @param {Array} bindings - Worker metadata bindings
 * @returns {Object} Mapped configuration
 */
export function mapWorkerMetadataBindings(bindings) {
  return bindings.reduce((configObj, binding) => {
    switch (binding.type) {
      case 'plain_text':
        configObj.vars = {
          ...configObj.vars ?? {},
          [binding.name]: binding.text
        };
        break;
      // Add more binding type handlers as needed
      default:
        console.warn(`Unhandled binding type: ${binding.type}`);
    }
    return configObj;
  }, {});
}

/**
 * Convert worker configuration to Wrangler configuration
 * @param {Object} config - Worker configuration
 * @returns {Object} Wrangler configuration
 */
export function convertWorkerToWranglerConfig(config) {
  const mappedBindings = mapWorkerMetadataBindings(config.bindings);
  
  return {
    name: config.name,
    main: config.entrypoint,
    compatibility_date: config.compatibility_date,
    ...mappedBindings
  };
}