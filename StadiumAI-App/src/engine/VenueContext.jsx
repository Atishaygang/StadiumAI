import React, { createContext, useContext, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useVenueState } from './useVenueState.js'
import { generateSuggestions } from './suggestionEngine.js'

const VenueContext = createContext(null)

/**
 * Context provider that wraps components requiring venue state.
 * @param {Object} props - Component properties
 * @param {React.ReactNode} props.children - React child elements
 * @returns {React.ReactElement} The Context Provider element
 */
export const VenueProvider = ({ children }) => {
  const state = useVenueState()
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    setSuggestions(generateSuggestions(state.zones, state.gates))
  }, [state.zones, state.gates])

  return (
    <VenueContext.Provider value={{ ...state, suggestions }}>
      {children}
    </VenueContext.Provider>
  )
}

VenueProvider.propTypes = {
  children: PropTypes.node.isRequired
}

VenueProvider.defaultProps = {}

/**
 * Hook to access venue simulation data.
 * @returns {Object} Venue states and modifiers
 */
export const useVenue = () => {
  const context = useContext(VenueContext)
  if (!context) {
    throw new Error('useVenue must be used within a VenueProvider')
  }
  return context
}
