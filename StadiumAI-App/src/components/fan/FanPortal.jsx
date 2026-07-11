import React, { useState, lazy, Suspense, startTransition } from 'react'

const HomeTab = lazy(() => import('./HomeTab.jsx').then((m) => ({ default: m.HomeTab })))
const NavigateTab = lazy(() => import('./NavigateTab.jsx').then((m) => ({ default: m.NavigateTab })))
const ChatTab = lazy(() => import('./ChatTab.jsx').then((m) => ({ default: m.ChatTab })))
const TransportTab = lazy(() => import('./TransportTab.jsx').then((m) => ({ default: m.TransportTab })))
const GreenTab = lazy(() => import('./GreenTab.jsx').then((m) => ({ default: m.GreenTab })))
const AlertsTab = lazy(() => import('./AlertsTab.jsx').then((m) => ({ default: m.AlertsTab })))

/**
 * Mobile-first container for the Fan Experience Portal.
 * @returns {React.ReactElement} Fan Portal component
 */
export const FanPortal = () => {
  const [activeTab, setActiveTab] = useState(0)

  const renderTab = () => {
    switch (activeTab) {
      case 0:
        return <HomeTab setActiveTab={setActiveTab} />
      case 1:
        return <NavigateTab />
      case 2:
        return <ChatTab />
      case 3:
        return <TransportTab />
      case 4:
        return <GreenTab />
      case 5:
        return <AlertsTab />
      default:
        return <HomeTab setActiveTab={setActiveTab} />
    }
  }

  const tabs = [
    { label: 'Home', icon: '🏟️' },
    { label: 'Navigate', icon: '📍' },
    { label: 'Assistant', icon: '✨' },
    { label: 'Transit', icon: '🚌' },
    { label: 'Green', icon: '🌱' },
    { label: 'Alerts', icon: '🔔' }
  ]

  const handleTabChange = (idx) => {
    startTransition(() => {
      setActiveTab(idx)
    })
  }

  return (
    <div
      id="main-content"
      className="max-w-md mx-auto min-h-screen bg-slate-950 flex flex-col justify-between shadow-2xl border-x border-slate-900 pb-[60px]"
    >
      <div className="flex-1 overflow-y-auto">
        <Suspense fallback={<div className="text-center text-xs text-slate-500 py-12">Loading View...</div>}>
          {renderTab()}
        </Suspense>
      </div>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 max-w-md w-full bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex justify-around py-2.5 z-50">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => handleTabChange(i)}
            aria-current={activeTab === i ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 text-[9px] font-semibold transition-all cursor-pointer ${
              activeTab === i ? 'text-amber-500 scale-105' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span className="text-sm">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
