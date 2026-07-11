import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual sustainability targets and status bars.
 * @param {Object} props - Component props
 * @param {string} props.title - Metric title
 * @param {number} props.value - Current calculated metric
 * @param {number} props.target - Target limit
 * @param {string} props.unit - Value unit (e.g. kg, %, T)
 * @returns {React.ReactElement} Sustainability Card component
 */
export const SustainabilityCardComponent = ({ title, value, target, unit }) => {
  const percentage = Math.min(100, Math.round((value / target) * 100))

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 animate-fade-in">
      <div className="flex justify-between text-xs text-slate-400">
        <span>
          {title} (Goal: {target}
          {unit})
        </span>
        <span className="font-bold text-white">
          {value}
          {unit}
        </span>
      </div>
      <div className="w-full bg-slate-950 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

SustainabilityCardComponent.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  target: PropTypes.number.isRequired,
  unit: PropTypes.string.isRequired
}

SustainabilityCardComponent.defaultProps = {}

export const SustainabilityCard = React.memo(SustainabilityCardComponent)
