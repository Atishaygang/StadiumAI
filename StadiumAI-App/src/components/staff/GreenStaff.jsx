import React, { useState, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { useVenue } from '../../engine/VenueContext.jsx'
import { APP_CONFIG } from '../../config/appConfig.js'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Staff Sustainability Control Panel.
 * @returns {React.ReactElement} Green Staff view
 */
export const GreenStaff = () => {
  const { t } = useTranslation()
  const { sustainability } = useVenue()

  const handleExport = useCallback(() => {
    try {
      const dataStr = JSON.stringify(sustainability, null, 2)
      const blob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `sustainability_report_${Date.now()}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      if (analytics) logEvent(analytics, 'sustainability_report_exported', {})
    } catch (e) {
      // Export failed silently
    }
  }, [sustainability])

  const chartData = useMemo(
    () => [
      {
        name: 'Renewable energy %',
        current: sustainability.renewableEnergyPercent,
        target: APP_CONFIG.SUSTAINABILITY_GOALS.RENEWABLE_ENERGY_PERCENT
      },
      { name: 'Waste Reduction %', current: 20, target: APP_CONFIG.SUSTAINABILITY_GOALS.WASTE_REDUCTION_PERCENT }
    ],
    [sustainability.renewableEnergyPercent]
  )

  return (
    <div className="flex flex-col gap-5 p-5 bg-slate-950 text-white min-h-screen text-xs animate-fade-in">
      <div className="flex justify-between items-center pb-3 border-b border-slate-800">
        <h2 className="text-lg font-bold text-blue-500">Green & Sustainability Operations</h2>
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors border border-blue-500/20 shadow-lg cursor-pointer"
        >
          Export Report (JSON)
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Goals Progress */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h3 className="text-xs font-bold text-blue-400">Goals & Targets Comparison</h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Renewable Energy (Goal: {APP_CONFIG.SUSTAINABILITY_GOALS.RENEWABLE_ENERGY_PERCENT}%)</span>
                <span className="font-bold text-white">{sustainability.renewableEnergyPercent}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${sustainability.renewableEnergyPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Carbon Offset (Goal: {APP_CONFIG.SUSTAINABILITY_GOALS.CARBON_OFFSET_TONNES} Tonnes)</span>
                <span className="font-bold text-white">{sustainability.carbonOffsetTonnes} T</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${Math.min(
                      100,
                      (sustainability.carbonOffsetTonnes / APP_CONFIG.SUSTAINABILITY_GOALS.CARBON_OFFSET_TONNES) * 100
                    )}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 h-48">
          <h3 className="text-xs font-bold text-blue-400 mb-3">Goal Metrics Chart</h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={chartData} role="img" aria-label="Goal Metrics comparison chart">
              <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
              <YAxis stroke="#64748b" fontSize={9} />
              <Bar dataKey="current" fill="#00C853" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="#1565C0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

GreenStaff.propTypes = {}
GreenStaff.defaultProps = {}
