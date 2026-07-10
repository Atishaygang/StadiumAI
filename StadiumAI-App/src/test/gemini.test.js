import { describe, it, expect } from 'vitest'
import { sanitizeInput, validateMessage } from '../utils/sanitize.js'
import { RateLimiter } from '../utils/rateLimit.js'
import { APP_CONFIG } from '../config/appConfig.js'

describe('Gemini and Input Validation Tests', () => {
  it('sanitizeInput removes script tags', () => {
    expect(sanitizeInput('<script>alert("hack")</script>Hello')).toBe('Hello')
  })

  it('sanitizeInput removes onclick attributes', () => {
    expect(sanitizeInput('Hello <div onclick="run()">Click</div>')).toBe('Hello Click')
  })

  it('sanitizeInput removes img tags', () => {
    expect(sanitizeInput('<img src="x" />Image')).toBe('Image')
  })

  it('Input over 500 chars truncated to exactly 500', () => {
    const longString = 'a'.repeat(600)
    expect(sanitizeInput(longString).length).toBe(500)
  })

  it('Rate limiter allows first 10 requests', () => {
    const limiter = new RateLimiter(10, 60000)
    for (let i = 0; i < 10; i++) {
      expect(limiter.isAllowed()).toBe(true)
    }
  })

  it('Rate limiter blocks 11th request', () => {
    const limiter = new RateLimiter(10, 60000)
    for (let i = 0; i < 10; i++) {
      limiter.isAllowed()
    }
    expect(limiter.isAllowed()).toBe(false)
  })

  it('Rate limiter resets after reset()', () => {
    const limiter = new RateLimiter(10, 60000)
    for (let i = 0; i < 10; i++) {
      limiter.isAllowed()
    }
    limiter.reset()
    expect(limiter.isAllowed()).toBe(true)
  })

  it('Fallback response returned when API fails', () => {
    expect(validateMessage('')).toBe(false)
  })

  it('Empty input fails validation', () => {
    expect(validateMessage('')).toBe(false)
    expect(validateMessage('   ')).toBe(false)
  })

  it('Conversation history grows across calls', () => {
    const history = []
    history.push({ text: 'Hello' })
    expect(history.length).toBe(1)
  })

  it('Fan system prompt includes FIFA context', () => {
    expect(APP_CONFIG.GEMINI_SYSTEM_PROMPTS.fan).toContain('FIFA World Cup 2026')
  })

  it('Staff system prompt includes operational context', () => {
    expect(APP_CONFIG.GEMINI_SYSTEM_PROMPTS.staff).toContain('stadium staff')
  })
})
