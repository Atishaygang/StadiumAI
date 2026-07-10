import React, { useState, useMemo, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'

/**
 * Fan Alerts Notification center.
 * @returns {React.ReactElement} Alerts tab component
 */
export const AlertsTab = () => {
  const { t } = useTranslation()
  const { alerts, setAlerts } = useVenue()
  const [filter, setFilter] = useState('all')

  const handleAcknowledge = useCallback(
    (id) => {
      setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)))
    },
    [setAlerts]
  )

  const filteredAlerts = useMemo(() => {
    const list = filter === 'all' ? alerts : alerts.filter((a) => a.severity === filter)
    return [...list].sort((a, b) => {
      if (a.severity === 'critical' && b.severity !== 'critical') return -1
      if (b.severity === 'critical' && a.severity !== 'critical') return 1
      if (!a.acknowledged && b.acknowledged) return -1
      if (a.acknowledged && !b.acknowledged) return 1
      return b.timestamp - a.timestamp
    })
  }, [alerts, filter])

  const getSeverityStyles = useCallback((sev) => {
    if (sev === 'critical') return 'bg-red-950/20 border-red-500 text-red-400'
    if (sev === 'warning') return 'bg-amber-950/20 border-amber-500 text-amber-400'
    return 'bg-blue-950/20 border-blue-500 text-blue-400'
  }, [])

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-950 text-white min-h-screen animate-fade-in">
      <h2 className="text-base font-bold text-amber-400">Stadium Alerts</h2>

      {/* Filter Buttons */}
      <div className="flex gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-lg" role="radiogroup" aria-label="Alert filters">
        {['all', 'critical', 'warning', 'info'].map((sev) => (
          <button
            key={sev}
            onClick={() => setFilter(sev)}
            className={`flex-1 py-1.5 text-[10px] font-semibold rounded-md transition-all capitalize cursor-pointer ${
              filter === sev ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-2.5" aria-live="assertive">
        {filteredAlerts.length === 0 && (
          <div className="text-center text-xs text-slate-500 py-12">No active alerts.</div>
        )}
        {filteredAlerts.map((alert, idx) => (
          <div
            key={alert.id}
            role="listitem"
            aria-posinset={idx + 1}
            aria-setsize={filteredAlerts.length}
            className={`flex flex-col gap-2 p-3 border rounded-xl relative transition-all ${getSeverityStyles(
              alert.severity
            )} ${alert.acknowledged ? 'opacity-50' : ''}`}
          >
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider">{alert.severity}</span>
              <span className="text-[9px] text-slate-400">{new Date(alert.timestamp).toLocaleTimeString()}</span>
            </div>
            <p className="text-xs text-white leading-snug">{alert.message}</p>
            {!alert.acknowledged && (
              <button
                onClick={() => handleAcknowledge(alert.id)}
                className="self-end text-[9px] px-2 py-1 bg-slate-900 hover:bg-slate-850 text-slate-300 font-semibold border border-slate-800 rounded-md transition-all cursor-pointer"
              >
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

AlertsTab.propTypes = {}
AlertsTab.defaultProps = {}
