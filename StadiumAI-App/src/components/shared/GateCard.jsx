import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual gate control modules.
 * @param {Object} props - Component props
 * @param {Object} props.gate - Gate state object
 * @param {function} props.onToggle - Toggle callback
 * @returns {React.ReactElement} Gate Card component
 */
export const GateCardComponent = ({ gate, onToggle }) => {
  const isOpen = gate.status === 'open'

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between h-32 relative overflow-hidden animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-white">Gate {gate.id}</span>
          <div className="text-[10px] text-slate-500 mt-0.5">Zone {gate.zoneLink}</div>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
            isOpen
              ? 'bg-green-950 border border-green-500/30 text-green-400'
              : 'bg-red-950 border border-red-500/30 text-red-400'
          }`}
        >
          {gate.status}
        </span>
      </div>

      <div className="my-2">
        <div className="text-[10px] text-slate-400 font-medium">FLOW RATE</div>
        <div className="text-sm font-black text-white">{gate.flowRate} / min</div>
      </div>

      <button
        onClick={() => onToggle(gate)}
        className="w-full py-1.5 bg-slate-950 hover:bg-slate-855 border border-slate-800 text-[10px] font-bold rounded-lg transition-colors cursor-pointer"
      >
        Toggle Status
      </button>
    </div>
  )
}

GateCardComponent.propTypes = {
  gate: PropTypes.shape({
    id: PropTypes.number.isRequired,
    status: PropTypes.string.isRequired,
    flowRate: PropTypes.number.isRequired,
    zoneLink: PropTypes.string.isRequired
  }).isRequired,
  onToggle: PropTypes.func.isRequired
}

GateCardComponent.defaultProps = {}

export const GateCard = React.memo(GateCardComponent)
