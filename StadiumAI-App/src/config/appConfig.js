/**
 * Application configurations for StadiumAI.
 * @type {Object}
 */
export const APP_CONFIG = {
  APP_NAME: 'StadiumAI',
  TAGLINE: 'Your AI-Powered FIFA World Cup 2026 Companion',
  MAX_CHAT_LENGTH: 500,
  RATE_LIMIT_PER_MINUTE: 10,
  MAX_CHAT_HISTORY: 50,
  DEBOUNCE_MS: 300,
  MAX_ZONES: 8,
  TOTAL_GATES: 12,
  STADIUM_CAPACITY: 50000,
  CRITICAL_DENSITY_THRESHOLD: 85,
  HIGH_DENSITY_THRESHOLD: 70,
  ENGINE_TICK_MS: 5000,
  MATCH_TICK_MS: 8000,
  SUPPORTED_LANGUAGES: ['en', 'hi', 'es'],
  DEFAULT_LANGUAGE: 'en',
  SUSTAINABILITY_GOALS: {
    WASTE_REDUCTION_PERCENT: 30,
    CARBON_OFFSET_TONNES: 500,
    RENEWABLE_ENERGY_PERCENT: 80
  },
  FIREBASE_PATHS: {
    ZONES: '/venue/zones',
    ALERTS: '/venue/alerts',
    MATCH: '/venue/match',
    INCIDENTS: '/venue/incidents',
    CHAT_SESSIONS: '/chatSessions',
    SUSTAINABILITY: '/sustainability',
    VOLUNTEER_TASKS: '/volunteerTasks'
  },
  CHART_COLORS: {
    low: '#00C853',
    medium: '#FFD600',
    high: '#FF5252',
    critical: '#D50000'
  },
  GEMINI_MODEL: 'gemini-1.5-flash',
  GEMINI_SYSTEM_PROMPTS: {
    fan: 'You are StadiumAI, the official FIFA World Cup 2026 AI assistant. Help fans with navigation, seat finding, food recommendations, crowd updates, and match information. Be friendly, exciting, and concise. Support English, Hindi, and Spanish — detect language and respond in same language.',
    staff: 'You are StadiumAI Operations, an AI assistant for stadium staff. Provide crowd management recommendations, incident response protocols, resource allocation suggestions, and operational decisions based on real-time data. Be precise and actionable.'
  }
}
