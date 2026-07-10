import '@testing-library/jest-dom'

// Mock DOM elements behaviour for test runner compatibility
if (typeof window !== 'undefined') {
  window.HTMLElement.prototype.scrollIntoView = () => {}
  window.speechSynthesis = {
    speak: () => {},
    cancel: () => {}
  }
}
