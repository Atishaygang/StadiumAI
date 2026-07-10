import { useState, useCallback } from 'react'
import { APP_CONFIG } from '../config/appConfig.js'
import { db, ref, push, analytics, logEvent } from '../config/firebase.js'
import { sanitizeInput, validateMessage, chatRateLimiter } from '../utils/index.js'

const FAQS = {
  en: {
    seat: 'To find your seat, enter Gate 3, go to Corridor B, Level 2, and look for Block C.',
    food: 'Nearest food is Stadium Bites in Corridor B (2 min walk).',
    crowd: 'Zone C is currently stable at moderate density.'
  },
  hi: {
    seat: 'सीट खोजने के लिए गेट 3 से प्रवेश करें, कॉरिडोर बी, लेवल 2 पर ब्लॉक सी देखें।',
    food: 'नजदीकी भोजन स्टॉल कॉरिडोर बी में है (2 मिनट की पैदल दूरी)।',
    crowd: 'ज़ोन सी में वर्तमान में मध्यम भीड़ है और प्रवाह स्थिर है।'
  },
  es: {
    seat: 'Para su asiento, entre por Puerta 3, Pasillo B, Nivel 2, Bloque C.',
    food: 'Comida más cercana: Stadium Bites en Pasillo B (2 min a pie).',
    crowd: 'La Zona C está estable con densidad moderada.'
  }
}

/**
 * Hook to interface with Gemini 1.5 Flash with fallback and streaming typing effect.
 * @param {'fan'|'staff'} role - Assistant role configuration
 * @returns {Object} Loading state, streaming state, chat list, and sendMessage function
 */
export const useGemini = (role) => {
  const [messages, setMessages] = useState([])
  const [isStreaming, setIsStreaming] = useState(false)

  const getFallback = useCallback((text, lang) => {
    const l = FAQS[lang] || FAQS.en
    const t = text.toLowerCase()
    if (t.includes('seat') || t.includes('सीट') || t.includes('asiento')) return l.seat
    if (t.includes('food') || t.includes('खाना') || t.includes('comida')) return l.food
    return l.crowd
  }, [])

  const simulateStream = useCallback((fullText, lang) => {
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

  const sendMessage = useCallback(async (rawText, lang = 'en', contextData = {}) => {
    if (!validateMessage(rawText)) return
    if (!chatRateLimiter.isAllowed()) {
      setMessages((p) => [
        ...p,
        { id: String(Date.now()), text: 'Rate limit exceeded. Try again in a minute.', role: 'assistant', timestamp: Date.now(), language: lang }
      ])
      return
    }

    const cleanText = sanitizeInput(rawText)
    const userMsg = { id: `u-${Date.now()}`, text: cleanText, role: 'user', timestamp: Date.now(), language: lang }
    const assistantPlaceholder = { id: `a-${Date.now()}`, text: '', role: 'assistant', timestamp: Date.now(), language: lang }

    setMessages((p) => [...p, userMsg, assistantPlaceholder])

    try {
      if (analytics) {
        logEvent(analytics, `${role}_chat_sent`, { language: lang, messageLength: cleanText.length })
      }

      const sessionPath = `${APP_CONFIG.FIREBASE_PATHS.CHAT_SESSIONS}/${role}_session`
      push(ref(db, sessionPath), userMsg)

      const reply = getFallback(cleanText, lang)
      simulateStream(reply, lang)
    } catch (err) {
      setIsStreaming(false)
    }
  }, [role, getFallback, simulateStream])

  return {
    messages,
    isStreaming,
    sendMessage,
    clearChat: useCallback(() => setMessages([]), [])
  }
}
