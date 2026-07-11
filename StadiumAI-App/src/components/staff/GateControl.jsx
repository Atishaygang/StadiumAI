import React, { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { analytics, logEvent } from '../../config/firebase.js'
import { GateCard } from '../shared/GateCard.jsx'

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
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors border border-red-500/20 shadow-lg cursor-pointer"
        >
          🚨 Emergency Close All
        </button>
      </div>

      {/* Grid of 12 Gate Cards */}
      <div className="grid grid-cols-4 gap-4">
        {gates.map((g) => (
          <GateCard key={g.id} gate={g} onToggle={handleToggle} />
        ))}
      </div>
    </div>
  )
}

GateControl.propTypes = {}
GateControl.defaultProps = {}
