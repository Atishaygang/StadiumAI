import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { LanguageSwitcher } from '../common/LanguageSwitcher.jsx'
import { analytics, logEvent } from '../../config/firebase.js'
import { getEventDescription } from '../../engine/matchSimulation.js'

/**
 * Fan Portal Home Tab view.
 * @param {Object} props - Component properties
 * @param {function} props.setActiveTab - Method to change active tabs
 * @returns {React.ReactElement} Fan Home tab view
 */
export const HomeTab = ({ setActiveTab }) => {
  const { t, i18n } = useTranslation()
  const { match } = useVenue()

  useEffect(() => {
    try {
      if (analytics) {
        logEvent(analytics, 'fan_home_viewed', { language: i18n.language })
      }
    } catch (e) {
      // Fail silently in testing
    }
  }, [i18n.language])

  const eventDesc = getEventDescription(
    match.lastEvent,
    i18n.language,
    match.score1 > match.score2 ? match.team1 : match.team2,
    match.minute
  )

  const quickActions = [
    { label: t('navigate'), tab: 1, desc: 'Find My Seat' },
    { label: t('findFood'), tab: 1, desc: 'Nearest Food' },
    { label: t('exitRoute'), tab: 1, desc: 'Exit Route' },
    { label: t('askAI'), tab: 2, desc: 'Ask AI' }
  ]

  return (
    <div className="flex flex-col gap-5 p-4 bg-slate-950 text-white min-h-screen">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span
            role="status"
            className="flex items-center gap-1.5 bg-green-950/40 border border-green-500/30 text-green-400 px-2 py-0.5 rounded-full text-xs font-semibold"
          >
            {t('firebaseLive')}
          </span>
        </div>
        <LanguageSwitcher />
      </div>

      {/* Scoreboard */}
      <div
        className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center shadow-lg relative overflow-hidden"
        aria-live="polite"
      >
        <div className="text-xs text-amber-500 font-bold uppercase tracking-wider mb-2">{t('liveScore')}</div>
        <div className="flex justify-center items-center gap-6 text-xl font-bold">
          <span className="w-24 text-right truncate">{match.team1}</span>
          <span className="bg-slate-850 px-3 py-1 rounded-lg text-amber-400 font-mono tracking-widest">
            {match.score1} - {match.score2}
          </span>
          <span className="w-24 text-left truncate">{match.team2}</span>
        </div>
        <div className="text-sm text-slate-400 mt-2 font-medium">
          {match.phase} · {match.minute}&apos;
        </div>
        {match.lastEvent && (
          <div className="mt-4 p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-xl text-xs text-amber-200 animate-pulse">
            {eventDesc}
          </div>
        )}
      </div>

      {/* Ticket Card */}
      <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
        <h3 className="text-sm font-bold text-amber-400 mb-3">{t('myTicket')}</h3>
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
            <div className="text-[10px] text-slate-500">Block</div>
            <div className="text-sm font-bold text-white">C</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
            <div className="text-[10px] text-slate-500">Row</div>
            <div className="text-sm font-bold text-white">12</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
            <div className="text-[10px] text-slate-500">Seat</div>
            <div className="text-sm font-bold text-white">4</div>
          </div>
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
            <div className="text-[10px] text-slate-500">Gate</div>
            <div className="text-sm font-bold text-white">3</div>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(action.tab)}
            className="flex flex-col items-start p-4 bg-slate-900 hover:bg-slate-850 border border-slate-800/80 hover:border-amber-500/20 rounded-2xl text-left transition-all"
          >
            <span className="text-sm font-bold text-white">{action.label}</span>
            <span className="text-[10px] text-slate-400 mt-1">{action.desc}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

HomeTab.propTypes = {
  setActiveTab: PropTypes.func.isRequired
}

HomeTab.defaultProps = {}
