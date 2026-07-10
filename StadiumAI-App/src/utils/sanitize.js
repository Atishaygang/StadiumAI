import { APP_CONFIG } from '../config/appConfig.js'

/**
 * Sanitizes input text to prevent basic XSS injections and trims length.
 * @param {string} input - Raw input text
 * @returns {string} Sanitized and trimmed text
 */
export const sanitizeInput = (input) => {
  if (!input) return ''
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/onclick\s*=/gi, '')
    .trim()
    .slice(0, APP_CONFIG.MAX_CHAT_LENGTH)
}

/**
 * Validates whether message is non-empty and fits max length constraints.
 * @param {string} msg - Message text
 * @returns {boolean} True if message is valid, false otherwise
 */
export const validateMessage = (msg) => {
  if (!msg) return false
  const trimmed = msg.trim()
  return trimmed.length > 0 && trimmed.length <= APP_CONFIG.MAX_CHAT_LENGTH
}

/**
 * Truncates text to a specified maximum length and appends ellipses.
 * @param {string} text - Raw text to truncate
 * @param {number} max - Maximum character threshold
 * @returns {string} Truncated text
 */
export const truncateText = (text, max) => {
  if (!text) return ''
  return text.length > max ? `${text.slice(0, max)}...` : text
}
