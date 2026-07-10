import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { APP_CONFIG } from '../config/appConfig.js'
import en from './locales/en.json'
import hi from './locales/hi.json'
import es from './locales/es.json'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    es: { translation: es }
  },
  lng: APP_CONFIG.DEFAULT_LANGUAGE,
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
})

export default i18n
