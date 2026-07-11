import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useVenue } from './engine/VenueContext.jsx'
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx'
import { LanguageSwitcher } from './components/common/LanguageSwitcher.jsx'
import { ROUTES } from './constants/routes.js'

const FanPortal = lazy(() => import('./components/fan/FanPortal.jsx').then((m) => ({ default: m.FanPortal })))
const StaffPortal = lazy(() => import('./components/staff/StaffPortal.jsx').then((m) => ({ default: m.StaffPortal })))

/**
 * Landing Page view for FIFA World Cup 2026.
 * @returns {React.ReactElement} Landing Page
 */
const LandingPage = () => {
  const { t } = useTranslation()
  const { match } = useVenue()

  const cities =
    'New York · Los Angeles · Dallas · Miami · Seattle · Boston · San Francisco · Kansas City · Houston · Philadelphia · Atlanta · Vancouver · Toronto · Mexico City · Guadalajara · Monterrey'

  return (
    <div className="min-h-screen bg-[#0a0a14] relative overflow-hidden flex flex-col justify-between p-6">
      <div className="absolute top-1/4 left-1/2 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-3xl floating-ball" />
      <div className="absolute bottom-1/4 right-1/2 w-[200px] h-[200px] bg-blue-500/5 rounded-full blur-3xl floating-ball" />

      {/* Top Ticker */}
      <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-xl p-2.5 flex justify-between items-center text-xs z-10">
        <span className="flex items-center gap-1.5 font-bold text-green-400">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> {t('firebaseLive')}
        </span>
        <span className="font-semibold text-slate-300 animate-pulse">
          🏆 FIFA World Cup 2026: {match.team1} {match.score1} - {match.score2} {match.team2} ({match.minute}&apos;)
        </span>
        <LanguageSwitcher />
      </div>

      {/* Main Brand */}
      <div className="text-center my-auto space-y-5 z-10">
        <div className="text-4xl floating-ball">🧠⚽</div>
        <h1 className="text-4xl font-black tracking-tight text-white uppercase">FIFA World Cup 2026</h1>
        <h2 className="text-md font-bold text-amber-400">
          {t('appName')} — {t('tagline')}
        </h2>

        {/* Host Cities List */}
        <p className="text-[9px] text-slate-500 max-w-lg mx-auto leading-relaxed border-y border-slate-900 py-2.5 px-4 select-none">
          📍 Host Cities: {cities}
        </p>

        {/* Portals Cards */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-2">
          <Link
            to={ROUTES.FAN}
            className="flex flex-col items-center gap-3 p-5 bg-slate-900 hover:bg-slate-850 border border-amber-500/20 rounded-2xl transition-all scale-100 hover:scale-[1.02] cursor-pointer"
          >
            <span className="text-3xl">🏟️</span>
            <span className="text-xs font-bold text-amber-400">{t('fanPortal')}</span>
          </Link>
          <Link
            to={ROUTES.STAFF}
            className="flex flex-col items-center gap-3 p-5 bg-slate-900 hover:bg-slate-850 border border-blue-500/20 rounded-2xl transition-all scale-100 hover:scale-[1.02] cursor-pointer"
          >
            <span className="text-3xl">⚙️</span>
            <span className="text-xs font-bold text-blue-500">{t('staffPortal')}</span>
          </Link>
        </div>
      </div>

      {/* Footer Info */}
      <div className="w-full text-center space-y-3 z-10">
        <div className="text-[10px] text-slate-500 font-bold">50,000 Capacity · 3 Languages · Powered by Gemini AI</div>
        <div className="text-[8px] text-slate-600 flex justify-center gap-3 font-semibold uppercase tracking-wider">
          <span>Cloud Run</span> · <span>Gemini</span> · <span>Firebase DB</span> · <span>Analytics</span> ·{' '}
          <span>Maps</span> · <span>Translate</span> · <span>Google Fonts</span>
        </div>
      </div>
    </div>
  )
}

/**
 * Main application routes orchestrator.
 * @returns {React.ReactElement} Application element
 */
export const App = () => {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-xs text-slate-500">Loading Portal...</div>
        }
      >
        <Routes>
          <Route path={ROUTES.HOME} element={<LandingPage />} />
          <Route path={ROUTES.FAN} element={<ErrorBoundary><FanPortal /></ErrorBoundary>} />
          <Route path={ROUTES.STAFF} element={<ErrorBoundary><StaffPortal /></ErrorBoundary>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
export default App
