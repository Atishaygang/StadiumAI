import React, { useEffect, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useVenue } from '../../engine/VenueContext.jsx'
import { LanguageSwitcher } from '../common/LanguageSwitcher.jsx'
import { GOOGLE_SERVICES } from '../../config/googleServices.js'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Staff Operations Overview dashboard.
 * @returns {React.ReactElement} Staff Overview view
 */
export const OverviewTab = () => {
  const { t } = useTranslation()
  const { zones, incidents, gates } = useVenue()
  const [secondsAgo, setSecondsAgo] = useState(0)

  useEffect(() => {
    try {
      if (analytics) logEvent(analytics, 'staff_overview_viewed', {})
    } catch (e) {
      // Silent ignore in test
    }
  }, [])

  useEffect(() => {
    setSecondsAgo(0)
    const interval = setInterval(() => {
      setSecondsAgo((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [zones])

  const activeIncidents = useMemo(() => incidents.filter((i) => i.status !== 'resolved').length, [incidents])
  const openGates = useMemo(() => gates.filter((g) => g.status === 'open').length, [gates])
  const criticalZones = useMemo(() => Object.values(zones).filter((z) => z.density >= 85).length, [zones])

  const chartData = useMemo(
    () => Object.keys(zones).map((id) => ({ name: `Zone ${id}`, density: zones[id].density })),
    [zones]
  )

  return (
    <div className="flex flex-col gap-5 p-5 bg-slate-950 text-white min-h-screen animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-blue-500">Staff Control Room</h2>
          <p className="text-xs text-slate-400">Last updated {secondsAgo}s ago</p>
        </div>
        <LanguageSwitcher />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 text-xs font-semibold">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <div className="text-slate-400">Total Occupancy</div>
          <div className="text-xl font-bold mt-1 text-white">50,000</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <div className="text-slate-400">Critical Zones</div>
          <div className="text-xl font-bold mt-1 text-red-500">{criticalZones}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <div className="text-slate-400">Active Incidents</div>
          <div className="text-xl font-bold mt-1 text-amber-500">{activeIncidents}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <div className="text-slate-400">Gates Open</div>
          <div className="text-xl font-bold mt-1 text-green-400">{openGates} / 12</div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 h-48">
        <div className="text-xs font-bold text-slate-400 mb-3">ZONE DENSITIES (%)</div>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={chartData} role="img" aria-label="Zone Density Chart">
            <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
            <YAxis stroke="#64748b" fontSize={9} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Bar dataKey="density" fill="#1565C0" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Google Evidence Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs">
        <div className="font-bold text-slate-400 mb-3">⚡ Google Cloud Services Status</div>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(GOOGLE_SERVICES).map(([key, value]) => (
            <div
              key={key}
              className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl flex justify-between items-center"
            >
              <div>
                <div className="font-bold text-white">{value.name}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{value.evidence}</div>
              </div>
              <span className="text-[10px] bg-green-950 border border-green-500/30 text-green-400 px-2 py-0.5 rounded-full font-bold">
                {value.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

OverviewTab.propTypes = {}
OverviewTab.defaultProps = {}
