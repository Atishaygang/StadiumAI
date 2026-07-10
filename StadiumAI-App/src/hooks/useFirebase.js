import { useEffect, useState } from 'react'
import { db, ref, onValue } from '../config/firebase.js'
import { logError } from '../utils/logger.js'

/**
 * Hook to listen to a Firebase path in real-time.
 * @param {string} path - Database reference path
 * @param {any} initialValue - Fallback value if unreachable
 * @returns {any} Live data from Firebase
 */
export const useFirebase = (path, initialValue) => {
  const [data, setData] = useState(initialValue)

  useEffect(() => {
    let unsubscribe = () => {}
    try {
      const dbRef = ref(db, path)
      unsubscribe = onValue(
        dbRef,
        (snapshot) => {
          if (snapshot.exists()) {
            setData(snapshot.val())
          }
        },
        (error) => {
          logError(`Firebase listener error on path ${path}:`, error)
        }
      )
    } catch (err) {
      logError(`Firebase setup failed on path ${path}:`, err)
    }

    return () => {
      unsubscribe()
    }
  }, [path])

  return data
}
