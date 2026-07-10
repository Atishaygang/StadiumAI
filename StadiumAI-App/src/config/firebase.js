import { initializeApp } from 'firebase/app'
import { getDatabase, ref, set, get, onValue, push, increment } from 'firebase/database'
import { getAnalytics, logEvent } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL
}

export const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)

let analyticsInstance = null
try {
  if (typeof window !== 'undefined') {
    analyticsInstance = getAnalytics(app)
  }
} catch (e) {
  // Silent fallback for testing environment
}

export const analytics = analyticsInstance
export { ref, set, get, onValue, push, increment, logEvent }
