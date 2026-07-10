import { APP_CONFIG } from '../config/appConfig.js'

/**
 * Calculate zone status from density
 * @param {number} density - Zone occupancy percentage
 * @returns {'low'|'medium'|'high'|'critical'} Status string
 */
export const getZoneStatus = (density) => {
  if (density >= APP_CONFIG.CRITICAL_DENSITY_THRESHOLD) return 'critical'
  if (density >= APP_CONFIG.HIGH_DENSITY_THRESHOLD) return 'high'
  if (density >= 50) return 'medium'
  return 'low'
}

/**
 * Calculate AI suggestion confidence score
 * @param {number} density - Zone density value
 * @returns {number} Confidence score (60 to 95)
 */
export const calculateConfidence = (density) => {
  const score = Math.round(60 + (density - 70) * 1.2)
  return Math.max(60, Math.min(95, score))
}

/**
 * Generate tick delta for zone density
 * @param {string} [lastEventType] - Type of last match event
 * @returns {number} Density delta amount
 */
export const generateDensityDelta = (lastEventType) => {
  const base = Math.floor(Math.random() * 20) - 8
  if (lastEventType === 'goal') return base + 15
  if (lastEventType === 'card') return base + 5
  return base
}

/**
 * Clamp density between min and max (5 to 98)
 * @param {number} density - Value to clamp
 * @returns {number} Clamped density percentage
 */
export const clampDensity = (density) => Math.max(5, Math.min(98, density))
