import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { useVenue } from '../../engine/VenueContext.jsx'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Green Sustainability Fan Tab.
 * @returns {React.ReactElement} Sustainability tab component
 */
export const GreenTab = () => {
  const { t } = useTranslation()
  const { sustainability, ecoScore, addEcoPoints } = useVenue()

  const handleAction = useCallback(
    (actionName, points) => {
      addEcoPoints(points)
      try {
        if (analytics) {
          logEvent(analytics, 'green_action_taken', { action: actionName, points })
        }
      } catch (e) {
        // Silent ignore in test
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
    { text: 'I used a reusable bottle', pts: 5, key: 'bottle' },
    { text: 'I recycled my waste', pts: 8, key: 'recycle' }
  ]

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-950 text-white min-h-screen">
      <h2 className="text-base font-bold text-amber-400">{t('sustainability')}</h2>

      {/* Fan Eco Score */}
      <div className="bg-slate-900 border border-green-500/20 rounded-2xl p-4 shadow-sm animate-fade-in">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-xs text-slate-400">YOUR ECO POINTS</div>
            <div className="text-2xl font-black text-green-400 mt-1">{ecoScore} pts</div>
          </div>
          <span className="text-2xl">🌱</span>
        </div>
      </div>

      {/* Metrics List */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
          <div className="text-slate-400">Waste Collected</div>
          <div className="text-sm font-bold mt-1 text-white">{sustainability.wasteCollectedKg} kg</div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
          <div className="text-slate-400">Plastic Recycled</div>
          <div className="text-sm font-bold mt-1 text-white">{sustainability.plasticBottlesRecycled} pcs</div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 h-32">
        <div className="text-[10px] text-slate-400 font-bold mb-1.5">RECYCLING HISTORY (BOTTLES)</div>
        <ResponsiveContainer width="100%" height="80%">
          <AreaChart data={chartData} role="img" aria-label="Recycling History Chart">
            <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
            <YAxis stroke="#64748b" fontSize={9} hide />
            <Area type="monotone" dataKey="bottles" stroke="#00C853" fill="rgba(0, 200, 83, 0.15)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Eco Actions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="text-xs text-slate-400 font-bold mb-2">TAKE ACTION & EARN POINTS</div>
        <div className="space-y-2">
          {actions.map((act) => (
            <button
              key={act.key}
              onClick={() => handleAction(act.text, act.pts)}
              className="w-full flex justify-between items-center py-2 px-3 bg-slate-950 border border-slate-800/80 hover:border-green-500/30 rounded-xl text-left text-xs transition-colors cursor-pointer"
            >
              <span>{act.text}</span>
              <span className="font-bold text-green-400">+{act.pts} pts</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

GreenTab.propTypes = {}
GreenTab.defaultProps = {}
