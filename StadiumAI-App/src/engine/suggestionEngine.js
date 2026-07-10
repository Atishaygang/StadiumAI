import { APP_CONFIG } from '../config/appConfig.js'
import { calculateConfidence } from '../utils/venueEngine.js'

/**
 * Checks live data to generate operational recommendations.
 * @param {Object} zones - State of zones A-H
 * @param {Array} gates - Gate flow information
 * @returns {Array} List of suggestions
 */
export const generateSuggestions = (zones, gates) => {
  const suggestions = []

  // Rule 1: Zone > CRITICAL AND rising
  Object.entries(zones).forEach(([id, zone]) => {
    if (zone.density >= APP_CONFIG.CRITICAL_DENSITY_THRESHOLD && zone.trend === 'rising') {
      suggestions.push({
        id: `sugg-crit-${id}-${Date.now()}`,
        type: 'deploy_marshals',
        zoneId: id,
        message: `Deploy 5 marshals to Zone ${id} immediately.`,
        confidence: calculateConfidence(zone.density),
        action: `Deploy 5 marshals to Zone ${id}`
      })
    }
  })

  // Rule 2: Two adjacent zones both > HIGH
  const zoneKeys = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  for (let i = 0; i < zoneKeys.length; i++) {
    const nextIdx = (i + 1) % zoneKeys.length
    const z1 = zoneKeys[i]
    const z2 = zoneKeys[nextIdx]
    const zone1 = zones[z1]
    const zone2 = zones[z2]

    if (
      zone1 && zone2 &&
      zone1.density > APP_CONFIG.HIGH_DENSITY_THRESHOLD &&
      zone2.density > APP_CONFIG.HIGH_DENSITY_THRESHOLD
    ) {
      suggestions.push({
        id: `sugg-adj-${z1}-${z2}-${Date.now()}`,
        type: 'open_corridor',
        zoneId: `${z1}-${z2}`,
        message: `Open connecting corridor between ${z1} and ${z2}.`,
        confidence: Math.round((calculateConfidence(zone1.density) + calculateConfidence(zone2.density)) / 2),
        action: `Open corridor between ${z1} and ${z2}`
      })
    }
  }

  // Rule 3: Gate flow > 200/min
  if (gates && Array.isArray(gates)) {
    gates.forEach((gate) => {
      if (gate.flowRate > 200 && gate.status === 'open') {
        suggestions.push({
          id: `sugg-gate-${gate.id}-${Date.now()}`,
          type: 'gate_staff',
          gateId: gate.id,
          message: `Add 2 staff to Gate ${gate.id} queue management.`,
          confidence: Math.min(95, Math.round(60 + (gate.flowRate - 200) * 0.5)),
          action: `Add staff to Gate ${gate.id}`
        })
      }
    })
  }

  return suggestions
}
