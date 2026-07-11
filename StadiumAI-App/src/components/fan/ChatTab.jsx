import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useGemini } from '../../hooks/useGemini.js'
import { ChatBubble } from '../shared/ChatBubble.jsx'
import { GeminiBadge } from '../shared/GeminiBadge.jsx'

/**
 * Fan AI Assistant chat window.
 * @returns {React.ReactElement} Fan Chat tab view
 */
export const ChatTab = () => {
  const { t, i18n } = useTranslation()
  const [accessMode, setAccessMode] = useState(false)
  const { messages, isStreaming, sendMessage, clearChat, detectedLang } = useGemini('fan', accessMode)
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  const chips = useMemo(
    () => ({
      en: ['Where is my seat?', 'Directions near Gate 5', 'How crowded is Zone C?'],
      hi: ['मेरी सीट कहाँ है?', 'गेट 5 के पास दिशा-निर्देश'],
      es: ['¿Dónde está mi asiento?', 'Direcciones cerca de la Puerta 5']
    }),
    []
  )

  const activeChips = useMemo(() => chips[i18n.language] || chips.en, [chips, i18n.language])

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const handleSend = useCallback(
    (text) => {
      if (!text.trim()) return
      sendMessage(text)
      setInput('')
    },
    [sendMessage]
  )

  const virtualMessages = useMemo(() => messages.slice(-50), [messages])

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-950 text-white p-4">
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-xs font-bold text-white">🤖 StadiumAI Assistant</h2>
          <div className="flex gap-1.5 mt-1">
            <GeminiBadge label="Gemini 1.5 Flash" />
            <GeminiBadge label="🌍 Multilingual AI" />
            {detectedLang !== 'en' && <GeminiBadge label={`Responding in ${detectedLang.toUpperCase()}`} />}
          </div>
        </div>
        <button
          onClick={clearChat}
          className="text-xs text-slate-400 hover:text-slate-200 border border-slate-800 px-2.5 py-1 rounded-md cursor-pointer"
        >
          {t('clearChat')}
        </button>
      </div>

      {/* Access Toggle */}
      <div className="flex justify-between items-center py-2 border-b border-slate-900 text-[10px] text-slate-400">
        <label htmlFor="acc-toggle" className="font-semibold cursor-pointer">
          ♿ Accessibility Routing Mode
        </label>
        <input
          id="acc-toggle"
          type="checkbox"
          checked={accessMode}
          onChange={(e) => setAccessMode(e.target.checked)}
          className="w-3.5 h-3.5 rounded bg-slate-900 border-slate-800 focus:ring-amber-500"
        />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3" aria-live="polite" aria-busy={isStreaming}>
        {virtualMessages.map((m) => (
          <ChatBubble key={m.id} message={m} />
        ))}
        <div ref={listRef} />
      </div>

      {/* Chips */}
      {virtualMessages.length === 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {activeChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              className="text-[10px] bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/30 text-amber-400 px-3 py-1.5 rounded-full transition-all cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Form */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          placeholder="🗺️ AI Navigator: Ask directions or seat info..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-amber-500"
          aria-label="Ask AI Assistant"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={isStreaming}
          className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs cursor-pointer"
        >
          {t('sendMessage')}
        </button>
      </div>
    </div>
  )
}

ChatTab.propTypes = {}
ChatTab.defaultProps = {}
