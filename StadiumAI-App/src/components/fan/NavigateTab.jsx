import React, { useEffect, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { analytics, logEvent } from '../../config/firebase.js'
import { APP_CONFIG } from '../../config/appConfig.js'

/**
 * Fan Navigation and Heatmap View.
 * @returns {React.ReactElement} Navigation tab component
 */
export const NavigateTab = () => {
  const { t } = useTranslation()
  const { zones } = useVenue()
  const [avoidingHigh, setAvoidingHigh] = useState(false)

  useEffect(() => {
    try {
      if (analytics) {
        logEvent(analytics, 'navigate_tab_viewed', { userZone: 'C' })
      }
    } catch (e) {
      // Silent ignore in test
    }
  }, [])

  const getBgColor = useCallback((status) => {
    if (status === 'critical') return 'fill-red-600'
    if (status === 'high') return 'fill-amber-500'
    if (status === 'medium') return 'fill-yellow-400'
    return 'fill-green-500'
  }, [])

  const handleReroute = useCallback(() => {
    setAvoidingHigh((prev) => !prev)
  }, [])

  const routeText = avoidingHigh
    ? 'Enter Gate 4 → Corridor D → Level 2 → Block C (Alternative Route)'
    : 'Enter Gate 3 → Corridor B → Level 2 → Block C (Fastest Route)'

  const zonePaths = [
    { id: 'A', path: 'M 100,50 L 140,50 L 130,80 L 100,85 Z', x: 120, y: 70 },
    { id: 'B', path: 'M 140,50 L 180,80 L 155,100 L 130,80 Z', x: 150, y: 78 },
    { id: 'C', path: 'M 180,80 L 180,120 L 150,115 L 155,100 Z', x: 165, y: 100 },
    { id: 'D', path: 'M 180,120 L 140,150 L 130,120 L 150,115 Z', x: 150, y: 122 },
    { id: 'E', path: 'M 140,150 L 100,150 L 100,115 L 130,120 Z', x: 120, y: 130 },
    { id: 'F', path: 'M 100,150 L 60,120 L 70,115 L 100,115 Z', x: 80, y: 122 },
    { id: 'G', path: 'M 60,120 L 60,80 L 90,100 L 70,115 Z', x: 70, y: 100 },
    { id: 'H', path: 'M 60,80 L 100,50 L 100,85 L 90,100 Z', x: 80, y: 78 }
  ]

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-950 text-white min-h-screen">
      <h2 className="text-base font-bold text-amber-400">{t('navigate')}</h2>

      {/* SVG Heatmap */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex justify-center items-center shadow-md">
        <svg className="w-56 h-56" viewBox="0 0 240 200" aria-label="Stadium Heatmap" role="img">
          <circle cx="120" cy="100" r="30" className="fill-slate-950 stroke-slate-850 stroke-2" />
          {zonePaths.map((z) => {
            const data = zones[z.id] || { density: 0, status: 'low', trend: 'stable' }
            const isFan = z.id === 'C'
            const isCrit = data.density >= APP_CONFIG.CRITICAL_DENSITY_THRESHOLD
            return (
              <g key={z.id} className="cursor-pointer">
                <path
                  d={z.path}
                  className={`${getBgColor(data.status)} opacity-80 stroke-slate-950 stroke-2 transition-all ${
                    data.trend === 'rising' ? 'animate-pulse' : ''
                  } ${isFan ? 'stroke-amber-400 stroke-4' : ''}`}
                />
                <text
                  x={z.x}
                  y={z.y}
                  className="fill-slate-950 text-[10px] font-black text-center select-none"
                  textAnchor="middle"
                >
                  {z.id} {isCrit ? '⚠️' : ''}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Route Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="text-xs text-slate-400 font-bold mb-2">YOUR ROUTE TO BLOCK C</div>
        <p className="text-xs text-white leading-relaxed mb-3">{routeText}</p>
        <button
          onClick={handleReroute}
          className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg transition-colors"
        >
          {avoidingHigh ? 'Use Fastest Route' : 'Reroute Me'}
        </button>
      </div>

      {/* Facilities Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs">
        <div className="text-slate-400 font-bold mb-2">NEAREST FACILITIES FROM ZONE C</div>
        <div className="grid grid-cols-2 gap-2 text-slate-300">
          <div>🍔 Stadium Bites (50m)</div>
          <div>🚽 Restrooms - Corridor B (30m)</div>
          <div>➕ First Aid - Zone D (120m)</div>
          <div>🚪 Exit Gate 3 (40m)</div>
        </div>
      </div>
    </div>
  )
}

NavigateTab.propTypes = {}
NavigateTab.defaultProps = {}
