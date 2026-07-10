import React, { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { db, ref, push, analytics, logEvent } from '../../config/firebase.js'
import { APP_CONFIG } from '../../config/appConfig.js'

/**
 * Staff Broadcast alert publishing panel.
 * @returns {React.ReactElement} Broadcast Panel view
 */
export const BroadcastPanel = () => {
  const { t } = useTranslation()
  const { alerts, setAlerts } = useVenue()

  const [zone, setZone] = useState('All')
  const [severity, setSeverity] = useState('info')
  const [language, setLanguage] = useState('en')
  const [message, setMessage] = useState('')

  const handleBroadcast = useCallback(
    (e) => {
      e.preventDefault()
      if (!message.trim()) return

      const newAlert = {
        id: `broadcast-${Date.now()}`,
        zoneId: zone,
        severity,
        message,
        timestamp: Date.now(),
        acknowledged: false,
        language
      }

      setAlerts((prev) => {
        const next = [newAlert, ...prev].slice(0, 20)
        try {
          push(ref(db, APP_CONFIG.FIREBASE_PATHS.ALERTS), newAlert)
          if (analytics) {
            logEvent(analytics, 'broadcast_sent', { zone, severity, language })
          }
        } catch (err) {
          // Push failed silently
        }
        return next
      })

      setMessage('')
    },
    [zone, severity, language, message, setAlerts]
  )

  return (
    <div className="flex flex-col gap-5 p-5 bg-slate-950 text-white min-h-screen animate-fade-in">
      <h2 className="text-lg font-bold text-blue-500">Manual Broadcast Panel</h2>

      <div className="grid grid-cols-2 gap-5 text-xs">
        {/* Form Panel */}
        <form onSubmit={handleBroadcast} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-slate-400">Target Zone</label>
            <select
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
            >
              <option value="All">All Zones</option>
              {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((z) => (
                <option key={z} value={z}>
                  Zone {z}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-slate-400">Severity Level</label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
            >
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-slate-400">Publish Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
            >
              <option value="en">English</option>
              <option value="hi">Hindi (Devanagari)</option>
              <option value="es">Spanish</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-slate-400">Notification Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type safety alert message..."
              rows={3}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors cursor-pointer"
          >
            Publish Broadcast
          </button>
        </form>

        {/* History Log */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col h-[380px]">
          <div className="font-bold text-slate-400 mb-3 pb-2 border-b border-slate-850">Broadcast Log</div>
          <div className="flex-1 overflow-y-auto space-y-2">
            {alerts
              .filter((a) => a.id.startsWith('broadcast'))
              .map((item) => (
                <div key={item.id} className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 mb-1">
                    <span>
                      Zone: {item.zoneId} · {item.severity}
                    </span>
                    <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">{item.message}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

BroadcastPanel.propTypes = {}
BroadcastPanel.defaultProps = {}
