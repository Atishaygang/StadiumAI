import React, { useState, lazy, Suspense, startTransition } from 'react'

const OverviewTab = lazy(() => import('./OverviewTab.jsx').then((m) => ({ default: m.OverviewTab })))
const AIOrchestration = lazy(() => import('./AIOrchestration.jsx').then((m) => ({ default: m.AIOrchestration })))
const BroadcastPanel = lazy(() => import('./BroadcastPanel.jsx').then((m) => ({ default: m.BroadcastPanel })))
const IncidentTracker = lazy(() => import('./IncidentTracker.jsx').then((m) => ({ default: m.IncidentTracker })))
const GateControl = lazy(() => import('./GateControl.jsx').then((m) => ({ default: m.GateControl })))
const GreenStaff = lazy(() => import('./GreenStaff.jsx').then((m) => ({ default: m.GreenStaff })))
const OperationsAI = lazy(() => import('./OperationsAI.jsx').then((m) => ({ default: m.OperationsAI })))

/**
 * Desktop Operations Portal for Staff marshals and system engineers.
 * @returns {React.ReactElement} Staff Portal container
 */
export const StaffPortal = () => {
  const [activeTab, setActiveTab] = useState(0)

  const renderTab = () => {
    switch (activeTab) {
      case 0:
        return <OverviewTab />
      case 1:
        return <AIOrchestration />
      case 2:
        return <BroadcastPanel />
      case 3:
        return <IncidentTracker />
      case 4:
        return <GateControl />
      case 5:
        return <GreenStaff />
      case 6:
        return <OperationsAI />
      default:
        return <OverviewTab />
    }
  }

  const tabs = [
    { label: 'Overview', icon: '📊' },
    { label: 'AI Operations', icon: '🧠' },
    { label: 'Checklist', icon: '📋' },
    { label: 'Broadcast', icon: '🔊' },
    { label: 'Incidents', icon: '🚨' },
    { label: 'Gates', icon: '🚪' },
    { label: 'Green', icon: '🌱' }
  ]

  const handleTabChange = (idx) => {
    startTransition(() => {
      setActiveTab(idx)
    })
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between animate-fade-in">
      {/* Top Navigation */}
      <header className="bg-slate-900 border-b border-slate-800 flex justify-between items-center px-6 py-3">
        <h1 className="text-sm font-black text-white uppercase tracking-wider">⚽ StadiumAI Command Center</h1>
        <div className="flex gap-1.5" role="tablist">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => handleTabChange(idx)}
              role="tab"
              aria-selected={activeTab === idx}
              className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === idx ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Viewport */}
      <div className="flex-1 overflow-y-auto">
        <Suspense fallback={<div className="text-center text-xs text-slate-500 py-24">Loading view...</div>}>
          {renderTab()}
        </Suspense>
      </div>
    </div>
  )
}
