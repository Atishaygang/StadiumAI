import React, { useState, useCallback } from 'react'
import { useVenue } from '../../engine/VenueContext.jsx'
import { analytics, logEvent } from '../../config/firebase.js'

/**
 * Staff Incident Tracker panel.
 * @returns {React.ReactElement} Incident Tracker view
 */
export const IncidentTracker = () => {
  const { incidents, addIncident, resolveIncident } = useVenue()
  const [selectedIncident, setSelectedIncident] = useState(null)

  const [zone, setZone] = useState('A')
  const [type, setType] = useState('security')
  const [desc, setDesc] = useState('')
  const [assigned, setAssigned] = useState('Staff Unit 1')

  const handleCreate = useCallback(
    (e) => {
      e.preventDefault()
      if (!desc.trim()) return

      const newInc = {
        id: `inc-${Date.now()}`,
        zoneId: zone,
        type,
        description: desc,
        status: 'open',
        assignedTo: assigned,
        reportedAt: Date.now()
      }

      addIncident(newInc)
      setDesc('')
    },
    [zone, type, desc, assigned, addIncident]
  )

  const handleResolve = useCallback(
    (inc) => {
      resolveIncident(inc.id)
      setSelectedIncident((prev) => (prev && prev.id === inc.id ? { ...prev, status: 'resolved' } : prev))
      try {
        if (analytics) logEvent(analytics, 'incident_resolved', { incidentId: inc.id, type: inc.type })
      } catch (e) {
        // Log event failed silently
      }
    },
    [resolveIncident]
  )

  return (
    <div className="grid grid-cols-3 gap-5 p-5 bg-slate-950 text-white min-h-screen text-xs animate-fade-in">
      {/* Incidents Table/List */}
      <div className="col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)]">
        <h3 className="text-sm font-bold text-blue-500 mb-3">Incident Queue</h3>
        <div className="flex-1 overflow-y-auto space-y-2">
          {incidents.length === 0 && <div className="text-slate-500 text-center py-12">No active incidents.</div>}
          {incidents.map((inc) => (
            <button
              key={inc.id}
              onClick={() => setSelectedIncident(inc)}
              className={`w-full flex justify-between items-center p-3 bg-slate-950 border rounded-xl hover:border-blue-500/30 transition-all cursor-pointer ${
                selectedIncident?.id === inc.id ? 'border-blue-500' : 'border-slate-850'
              }`}
            >
              <div className="text-left">
                <div className="font-bold text-white uppercase">
                  {inc.type} · Zone {inc.zoneId}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">{inc.description}</div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  inc.status === 'resolved'
                    ? 'bg-green-950 border border-green-500/30 text-green-400'
                    : 'bg-amber-950 border border-amber-500/30 text-amber-400'
                }`}
              >
                {inc.status}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Form or Detail */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)]">
        {selectedIncident ? (
          <div className="space-y-4">
            <div className="flex justify-between items-start pb-2 border-b border-slate-850">
              <h3 className="text-sm font-bold text-blue-500">Incident Details</h3>
              <button
                onClick={() => setSelectedIncident(null)}
                className="text-[10px] text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="space-y-2 text-slate-300">
              <div>
                <span className="text-slate-500">ID:</span> {selectedIncident.id}
              </div>
              <div>
                <span className="text-slate-500">Zone:</span> Zone {selectedIncident.zoneId}
              </div>
              <div>
                <span className="text-slate-500">Type:</span> {selectedIncident.type}
              </div>
              <div>
                <span className="text-slate-500">Assigned To:</span> {selectedIncident.assignedTo}
              </div>
              <div>
                <span className="text-slate-500">Reported At:</span>{' '}
                {new Date(selectedIncident.reportedAt).toLocaleTimeString()}
              </div>
              <div>
                <span className="text-slate-500">Description:</span> {selectedIncident.description}
              </div>
            </div>
            {selectedIncident.status !== 'resolved' && (
              <button
                onClick={() => handleResolve(selectedIncident)}
                className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors mt-4 cursor-pointer"
              >
                Mark Resolved
              </button>
            )}
          </div>
        ) : (
          <form onSubmit={handleCreate} className="space-y-4">
            <h3 className="text-sm font-bold text-blue-500 pb-2 border-b border-slate-850">Log New Incident</h3>
            <div className="flex flex-col gap-1">
              <label className="font-bold text-slate-400">Incident Zone</label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
              >
                {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((z) => (
                  <option key={z} value={z}>
                    Zone {z}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-bold text-slate-400">Category Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
              >
                <option value="medical">Medical</option>
                <option value="security">Security</option>
                <option value="crowd">Crowd Management</option>
                <option value="technical">Technical Failure</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-bold text-slate-400">Assignment Unit</label>
              <input
                type="text"
                value={assigned}
                onChange={(e) => setAssigned(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-bold text-slate-400">Description</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Type details..."
                rows={3}
                className="bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors cursor-pointer"
            >
              Log Incident
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

IncidentTracker.propTypes = {}
IncidentTracker.defaultProps = {}
