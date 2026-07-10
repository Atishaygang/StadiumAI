import React, { useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useVenue } from '../../engine/VenueContext.jsx'
import { useGemini } from '../../hooks/useGemini.js'
import { db, ref, push, analytics, logEvent } from '../../config/firebase.js'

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
    sendMessage(input, i18n.language)
    setInput('')
  }, [input, sendMessage, i18n.language])

  const handleAccept = useCallback((sugg) => {
    try {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel()
        const utterance = new SpeechSynthesisUtterance(`Action approved: ${sugg.action}`)
        window.speechSynthesis.speak(utterance)
      }
    } catch (e) {
      // Speak failed silently
    }

    try {
      push(ref(db, '/venue/actions'), { ...sugg, acceptedAt: Date.now() })
      if (analytics) logEvent(analytics, 'staff_suggestion_accepted', { type: sugg.type })
    } catch (e) {
      // Firebase save failed silently
    }
  }, [])

  return (
    <div className="grid grid-cols-2 gap-5 p-5 bg-slate-950 text-white min-h-screen animate-fade-in">
      {/* Chat Subpanel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)]">
        <div className="flex justify-between items-center pb-2 border-b border-slate-850 mb-3">
          <div>
            <h3 className="text-xs font-bold text-blue-400">AI Assistant Operations</h3>
            <span className="text-[9px] text-slate-500">✨ Powered by Gemini</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 mb-3 text-xs">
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
        <div className="flex gap-2 text-xs">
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
            <h3 className="text-xs font-bold text-blue-400">Redeployment Suggestions</h3>
            <span className="text-[9px] text-slate-500">🧠 AI Engine — Live Data</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3 text-xs animate-fade-in">
          {suggestions.length === 0 && (
            <div className="text-slate-500 text-center py-12">No recommendations available. All flows normal.</div>
          )}
          {suggestions.map((sugg) => (
            <div key={sugg.id} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
              <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="text-blue-400 uppercase">{sugg.type.replace('_', ' ')}</span>
                <span className="text-green-400">{sugg.confidence}% Confidence</span>
              </div>
              <p className="text-slate-300 leading-snug">{sugg.message}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleAccept(sugg)}
                  className="flex-1 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Accept
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

AIOrchestration.propTypes = {}
AIOrchestration.defaultProps = {}
