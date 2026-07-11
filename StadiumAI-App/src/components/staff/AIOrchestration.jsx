import React, { useState, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { useGemini } from '../../hooks/useGemini.js'
import { db, ref, push, analytics, logEvent } from '../../config/firebase.js'
import { SuggestionCard } from '../shared/SuggestionCard.jsx'
import { GeminiBadge } from '../shared/GeminiBadge.jsx'

/**
 * Staff AI Operations panel managing Gemini operations chat and redeploy recommendations.
 * @returns {React.ReactElement} AI Operations view
 */
export const AIOrchestration = () => {
  const { t, i18n } = useTranslation()
  const { suggestions } = useVenue()
  const { messages, isStreaming, sendMessage } = useGemini('staff')
  const [input, setInput] = useState('')

  const handleSend = useCallback(() => {
    if (!input.trim()) return
    sendMessage(input)
    setInput('')
  }, [input, sendMessage])

  const handleAccept = useCallback((sugg) => {
    try {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel()
        const utterance = new SpeechSynthesisUtterance(`Action approved: ${sugg.action}`)
        window.speechSynthesis.speak(utterance)
      }
    } catch (e) {
      // Speech failed silently
    }

    try {
      push(ref(db, '/venue/actions'), { ...sugg, acceptedAt: Date.now() })
      if (analytics) logEvent(analytics, 'staff_suggestion_accepted', { type: sugg.type })
    } catch (e) {
      // Firebase write failed silently
    }
  }, [])

  const sortedSuggestions = useMemo(() => {
    return [...suggestions].sort((a, b) => b.confidence - a.confidence)
  }, [suggestions])

  return (
    <div className="grid grid-cols-2 gap-5 p-5 bg-slate-950 text-white min-h-screen text-xs animate-fade-in">
      {/* Chat Subpanel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)]">
        <div className="flex justify-between items-center pb-2 border-b border-slate-850 mb-3">
          <div>
            <h3 className="font-bold text-blue-400">🧠 Operational Intelligence</h3>
            <span className="text-[9px] text-slate-500 mt-1 block">
              <GeminiBadge label="Powered by Gemini AI" />
            </span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 mb-3">
          {messages.map((m) => {
            const isUser = m.role === 'user'
            return (
              <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-xl p-3 ${
                    isUser ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-300'
                  }`}
                >
                  {m.text || <span className="animate-pulse">Analyzing...</span>}
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI Operations..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={isStreaming}
            className="bg-blue-600 px-4 rounded-lg font-semibold cursor-pointer"
          >
            Ask
          </button>
        </div>
      </div>

      {/* Redeployment Subpanel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)]">
        <div className="flex justify-between items-center pb-2 border-b border-slate-850 mb-3">
          <div>
            <h3 className="font-bold text-blue-400">Redeployment Suggestions</h3>
            <span className="text-[9px] text-slate-500 mt-1 block">🧠 AI Engine — Live Data</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3">
          {sortedSuggestions.length === 0 && (
            <div className="text-slate-500 text-center py-12">No recommendations available. All flows normal.</div>
          )}
          {sortedSuggestions.map((sugg) => (
            <SuggestionCard key={sugg.id} suggestion={sugg} onAccept={handleAccept} />
          ))}
        </div>
      </div>
    </div>
  )
}

AIOrchestration.propTypes = {}
AIOrchestration.defaultProps = {}
