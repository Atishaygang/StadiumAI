import React, { useState } from 'react'
import { OverviewTab, AIOrchestration, BroadcastPanel, IncidentTracker, GateControl, GreenStaff } from './index.js'

/**
 * Desktop-first dashboard layout for Staff Operations.
 * @returns {React.ReactElement} Staff Portal component
 */
export const StaffPortal = () => {
  const [activeSection, setActiveSection] = useState(0)

  const renderSection = () => {
    switch (activeSection) {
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
      default:
        return <OverviewTab />
    }
  }

  const sections = [
    { label: 'Overview', icon: '📊' },
    { label: 'AI Operations', icon: '🧠' },
    { label: 'Broadcast', icon: '📢' },
    { label: 'Incidents', icon: '🚨' },
    { label: 'Gates Control', icon: '🚪' },
    { label: 'Sustainability', icon: '🌱' }
  ]

  return (
    <div id="main-content" className="flex min-h-screen bg-slate-950 text-white font-sans">
      {/* Left Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-5">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚙️</span>
            <div>
              <h1 className="text-sm font-black text-blue-500 uppercase tracking-widest">Operations Portal</h1>
              <span className="text-[9px] text-slate-500 font-bold">STADIUM OPERATIONS</span>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {sections.map((sec, i) => (
              <button
                key={i}
                onClick={() => setActiveSection(i)}
                aria-current={activeSection === i ? 'page' : undefined}
                className={`flex items-center gap-3 px-4 py-3 text-xs font-semibold rounded-xl transition-all text-left cursor-pointer ${
                  activeSection === i
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                <span>{sec.icon}</span>
                <span>{sec.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="text-[10px] text-slate-500 text-center font-semibold pt-4 border-t border-slate-850">
          StadiumAI Operations v2.0
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 overflow-y-auto">{renderSection()}</main>
    </div>
  )
}
