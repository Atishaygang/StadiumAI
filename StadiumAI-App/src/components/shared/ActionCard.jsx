import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual buttons that award fans eco-points for taking actions.
 * @param {Object} props - Component props
 * @param {string} props.text - Action button description
 * @param {number} props.pts - Points rewarded
 * @param {function} props.onClick - Click callback
 * @returns {React.ReactElement} Action Card component
 */
export const ActionCardComponent = ({ text, pts, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center py-2.5 px-3 bg-slate-950 border border-slate-800 hover:border-green-500/30 rounded-xl text-left text-xs transition-colors cursor-pointer"
    >
      <span className="text-slate-200">{text}</span>
      <span className="font-bold text-green-400">+{pts} pts</span>
    </button>
  )
}

ActionCardComponent.propTypes = {
  text: PropTypes.string.isRequired,
  pts: PropTypes.number.isRequired,
  onClick: PropTypes.func.isRequired
}

ActionCardComponent.defaultProps = {}

export const ActionCard = React.memo(ActionCardComponent)
