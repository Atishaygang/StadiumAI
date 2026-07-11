import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual zone status details.
 * @param {Object} props - Component props
 * @param {string} props.id - Zone identifier
 * @param {number} props.density - Zone occupancy percentage
 * @param {string} props.status - Severity tag (low, medium, high, critical)
 * @returns {React.ReactElement} Zone Card component
 */
export const ZoneCardComponent = ({ id, density, status }) => {
  const isCritical = status === 'critical'

  return (
    <div
      className={`p-4 bg-slate-900 border rounded-2xl flex justify-between items-center transition-all ${
        isCritical ? 'border-red-500 bg-red-950/10' : 'border-slate-800'
      }`}
    >
      <div>
        <h4 className="text-sm font-bold text-white">Zone {id}</h4>
        <p className="text-xs text-slate-400 mt-1">
          Status:{' '}
          <span className={isCritical ? 'text-red-500 font-bold' : 'text-slate-300'}>
            {status}
          </span>
        </p>
      </div>
      <div className="text-right">
        <span className={`text-sm font-black ${isCritical ? 'text-red-500 animate-pulse' : 'text-slate-200'}`}>
          {density}%
        </span>
      </div>
    </div>
  )
}

ZoneCardComponent.propTypes = {
  id: PropTypes.string.isRequired,
  density: PropTypes.number.isRequired,
  status: PropTypes.string.isRequired
}

ZoneCardComponent.defaultProps = {}

export const ZoneCard = React.memo(ZoneCardComponent)
