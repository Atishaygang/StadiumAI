import React from 'react'

/**
 * Browsable view of participating teams in simulated World Cup.
 * @returns {React.ReactElement} TeamExplorer component
 */
export const TeamExplorer = () => {
  const groups = [
    { name: 'Group A', teams: ['🇺🇸 USA', '🇲🇽 Mexico', '🇨🇦 Canada', '🇲🇦 Morocco'] },
    { name: 'Group B', teams: ['🇦🇷 Argentina', '🇫🇷 France', '🇵🇹 Portugal', '🇪🇸 Spain'] },
    { name: 'Group C', teams: ['🇩🇪 Germany', '🏴󠁧󠁢󠁥󠁮󠁧󠁿 England', '🇧🇷 Brazil'] }
  ]

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
      <h3 className="text-xs font-black text-amber-400 tracking-wider">🚩 Teams & Group Explorer</h3>
      <div className="grid grid-cols-1 gap-2.5">
        {groups.map((g, idx) => (
          <div key={idx} className="p-3 bg-slate-950 border border-slate-855 rounded-xl space-y-1.5 text-xs">
            <div className="font-bold text-slate-400">{g.name}</div>
            <div className="flex gap-2 flex-wrap">
              {g.teams.map((t, tIdx) => (
                <span
                  key={tIdx}
                  className="bg-slate-900 px-2 py-1 rounded-md text-[10px] text-white border border-slate-800"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

TeamExplorer.propTypes = {}
TeamExplorer.defaultProps = {}
