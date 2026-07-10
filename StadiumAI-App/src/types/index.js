/**
 * @typedef {Object} Zone
 * @property {string} id - A through H
 * @property {number} density - 0 to 98
 * @property {'low'|'medium'|'high'|'critical'} status
 * @property {'rising'|'falling'|'stable'} trend
 * @property {number} lastDelta
 */

/**
 * @typedef {Object} MatchState
 * @property {string} team1
 * @property {string} team2
 * @property {string} score1
 * @property {string} score2
 * @property {number} minute
 * @property {'firstHalf'|'secondHalf'|'extraTime'|'penalties'|'fullTime'} phase
 * @property {string} lastEvent
 * @property {string} lastEventType - 'goal'|'card'|'foul'|'offside'|'corner'
 */

/**
 * @typedef {Object} StadiumAlert
 * @property {string} id
 * @property {string} zoneId
 * @property {'info'|'warning'|'critical'} severity
 * @property {string} message
 * @property {number} timestamp
 * @property {boolean} acknowledged
 */

/**
 * @typedef {Object} Incident
 * @property {string} id
 * @property {string} zoneId
 * @property {'medical'|'security'|'crowd'|'technical'} type
 * @property {string} description
 * @property {'open'|'inProgress'|'resolved'} status
 * @property {string} assignedTo
 * @property {number} reportedAt
 */

/**
 * @typedef {Object} ChatMessage
 * @property {string} id
 * @property {string} text
 * @property {'user'|'assistant'} role
 * @property {number} timestamp
 * @property {string} language
 */

/**
 * @typedef {Object} SustainabilityMetrics
 * @property {number} wasteCollectedKg
 * @property {number} renewableEnergyPercent
 * @property {number} carbonOffsetTonnes
 * @property {number} plasticBottlesRecycled
 * @property {number} treesPlanted
 */
