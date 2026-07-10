import React, { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Staff Gate Control interface.
 * @returns {React.ReactElement} Gate Control view
 */
export const GateControl = () => {
  const { t } = useTranslation()
  const { gates, toggleGate, emergencyCloseAll } = useVenue()

  const handleToggle = useCallback(
    (gate) => {
      const confirmMsg = `Are you sure you want to ${gate.status === 'open' ? 'CLOSE' : 'OPEN'} Gate ${gate.id}?`
      if (window.confirm(confirmMsg)) {
        const nextStatus = gate.status === 'open' ? 'closed' : 'open'
        toggleGate(gate.id)
        try {
          if (analytics) logEvent(analytics, 'gate_toggled', { gateId: gate.id, newStatus: nextStatus })
        } catch (e) {
          // Log event failed silently
        }
      }
    },
    [toggleGate]
  )

  const handleEmergencyClose = useCallback(() => {
    if (window.confirm('CRITICAL: Are you sure you want to close ALL gates?')) {
      if (window.confirm('WARNING: Confirming again. This will close all stadium gates immediately!')) {
        emergencyCloseAll()

        try {
          if (window.speechSynthesis) {
            window.speechSynthesis.cancel()
            const utterance = new SpeechSynthesisUtterance(
              'Emergency protocol activated. All stadium gates are closing immediately.'
            )
            window.speechSynthesis.speak(utterance)
          }
          if (analytics) logEvent(analytics, 'emergency_gates_closed', {})
        } catch (e) {
          // Speak or log failed silently
        }
      }
    }
  }, [emergencyCloseAll])

  return (
    <div className="flex flex-col gap-5 p-5 bg-slate-950 text-white min-h-screen text-xs animate-fade-in">
      <div className="flex justify-between items-center pb-3 border-b border-slate-800">
        <h2 className="text-lg font-bold text-blue-500">Stadium Gate Control</h2>
        <button
          onClick={handleEmergencyClose}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors border border-red-500/20 shadow-lg cursor-pointer animate-pulse"
        >
          🚨 Emergency Close All
        </button>
      </div>

      {/* Grid of 12 Gate Cards */}
      <div className="grid grid-cols-4 gap-4">
        {gates.map((g) => (
          <div
            key={g.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between h-32 relative overflow-hidden"
          >
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-white">Gate {g.id}</span>
                <div className="text-[10px] text-slate-500 mt-0.5">Zone {g.zoneLink}</div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  g.status === 'open'
                    ? 'bg-green-950 border border-green-500/30 text-green-400'
                    : 'bg-red-950 border border-red-500/30 text-red-400'
                }`}
              >
                {g.status}
              </span>
            </div>

            <div className="my-2.5">
              <div className="text-[10px] text-slate-400 font-medium">FLOW RATE</div>
              <div className="text-sm font-black text-white">{g.flowRate} / min</div>
            </div>

            <button
              onClick={() => handleToggle(g)}
              className="w-full py-1.5 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-[10px] font-bold rounded-lg transition-colors cursor-pointer"
            >
              Toggle Status
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

GateControl.propTypes = {}
GateControl.defaultProps = {}
