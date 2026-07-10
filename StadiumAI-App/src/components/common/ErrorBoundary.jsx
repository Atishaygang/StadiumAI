import React from 'react'
import PropTypes from 'prop-types'
import { logError } from '../../utils/logger.js'

/**
 * ErrorBoundary class component to catch and display UI errors.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError = () => {
    return { hasError: true }
  }

  componentDidCatch = (error, errorInfo) => {
    logError('ErrorBoundary caught an error:', error, errorInfo)
  }

  render = () => {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex flex-col items-center justify-center p-6 text-center bg-red-950/20 border border-red-500 rounded-xl max-w-md mx-auto my-12"
        >
          <h2 className="text-xl font-bold text-red-500 mb-2">Something went wrong</h2>
          <p className="text-gray-400 text-sm mb-4">Please try refreshing the page or navigating back.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium text-sm"
          >
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired
}

ErrorBoundary.defaultProps = {}
