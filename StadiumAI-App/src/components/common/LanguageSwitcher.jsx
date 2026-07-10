import React, { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Language switcher containing 3 language option buttons.
 * @returns {React.ReactElement} Language Switcher component
 */
export const LanguageSwitcher = () => {
  const { i18n } = useTranslation()

  const handleLanguageChange = useCallback(
    (lng) => {
      i18n.changeLanguage(lng)
      document.documentElement.lang = lng
      try {
        if (analytics) {
          logEvent(analytics, 'language_changed', { language: lng })
        }
      } catch (e) {
        // Fail silently in testing
      }
    },
    [i18n]
  )

  const languages = [
    { code: 'en', flag: '🇬🇧', label: 'EN' },
    { code: 'hi', flag: '🇮🇳', label: 'HI' },
    { code: 'es', flag: '🇪🇸', label: 'ES' }
  ]

  return (
    <div className="flex gap-2 p-1 bg-slate-900 border border-slate-850 rounded-lg">
      {languages.map((lang) => {
        const isActive = i18n.language === lang.code
        return (
          <button
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            aria-label={`Switch to ${lang.label}`}
            aria-pressed={isActive}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
              isActive
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            <span>{lang.flag}</span>
            <span>{lang.label}</span>
          </button>
        )
      })}
    </div>
  )
}

LanguageSwitcher.propTypes = {}
LanguageSwitcher.defaultProps = {}
