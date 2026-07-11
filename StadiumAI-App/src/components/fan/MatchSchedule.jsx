import React from 'react'

/**
 * Renders the simulated FIFA World Cup 2026 match schedule.
 * @returns {React.ReactElement} MatchSchedule component
 */
export const MatchSchedule = () => {
  const matches = [
    { date: 'June 12, 2026', teams: '🇺🇸 USA vs 🇩🇪 Germany', venue: 'MetLife Stadium, New Jersey' },
    { date: 'June 13, 2026', teams: '🇲🇽 Mexico vs 🇪🇸 Spain', venue: 'Estadio Azteca, Mexico City' },
    { date: 'June 14, 2026', teams: '🇨🇦 Canada vs 🇲🇦 Morocco', venue: 'BC Place, Vancouver' },
    { date: 'June 15, 2026', teams: '🇦🇷 Argentina vs 🇵🇹 Portugal', venue: 'SoFi Stadium, Los Angeles' }
  ]

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
      <h3 className="text-xs font-black text-amber-400 tracking-wider">🏆 Simulated FIFA 2026 Schedule</h3>
      <div className="space-y-2.5">
        {matches.map((m, idx) => (
          <div
            key={idx}
            className="p-3 bg-slate-950 border border-slate-850 rounded-xl flex justify-between items-center text-xs"
          >
            <div>
              <div className="font-bold text-white">{m.teams}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{m.venue}</div>
            </div>
            <div className="text-right text-[10px] font-bold text-amber-500">{m.date}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

MatchSchedule.propTypes = {}
MatchSchedule.defaultProps = {}
