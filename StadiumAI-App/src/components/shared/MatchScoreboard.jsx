import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders the live simulated match scoreboard.
 * @param {Object} props - Component props
 * @param {string} props.team1 - First team name
 * @param {string} props.team2 - Second team name
 * @param {string} props.score1 - First team score
 * @param {string} props.score2 - Second team score
 * @param {number} props.minute - Match minutes count
 * @param {string} props.phase - Match half or penalties stage
 * @returns {React.ReactElement} Match Scoreboard component
 */
export const MatchScoreboardComponent = ({ team1, team2, score1, score2, minute, phase }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center shadow-lg relative overflow-hidden">
      <div className="text-xs text-amber-500 font-bold uppercase tracking-wider mb-2">Live Match</div>
      <div className="flex justify-center items-center gap-6 text-xl font-bold">
        <span className="w-24 text-right truncate text-white">{team1}</span>
        <span className="bg-slate-850 px-3 py-1 rounded-lg text-amber-400 font-mono tracking-widest">
          {score1} - {score2}
        </span>
        <span className="w-24 text-left truncate text-white">{team2}</span>
      </div>
      <div className="text-sm text-slate-400 mt-2 font-medium">
        {phase} · {minute}&apos;
      </div>
    </div>
  )
}

MatchScoreboardComponent.propTypes = {
  team1: PropTypes.string.isRequired,
  team2: PropTypes.string.isRequired,
  score1: PropTypes.string.isRequired,
  score2: PropTypes.string.isRequired,
  minute: PropTypes.number.isRequired,
  phase: PropTypes.string.isRequired
}

MatchScoreboardComponent.defaultProps = {}

export const MatchScoreboard = React.memo(MatchScoreboardComponent)
