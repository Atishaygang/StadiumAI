import React, { useEffect, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Fan Transport Portal View with Google Maps and schedules.
 * @returns {React.ReactElement} Transport tab component
 */
export const TransportTab = () => {
  const { t } = useTranslation()
  const { zones } = useVenue()
  const [mapType, setMapType] = useState('stadium')

  useEffect(() => {
    try {
      if (analytics) {
        logEvent(analytics, 'transport_tab_viewed', {})
      }
    } catch (e) {
      // Silent ignore in test
    }
  }, [])

  const handleMapChange = useCallback((type) => {
    setMapType(type)
  }, [])

  const mapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'mock_key'
  const trainCrowd = zones.B?.density || 45
  const busCrowd = zones.G?.density || 25

  const routes = [
    { type: '🚆 Train / Rail Link', time: '18 min', crowd: trainCrowd, status: trainCrowd > 70 ? 'Busy' : 'Normal' },
    { type: '🚌 Express Shuttle Bus', time: '25 min', crowd: busCrowd, status: busCrowd > 70 ? 'Busy' : 'Normal' },
    { type: '🚗 Parking Lot E & F', time: '5 min walk', crowd: 50, status: 'Normal' }
  ]

  const getMapQuery = () => {
    if (mapType === 'transit') return 'Secaucus+Junction+NJ'
    if (mapType === 'parking') return 'MetLife+Stadium+Parking+Lot+NJ'
    return 'MetLife+Stadium+NJ'
  }

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-950 text-white min-h-screen">
      <h2 className="text-base font-bold text-amber-400">{t('transport')}</h2>

      {/* Map Selector */}
      <div className="flex gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-lg">
        {['stadium', 'transit', 'parking'].map((type) => (
          <button
            key={type}
            onClick={() => handleMapChange(type)}
            className={`flex-1 py-1.5 text-[10px] font-semibold rounded-md transition-all capitalize ${
              mapType === type ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Map Embed */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-md">
        <iframe
          src={`https://www.google.com/maps/embed/v1/place?key=${mapsKey}&q=${getMapQuery()}&zoom=14`}
          width="100%"
          height="180"
          style={{ border: 0, borderRadius: '12px' }}
          loading="lazy"
          allowFullScreen
          title={`${mapType} location map`}
          aria-label={`Map showing ${mapType}`}
        />
      </div>

      {/* Transit Options */}
      <div className="space-y-2.5">
        {routes.map((r, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-slate-900 border border-slate-800 rounded-2xl p-3.5 shadow-sm"
          >
            <div>
              <div className="text-xs font-bold text-white">{r.type}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Crowd Level: {r.crowd}% ({r.status})
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-amber-400">{r.time}</div>
              <div className="text-[9px] text-slate-500 mt-0.5">Est. Time</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

TransportTab.propTypes = {}
TransportTab.defaultProps = {}
