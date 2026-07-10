import React, { useState, useRef, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useGemini } from '../../hooks/useGemini.js'

/**
 * Fan AI Assistant chat window.
 * @returns {React.ReactElement} Fan Chat tab view
 */
export const ChatTab = () => {
  const { t, i18n } = useTranslation()
  const { messages, isStreaming, sendMessage, clearChat } = useGemini('fan')
  const [input, setInput] = useState('')
  const listRef = useRef(null)

  const chips = {
    en: ['Where is my seat?', 'Nearest food stall?', 'How crowded is Zone C?'],
    hi: ['मेरी सीट कहाँ है?', 'नजदीकी खाना कहाँ है?'],
    es: ['¿Dónde está mi asiento?', '¿Cuál es la multitud?']
  }

  const activeChips = chips[i18n.language] || chips.en

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const handleSend = useCallback(
    (text) => {
      if (!text.trim()) return
      sendMessage(text, i18n.language)
      setInput('')
    },
    [sendMessage, i18n.language]
  )

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-950 text-white p-4">
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-sm font-bold text-amber-400">{t('chat')}</h2>
          <span className="text-[10px] text-slate-400">✨ Powered by Gemini</span>
        </div>
        <button
          onClick={clearChat}
          className="text-xs text-slate-400 hover:text-slate-200 border border-slate-800 px-2.5 py-1 rounded-md"
        >
          {t('clearChat')}
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3 animate-fade-in" aria-live="polite" aria-busy={isStreaming}>
        {messages.length === 0 && (
          <div className="text-center text-xs text-slate-500 my-auto py-12">
            Ask anything about navigation, food, or seats!
          </div>
        )}
        {messages.map((m) => {
          const isUser = m.role === 'user'
          return (
            <div key={m.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs ${
                  isUser
                    ? 'bg-amber-500 text-slate-950 rounded-tr-none'
                    : 'bg-slate-900 border border-slate-850 rounded-tl-none text-slate-200'
                }`}
              >
                {m.text || <span className="animate-pulse">Typing...</span>}
              </div>
            </div>
          )
        })}
        <div ref={listRef} />
      </div>

      {/* Suggestion Chips */}
      {messages.length === 0 && (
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

      {/* Input Form */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          placeholder="Ask about seat, food, crowd..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-amber-500"
          aria-label="Ask AI Assistant"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={isStreaming}
          className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
        >
          {t('sendMessage')}
        </button>
      </div>
    </div>
  )
}

ChatTab.propTypes = {}
ChatTab.defaultProps = {}
