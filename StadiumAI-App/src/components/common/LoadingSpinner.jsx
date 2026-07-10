import React from 'react'
import PropTypes from 'prop-types'

/**
 * Standard accessible loading spinner.
 * @param {Object} props - Component properties
 * @param {string} [props.size] - Tailwind size class (e.g. 'w-8 h-8')
 * @returns {React.ReactElement} Loading Spinner component
 */
export const LoadingSpinner = ({ size }) => {
  return (
    <div className="flex items-center justify-center p-4" role="status" aria-label="Loading">
      <svg
        className={`animate-spin text-amber-500 ${size}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}

LoadingSpinner.propTypes = {
  size: PropTypes.string
}

LoadingSpinner.defaultProps = {
  size: 'w-8 h-8'
}
