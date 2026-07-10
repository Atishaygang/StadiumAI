/**
 * Safe logger for development.
 * @param {...any} args - Values to log
 * @returns {void}
 */
export const log = (...args) => {
  if (import.meta.env.DEV) {
    console.log('[StadiumAI]', ...args)
  }
}

/**
 * Safe error logger for development.
 * @param {...any} args - Error values to log
 * @returns {void}
 */
export const logError = (...args) => {
  if (import.meta.env.DEV) {
    console.error('[StadiumAI Error]', ...args)
  }
}
