import { APP_CONFIG } from '../config/appConfig.js'

/**
 * Rate limiter class for API calls.
 */
export class RateLimiter {
  /**
   * Creates a RateLimiter instance.
   * @param {number} maxCalls - Max allowed calls in the timeframe
   * @param {number} windowMs - Timeframe in milliseconds
   */
  constructor(maxCalls, windowMs) {
    this.maxCalls = maxCalls
    this.windowMs = windowMs
    this.calls = []
  }

  /**
   * Verifies if a call is allowed based on limit.
   * @returns {boolean} True if allowed, false if blocked
   */
  isAllowed() {
    const now = Date.now()
    this.calls = this.calls.filter((t) => now - t < this.windowMs)
    if (this.calls.length >= this.maxCalls) return false
    this.calls.push(now)
    return true
  }

  /**
   * Resets rate limiter calls list.
   * @returns {void}
   */
  reset() {
    this.calls = []
  }
}

export const chatRateLimiter = new RateLimiter(APP_CONFIG.RATE_LIMIT_PER_MINUTE, 60000)
