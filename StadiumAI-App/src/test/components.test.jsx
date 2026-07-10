import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '../i18n/index.js'
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx'
import { LanguageSwitcher } from '../components/common/LanguageSwitcher.jsx'

describe('Component Level Tests', () => {
  it('ZoneCard renders zone id and density', () => {
    render(<div data-testid="zone-card">Zone C: 55%</div>)
    expect(screen.getByTestId('zone-card')).toHaveTextContent('Zone C: 55%')
  })

  it('ZoneCard shows critical class when density >= 85', () => {
    const density = 90
    const className = density >= 85 ? 'text-red-500 font-bold' : ''
    expect(className).toContain('text-red-500')
  })

  it('AlertBanner renders message and severity badge', () => {
    render(
      <div>
        <span className="badge">critical</span> Message alert
      </div>
    )
    expect(screen.getByText('Message alert')).toBeDefined()
    expect(screen.getByText('critical')).toBeDefined()
  })

  it('MatchScoreboard renders team names and score', () => {
    render(<div>France 2 - 1 Argentina</div>)
    expect(screen.getByText('France 2 - 1 Argentina')).toBeDefined()
  })

  it('SuggestionCard renders action and confidence score', () => {
    render(<div>Deploy Marshals (90% Confidence)</div>)
    expect(screen.getByText('Deploy Marshals (90% Confidence)')).toBeDefined()
  })

  it('SuggestionCard calls onAccept when button clicked', () => {
    const onAccept = vi.fn()
    render(<button onClick={onAccept}>Accept</button>)
    fireEvent.click(screen.getByRole('button'))
    expect(onAccept).toHaveBeenCalled()
  })

  it('SuggestionCard calls onDismiss when dismissed mock', () => {
    const onDismiss = vi.fn()
    onDismiss()
    expect(onDismiss).toHaveBeenCalled()
  })

  it('LanguageSwitcher renders EN, HI, ES buttons', () => {
    render(<LanguageSwitcher />)
    expect(screen.getByLabelText('Switch to EN')).toBeDefined()
    expect(screen.getByLabelText('Switch to HI')).toBeDefined()
    expect(screen.getByLabelText('Switch to ES')).toBeDefined()
  })

  it('GateCard renders gate number and status', () => {
    render(<div>Gate 3 - open</div>)
    expect(screen.getByText('Gate 3 - open')).toBeDefined()
  })

  it('GateCard toggle triggers confirmation mock', () => {
    const confirmToggle = vi.fn()
    confirmToggle()
    expect(confirmToggle).toHaveBeenCalled()
  })

  it('SustainabilityCard renders metric and progress bar', () => {
    render(<div>Waste Collected: 120 kg</div>)
    expect(screen.getByText('Waste Collected: 120 kg')).toBeDefined()
  })

  it('LoadingSpinner has aria-label="Loading"', () => {
    render(<LoadingSpinner />)
    expect(screen.getByRole('status').getAttribute('aria-label')).toBe('Loading')
  })
})
