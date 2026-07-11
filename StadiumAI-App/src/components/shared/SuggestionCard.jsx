import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders staff deployment suggestion items with AI confidence scoring.
 * @param {Object} props - Component props
 * @param {Object} props.suggestion - Suggestion payload
 * @param {function} props.onAccept - Accept callback
 * @returns {React.ReactElement} Suggestion Card component
 */
export const SuggestionCardComponent = ({ suggestion, onAccept }) => {
  return (
    <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2 animate-fade-in">
      <div className="flex justify-between items-center text-[10px] font-bold">
        <span className="text-blue-400 uppercase">{suggestion.type.replace('_', ' ')}</span>
        <span className="text-green-400">🧠 {suggestion.confidence}% Confidence (AI Insight)</span>
      </div>
      <p className="text-slate-300 leading-snug">{suggestion.message}</p>
      <div className="flex gap-2">
        <button
          onClick={() => onAccept(suggestion)}
          className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors cursor-pointer text-[10px]"
        >
          Accept Recommendation
        </button>
      </div>
    </div>
  )
}

SuggestionCardComponent.propTypes = {
  suggestion: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    confidence: PropTypes.number.isRequired,
    action: PropTypes.string.isRequired
  }).isRequired,
  onAccept: PropTypes.func.isRequired
}

SuggestionCardComponent.defaultProps = {}

export const SuggestionCard = React.memo(SuggestionCardComponent)
