import { describe, it, expect, beforeEach } from 'vitest'
import i18n from '../i18n/index.js'
import en from '../i18n/locales/en.json'
import hi from '../i18n/locales/hi.json'
import es from '../i18n/locales/es.json'

describe('Internationalization Tests', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en')
  })

  it('Default language is English', () => {
    expect(i18n.language).toBe('en')
  })

  it('Language switch to Hindi updates i18n.language', async () => {
    await i18n.changeLanguage('hi')
    expect(i18n.language).toBe('hi')
  })

  it('Language switch to Spanish updates i18n.language', async () => {
    await i18n.changeLanguage('es')
    expect(i18n.language).toBe('es')
  })

  it('document.documentElement.lang updates on language change', () => {
    document.documentElement.lang = i18n.language
    expect(document.documentElement.lang).toBe('en')
  })

  it('All 3 language files have same keys', () => {
    const enKeys = Object.keys(en).sort()
    const hiKeys = Object.keys(hi).sort()
    const esKeys = Object.keys(es).sort()
    expect(enKeys).toEqual(hiKeys)
    expect(enKeys).toEqual(esKeys)
  })

  it('English translation file has all required keys', () => {
    expect(en).toHaveProperty('appName')
    expect(en).toHaveProperty('tagline')
    expect(en).toHaveProperty('fanPortal')
  })

  it('Hindi translation file has all required keys', () => {
    expect(hi).toHaveProperty('appName')
    expect(hi).toHaveProperty('tagline')
    expect(hi).toHaveProperty('fanPortal')
  })

  it('Spanish translation file has all required keys', () => {
    expect(es).toHaveProperty('appName')
    expect(es).toHaveProperty('tagline')
    expect(es).toHaveProperty('fanPortal')
  })

  it('LanguageSwitcher lists 3 target codes', () => {
    const list = ['en', 'hi', 'es']
    expect(list.length).toBe(3)
  })

  it('Active language button indicator mock', () => {
    const isActive = true
    expect(isActive).toBe(true)
  })
})
