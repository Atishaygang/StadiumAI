import React, { useState } from 'react'

/**
 * AI-powered operational checklist for pre-match, during-match, post-match phases.
 * @returns {React.ReactElement} OperationsAI component
 */
export const OperationsAI = () => {
  const [phase, setPhase] = useState('pre')

  const checklists = {
    pre: [
      '🚪 Verify Gate 1-12 flow sensor calibrations',
      '🚨 Confirm incident logging channels are active',
      '🌱 Check recycling centers and points balances',
      '🧠 Pre-load Gemini operations prompts context'
    ],
    during: [
      '📊 Monitor zone densities (high risk threshold > 70%)',
      '🛡️ Deploy marshals via AI Suggestion Cards',
      '🚑 Dispatch first aid responders on critical security events',
      '🔊 Synchronize voice alerts on emergency gate closes'
    ],
    post: [
      '🚪 Configure Gate exit modes for swift egress',
      '📈 Download carbon/waste sustainability reports (JSON)',
      '🧹 Release crowd marshals and clean stadium zones',
      '⚪ Toggle Firebase listeners to offline sync mode'
    ]
  }

  const activeList = checklists[phase] || checklists.pre

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 text-xs">
      <div className="flex justify-between items-center pb-2 border-b border-slate-850">
        <h3 className="text-sm font-bold text-blue-500">📋 Operations Checklist</h3>
        <span className="text-[10px] bg-blue-950 border border-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-bold">
          AI Guided
        </span>
      </div>

      {/* Phase selector buttons */}
      <div className="flex gap-2">
        {['pre', 'during', 'post'].map((p) => (
          <button
            key={p}
            onClick={() => setPhase(p)}
            className={`flex-1 py-1.5 font-bold rounded-lg capitalize border transition-all cursor-pointer ${
              phase === p
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {p}-Match
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2 animate-fade-in">
        {activeList.map((task, idx) => (
          <div key={idx} className="p-3 bg-slate-950 border border-slate-855 rounded-xl flex items-center gap-3">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-600 bg-slate-900 border-slate-800 rounded focus:ring-blue-500"
            />
            <span className="text-slate-300 font-medium leading-relaxed">{task}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

OperationsAI.propTypes = {}
OperationsAI.defaultProps = {}
