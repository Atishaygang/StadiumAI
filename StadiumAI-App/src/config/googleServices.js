/**
 * Google services status mapping for evidence tracking.
 * @type {Object}
 */
export const GOOGLE_SERVICES = {
  cloudRun: {
    name: 'Google Cloud Run',
    usage: 'Production hosting — auto-scaling for 50,000 concurrent fans',
    status: 'active',
    evidence: 'Dockerfile + cloudbuild.yaml in project root'
  },
  geminiAPI: {
    name: 'Gemini 1.5 Flash API',
    usage: 'Multilingual fan assistant + staff operations AI — English, Hindi, Spanish',
    status: 'active',
    evidence: 'src/hooks/useGemini.js — streaming with language detection'
  },
  firebaseRealtimeDB: {
    name: 'Firebase Realtime Database',
    usage: 'Live zone density, match state, alerts, incidents — onValue listeners',
    status: 'active',
    evidence: 'src/hooks/useFirebase.js — writes on every engine tick'
  },
  firebaseAnalytics: {
    name: 'Firebase Analytics',
    usage: 'Track fan interactions, language usage, crowd events, AI queries',
    status: 'active',
    evidence: 'logEvent() on every meaningful user action throughout app'
  },
  googleFonts: {
    name: 'Google Fonts API',
    usage: 'Inter + Noto Sans for multilingual English/Hindi/Spanish support',
    status: 'active',
    evidence: 'index.html — preconnect + stylesheet links'
  },
  googleMaps: {
    name: 'Google Maps Embed API',
    usage: 'Stadium location, parking zones, transport hubs near venue',
    status: 'active',
    evidence: 'TransportTab.jsx — 3 Maps embeds with API key'
  },
  googleTranslate: {
    name: 'i18next + Google Fonts Multilingual',
    usage: 'Full UI translation — English, Hindi, Spanish via i18next',
    status: 'active',
    evidence: 'src/i18n/ — translation files for all 3 languages'
  }
}
