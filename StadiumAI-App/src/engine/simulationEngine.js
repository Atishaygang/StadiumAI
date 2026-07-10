import { APP_CONFIG } from '../config/appConfig.js'
import { getZoneStatus, clampDensity, generateDensityDelta } from '../utils/venueEngine.js'

/**
 * Computes next density, status, trend, and lastDelta for a single zone.
 * @param {string} zoneId - Zone ID (A-H)
 * @param {Object} currentZone - Current state of the zone
 * @param {string} [lastEventType] - Last match event type to affect densities
 * @returns {Object} Updated zone state
 */
export const tickZone = (zoneId, currentZone, lastEventType) => {
  const delta = generateDensityDelta(lastEventType)
  const nextDensity = clampDensity(currentZone.density + delta)
  const nextStatus = getZoneStatus(nextDensity)

  let nextTrend = 'stable'
  if (delta > 3) {
    nextTrend = 'rising'
  } else if (delta < -3) {
    nextTrend = 'falling'
  }

  return {
    density: nextDensity,
    status: nextStatus,
    trend: nextTrend,
    lastDelta: delta
  }
}

/**
 * Checks if any zone crosses critical density threshold to spawn alerts.
 * @param {string} zoneId - Zone ID
 * @param {Object} updatedZone - Updated state of the zone
 * @returns {Object|null} A new Alert object if crossed, otherwise null
 */
export const checkZoneAlert = (zoneId, updatedZone) => {
  if (updatedZone.status === 'critical') {
    return {
      id: `alert-${zoneId}-${Date.now()}`,
      zoneId,
      severity: 'critical',
      message: `Zone ${zoneId} has reached critical density of ${updatedZone.density}%!`,
      timestamp: Date.now(),
      acknowledged: false
    }
  }
  if (updatedZone.status === 'high') {
    return {
      id: `alert-${zoneId}-${Date.now()}`,
      zoneId,
      severity: 'warning',
      message: `Zone ${zoneId} density is high at ${updatedZone.density}%.`,
      timestamp: Date.now(),
      acknowledged: false
    }
  }
  return null
}
