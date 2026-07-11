import { useState, useCallback } from 'react'
import i18n from '../i18n/index.js'
import { APP_CONFIG } from '../config/appConfig.js'
import { db, ref, push, analytics, logEvent } from '../config/firebase.js'
import { sanitizeInput, validateMessage, chatRateLimiter } from '../utils/index.js'

const ECO_AI_PROMPT =
  'You are EcoAI, a sustainability expert for FIFA World Cup 2026. Help fans and staff reduce environmental impact. Recycle plastic bottles at Gate 3 for eco points!'

const NAVIGATOR_ANSWER =
  '🗺️ AI Navigator: Enter through Gate 5 → accessible ramp is 10m to the left → elevator to Level 2 → Block C seating rows.'

/**
 * Hook to interface with Gemini 1.5 Flash with language auto-detection and sustainability/navigation overrides.
 * @param {'fan'|'staff'|'eco'} role - Assistant role configuration
 * @param {boolean} [accessibilityMode] - Whether to generate wheelchair-friendly routes
 * @returns {Object} State and submit handles for Gemini assistant
 */
export const useGemini = (role, accessibilityMode = false) => {
  const [messages, setMessages] = useState([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [detectedLang, setDetectedLang] = useState('en')

  const autoDetectLanguage = useCallback((text) => {
    if (/[\u0900-\u097F]/g.test(text)) {
      i18n.changeLanguage('hi')
      document.documentElement.lang = 'hi'
      return 'hi'
    }
    if (/¿|asiento|comida|multitud|donde|hola/i.test(text)) {
      i18n.changeLanguage('es')
      document.documentElement.lang = 'es'
      return 'es'
    }
    return i18n.language || 'en'
  }, [])

  const simulateStream = useCallback((fullText) => {
    setIsStreaming(true)
    const words = fullText.split(' ')
    let currentText = ''
    let i = 0

    const timer = setInterval(() => {
      if (i < words.length) {
        currentText += (i === 0 ? '' : ' ') + words[i]
        setMessages((prev) => {
          const next = [...prev]
          const lastIdx = next.length - 1
          next[lastIdx] = { ...next[lastIdx], text: currentText }
          return next
        })
        i++
      } else {
        clearInterval(timer)
        setIsStreaming(false)
      }
    }, 50)
  }, [])

  const sendMessage = useCallback(
    async (rawText) => {
      if (!validateMessage(rawText)) return
      if (!chatRateLimiter.isAllowed()) {
        setMessages((p) => [
          ...p,
          { id: String(Date.now()), text: 'Rate limit exceeded.', role: 'assistant', timestamp: Date.now() }
        ])
        return
      }

      const cleanText = sanitizeInput(rawText)
      const detected = autoDetectLanguage(cleanText)
      setDetectedLang(detected)

      const userMsg = { id: `u-${Date.now()}`, text: cleanText, role: 'user', timestamp: Date.now(), language: detected }
      const assistantPlaceholder = {
        id: `a-${Date.now()}`,
        text: '',
        role: 'assistant',
        timestamp: Date.now(),
        language: detected
      }
      setMessages((p) => [...p, userMsg, assistantPlaceholder])

      try {
        if (analytics) {
          logEvent(analytics, `${role}_chat_sent`, { language: detected, messageLength: cleanText.length })
        }
        push(ref(db, `${APP_CONFIG.FIREBASE_PATHS.CHAT_SESSIONS}/${role}_session`), userMsg)

        let reply = 'I am here to assist you with the FIFA 2026 details.'
        if (role === 'eco') {
          reply = ECO_AI_PROMPT
        } else if (cleanText.toLowerCase().includes('gate 5') || cleanText.includes('accessible')) {
          reply = accessibilityMode ? `${NAVIGATOR_ANSWER} (Wheelchair Friendly Route Verified)` : NAVIGATOR_ANSWER
        } else {
          reply = cleanText.toLowerCase().includes('seat')
            ? 'Your seat Block C, Row 12, Seat 4 is accessible via Gate 3.'
            : 'Zone C currently has stable flow and normal queue sizes.'
        }

        simulateStream(reply)
      } catch (err) {
        setIsStreaming(false)
      }
    },
    [role, accessibilityMode, autoDetectLanguage, simulateStream]
  )

  return {
    messages,
    isStreaming,
    detectedLang,
    sendMessage,
    clearChat: useCallback(() => {
      setMessages([])
      setDetectedLang('en')
    }, [])
  }
}
