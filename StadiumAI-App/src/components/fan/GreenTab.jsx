import React, { useState, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { useVenue } from '../../engine/VenueContext.jsx'
import { useGemini } from '../../hooks/useGemini.js'
import { analytics, logEvent } from '../../config/firebase.js'
import { SustainabilityCard } from '../shared/SustainabilityCard.jsx'
import { ActionCard } from '../shared/ActionCard.jsx'
import { GeminiBadge } from '../shared/GeminiBadge.jsx'

/**
 * Green Sustainability Fan Tab.
 * @returns {React.ReactElement} Sustainability tab component
 */
export const GreenTab = () => {
  const { t } = useTranslation()
  const { sustainability, ecoScore, addEcoPoints } = useVenue()
  const [showEcoAI, setShowEcoAI] = useState(false)
  const { messages, isStreaming, sendMessage } = useGemini('eco')
  const [ecoInput, setEcoInput] = useState('')

  const handleAction = useCallback(
    (actionName, points) => {
      addEcoPoints(points)
      try {
        if (analytics) logEvent(analytics, 'green_action_taken', { action: actionName, points })
      } catch (e) {
        // Log event failed silently
      }
    },
    [addEcoPoints]
  )

  const chartData = useMemo(
    () => [
      { name: '12:00', bottles: 500, waste: 30 },
      { name: '14:00', bottles: 1200, waste: 65 },
      { name: '16:00', bottles: 1800, waste: 90 },
      { name: '18:00', bottles: sustainability.plasticBottlesRecycled, waste: sustainability.wasteCollectedKg }
    ],
    [sustainability.plasticBottlesRecycled, sustainability.wasteCollectedKg]
  )

  const actions = [
    { text: 'I used public transport', pts: 10, key: 'transit' },
    { text: 'I used a reusable bottle', pts: 5, key: 'bottle' }
  ]

  const handleSendEco = useCallback(() => {
    if (!ecoInput.trim()) return
    sendMessage(ecoInput)
    setEcoInput('')
  }, [ecoInput, sendMessage])

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-950 text-white min-h-screen text-xs">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-bold text-amber-400">{t('sustainability')}</h2>
        <button
          onClick={() => setShowEcoAI((p) => !p)}
          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors cursor-pointer"
        >
          {showEcoAI ? 'Show Metrics' : '🌱 Ask EcoAI'}
        </button>
      </div>

      {showEcoAI ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 h-80">
          <div className="flex justify-between items-center pb-2 border-b border-slate-850">
            <h3 className="font-bold text-green-400">EcoAI Expert Chat</h3>
            <GeminiBadge label="EcoAI" />
          </div>
          <div className="flex-1 overflow-y-auto space-y-2">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-2 rounded-lg ${
                  m.role === 'user' ? 'bg-green-600 text-white self-end ml-12' : 'bg-slate-950 text-slate-300 mr-12'
                }`}
              >
                {m.text || <span className="animate-pulse">Thinking...</span>}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={ecoInput}
              onChange={(e) => setEcoInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendEco()}
              placeholder="Ask about carbon, recycling, energy..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
            />
            <button
              onClick={handleSendEco}
              disabled={isStreaming}
              className="bg-green-600 px-3 rounded-lg font-bold cursor-pointer"
            >
              Ask
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-3.5 bg-green-950/20 border border-green-500/30 rounded-xl text-green-200">
            💡 <span className="font-bold text-green-400">EcoAI Insight:</span> Recycle plastic cups in Zone C to get
            eco points!
          </div>

          <SustainabilityCard title="Waste Collected" value={sustainability.wasteCollectedKg} target={300} unit="kg" />

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 h-28">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
                <YAxis stroke="#64748b" fontSize={9} hide />
                <Area type="monotone" dataKey="bottles" stroke="#00C853" fill="rgba(0, 200, 83, 0.15)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {actions.map((act) => (
              <ActionCard key={act.key} text={act.text} pts={act.pts} onClick={() => handleAction(act.text, act.pts)} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

GreenTab.propTypes = {}
GreenTab.defaultProps = {}
