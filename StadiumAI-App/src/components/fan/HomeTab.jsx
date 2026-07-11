import React, { useEffect, startTransition } from 'react'
import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { LanguageSwitcher } from '../common/LanguageSwitcher.jsx'
import { analytics, logEvent } from '../../config/firebase.js'
import { MatchScoreboard } from '../shared/MatchScoreboard.jsx'
import { MatchSchedule } from './MatchSchedule.jsx'
import { TeamExplorer } from './TeamExplorer.jsx'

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
      // Analytics failed silently
    }
  }, [i18n.language])

  const quickActions = [
    { label: t('navigate'), tab: 1, desc: 'Find My Seat' },
    { label: t('findFood'), tab: 1, desc: 'Nearest Food' },
    { label: t('exitRoute'), tab: 1, desc: 'Exit Route' },
    { label: t('askAI'), tab: 2, desc: 'Ask AI' }
  ]

  return (
    <div className="flex flex-col gap-5 p-4 bg-slate-950 text-white min-h-screen">
      <div className="flex justify-between items-center">
        <span
          role="status"
          className="flex items-center gap-1.5 bg-green-950/40 border border-green-500/30 text-green-400 px-2 py-0.5 rounded-full text-xs font-semibold"
        >
          {t('firebaseLive')}
        </span>
        <LanguageSwitcher />
      </div>

      {/* Match Scoreboard Component */}
      <MatchScoreboard
        team1={match.team1}
        team2={match.team2}
        score1={match.score1}
        score2={match.score2}
        minute={match.minute}
        phase={match.phase}
      />

      {/* Quick Action Cards */}
      <div className="grid grid-cols-4 gap-2">
        {quickActions.map((action, i) => (
          <button
            key={i}
            onClick={() => startTransition(() => setActiveTab(action.tab))}
            className="flex flex-col items-center justify-center p-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-center transition-all cursor-pointer"
          >
            <span className="text-[10px] font-bold text-white leading-tight">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Match Schedule & Explorer */}
      <MatchSchedule />
      <TeamExplorer />
    </div>
  )
}

HomeTab.propTypes = {
  setActiveTab: PropTypes.func.isRequired
}

HomeTab.defaultProps = {}
