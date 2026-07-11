import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual chat message speech bubbles.
 * @param {Object} props - Component props
 * @param {Object} props.message - Message item object
 * @returns {React.ReactElement} Chat Bubble component
 */
export const ChatBubbleComponent = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs ${
          isUser
            ? 'bg-amber-500 text-slate-950 rounded-tr-none'
            : 'bg-slate-900 border border-slate-850 rounded-tl-none text-slate-200'
        }`}
      >
        {message.text || <span className="animate-pulse">Typing...</span>}
      </div>
    </div>
  )
}

ChatBubbleComponent.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired
  }).isRequired
}

ChatBubbleComponent.defaultProps = {}

export const ChatBubble = React.memo(ChatBubbleComponent)
