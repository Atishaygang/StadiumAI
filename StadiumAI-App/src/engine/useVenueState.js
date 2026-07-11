import { useState, useEffect, useCallback, useRef } from 'react'
import { APP_CONFIG } from '../config/appConfig.js'
import { db, ref, set } from '../config/firebase.js'
import { tickZone, checkZoneAlert } from './simulationEngine.js'
import { tickMatch } from './matchSimulation.js'
import { INITIAL_ZONES, INITIAL_MATCH, INITIAL_SUSTAINABILITY, INITIAL_GATES } from './initialState.js'
import { logError } from '../utils/logger.js'

/**
 * Custom hook managing the live simulation state and firebase updates.
 * @returns {Object} Live states and controls
 */
export const useVenueState = () => {
  const [zones, setZones] = useState(INITIAL_ZONES)
  const [match, setMatch] = useState(INITIAL_MATCH)
  const [sustainability, setSustainability] = useState(INITIAL_SUSTAINABILITY)
  const [gates, setGates] = useState(INITIAL_GATES)
  const [alerts, setAlerts] = useState([])
  const [incidents, setIncidents] = useState([])
  const [ecoScore, setEcoScore] = useState(0)

  const refsCache = useRef({})

  const getCachedRef = useCallback((path) => {
    if (!refsCache.current[path]) {
      refsCache.current[path] = ref(db, path)
    }
    return refsCache.current[path]
  }, [])

  const writeFirebase = useCallback(
    async (path, data) => {
      try {
        await set(getCachedRef(path), data)
      } catch (err) {
        logError('Firebase write failed:', path, err)
      }
    },
    [getCachedRef]
  )

  // Tickers
  useEffect(() => {
    const zInt = setInterval(() => {
      setZones((prev) => {
        const next = {}
        const newAlerts = []
        Object.keys(prev).forEach((id) => {
          next[id] = tickZone(id, prev[id], match.lastEventType)
          const alert = checkZoneAlert(id, next[id])
          if (alert) newAlerts.push(alert)
        })
        if (newAlerts.length > 0) {
          setAlerts((prevAlerts) => {
            const nextAlerts = [...newAlerts, ...prevAlerts].slice(0, 20)
            writeFirebase(APP_CONFIG.FIREBASE_PATHS.ALERTS, nextAlerts)
            return nextAlerts
          })
        }
        writeFirebase(APP_CONFIG.FIREBASE_PATHS.ZONES, next)
        return next
      })
    }, APP_CONFIG.ENGINE_TICK_MS)

    const mInt = setInterval(() => {
      setMatch((prev) => {
        const next = tickMatch(prev)
        writeFirebase(APP_CONFIG.FIREBASE_PATHS.MATCH, next)
        return next
      })
    }, APP_CONFIG.MATCH_TICK_MS)

    const sInt = setInterval(() => {
      setSustainability((prev) => {
        const next = {
          ...prev,
          wasteCollectedKg: prev.wasteCollectedKg + Math.floor(Math.random() * 4) + 2,
          plasticBottlesRecycled: prev.plasticBottlesRecycled + Math.floor(Math.random() * 11) + 5,
          carbonOffsetTonnes: +(prev.carbonOffsetTonnes + 0.05).toFixed(2)
        }
        writeFirebase(APP_CONFIG.FIREBASE_PATHS.SUSTAINABILITY, next)
        return next
      })
    }, 30000)

    return () => {
      clearInterval(zInt)
      clearInterval(mInt)
      clearInterval(sInt)
    }
  }, [match.lastEventType, writeFirebase])

  const toggleGate = useCallback((gateId) => {
    setGates((prev) =>
      prev.map((g) => (g.id === gateId ? { ...g, status: g.status === 'open' ? 'closed' : 'open' } : g))
    )
  }, [])

  const emergencyCloseAll = useCallback(() => {
    setGates((prev) => prev.map((g) => ({ ...g, status: 'closed', flowRate: 0 })))
  }, [])

  const addIncident = useCallback((inc) => setIncidents((prev) => [inc, ...prev]), [])
  const resolveIncident = useCallback((id) => {
    setIncidents((prev) => prev.map((inc) => (inc.id === id ? { ...inc, status: 'resolved' } : inc)))
  }, [])
  const addEcoPoints = useCallback((pts) => setEcoScore((prev) => prev + pts), [])

  return {
    zones,
    match,
    sustainability,
    gates,
    alerts,
    incidents,
    ecoScore,
    toggleGate,
    emergencyCloseAll,
    addIncident,
    resolveIncident,
    addEcoPoints,
    setAlerts
  }
}
