import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './i18n/index.js'
import { VenueProvider } from './engine/VenueContext.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <VenueProvider>
      <App />
    </VenueProvider>
  </React.StrictMode>
)
