import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders the brand tag badge for Gemini features.
 * @param {Object} props - Component props
 * @param {string} [props.label] - Tag label description
 * @returns {React.ReactElement} Gemini Badge component
 */
export const GeminiBadgeComponent = ({ label }) => {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400 select-none">
      <span>✨</span> <span>{label}</span>
    </span>
  )
}

GeminiBadgeComponent.propTypes = {
  label: PropTypes.string
}

GeminiBadgeComponent.defaultProps = {
  label: 'Powered by Gemini AI'
}

export const GeminiBadge = React.memo(GeminiBadgeComponent)
