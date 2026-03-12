/**
 * Node.js Polyfills for React Native 0.83.1 Compatibility
 *
 * ISSUE: React Native CLI 20.0.2 uses util.styleText() for colored terminal output,
 * but this API was only added in Node.js v20.12.0 (released 2024-03-26).
 *
 * AFFECTED VERSIONS:
 * - Node.js v20.11.x and below: Missing util.styleText
 * - Node.js v20.12.0+: Native support available
 *
 * REMOVAL CRITERIA:
 * This file can be safely deleted when either:
 * 1. Project requires Node.js >= 20.12.0 (update package.json engines.node), OR
 * 2. React Native CLI removes util.styleText dependency
 *
 * LIMITATIONS:
 * - Implements common colors and formatting used by RN CLI
 * - Does not support 256-color or RGB modes (not needed by RN CLI)
 *
 * @see https://nodejs.org/api/util.html#utilstyletextformat-text
 */
const util = require('util');

if (!util.styleText) {
  // ANSI escape codes for colors and formatting
  const styles = {
    // Colors
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    gray: '\x1b[90m',
    grey: '\x1b[90m', // Alias for gray

    // Formatting
    bold: '\x1b[1m',
    dim: '\x1b[2m',
    italic: '\x1b[3m',
    underline: '\x1b[4m',

    // Reset
    reset: '\x1b[0m',
  };

  /**
   * Polyfill for util.styleText
   * @param {string | string[]} format - Style format(s) to apply (e.g., 'red' or ['red', 'bold'])
   * @param {string} text - Text to style
   * @returns {string} Styled text with ANSI codes
   */
  util.styleText = function (format, text) {
    // Handle both single format and array of formats
    const formats = Array.isArray(format) ? format : [format];

    // Build combined style codes
    const styleCodes = formats
      .map(f => styles[f])
      .filter(Boolean) // Remove undefined styles
      .join('');

    // Return styled text or plain text if no valid styles
    return styleCodes ? `${styleCodes}${text}${styles.reset}` : text;
  };

  // Verification: Ensure polyfill was installed correctly
  if (typeof util.styleText !== 'function') {
    throw new Error(
      '[node-polyfill.js] Failed to install util.styleText polyfill. ' +
      'This may indicate a Node.js version incompatibility.'
    );
  }

  // Log confirmation in debug mode
  if (process.env.DEBUG || process.env.VERBOSE) {
    const nodeVersion = process.versions.node;
    console.log(`[node-polyfill.js] util.styleText polyfill loaded for Node.js ${nodeVersion}`);
  }
}
