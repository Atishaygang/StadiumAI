import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual incident queues.
 * @param {Object} props - Component props
 * @param {Object} props.incident - Incident payload
 * @param {boolean} props.isSelected - Current selection indicator
 * @param {function} props.onClick - Click callback
 * @returns {React.ReactElement} Incident Row component
 */
export const IncidentRowComponent = ({ incident, isSelected, onClick }) => {
  const isResolved = incident.status === 'resolved'

  return (
    <button
      onClick={() => onClick(incident)}
      className={`w-full flex justify-between items-center p-3 bg-slate-950 border rounded-xl hover:border-blue-500/30 transition-all cursor-pointer ${
        isSelected ? 'border-blue-500' : 'border-slate-850'
      }`}
    >
      <div className="text-left">
        <div className="font-bold text-white uppercase">
          {incident.type} · Zone {incident.zoneId}
        </div>
        <div className="text-[10px] text-slate-500 mt-0.5">{incident.description}</div>
      </div>
      <span
        className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
          isResolved
            ? 'bg-green-950 border border-green-500/30 text-green-400'
            : 'bg-amber-950 border border-amber-500/30 text-amber-400'
        }`}
      >
        {incident.status}
      </span>
    </button>
  )
}

IncidentRowComponent.propTypes = {
  incident: PropTypes.shape({
    id: PropTypes.string.isRequired,
    zoneId: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired
  }).isRequired,
  isSelected: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired
}

IncidentRowComponent.defaultProps = {}

export const IncidentRow = React.memo(IncidentRowComponent)
