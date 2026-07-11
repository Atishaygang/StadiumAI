import React from 'react'
import PropTypes from 'prop-types'

/**
 * Renders individual alert notification blocks.
 * @param {Object} props - Component props
 * @param {string} props.id - Alert unique identifier
 * @param {string} props.message - Alert warning text
 * @param {string} props.severity - Level of alert (critical, warning, info)
 * @param {boolean} props.acknowledged - Checked state
 * @param {function} props.onAcknowledge - Callback to trigger acknowledgement
 * @returns {React.ReactElement} Alert Banner component
 */
export const AlertBannerComponent = ({ id, message, severity, acknowledged, onAcknowledge }) => {
  const getStyles = () => {
    if (severity === 'critical') return 'bg-red-950/20 border-red-500 text-red-400'
    if (severity === 'warning') return 'bg-amber-950/20 border-amber-500 text-amber-400'
    return 'bg-blue-950/20 border-blue-500 text-blue-400'
  }

  return (
    <div
      className={`p-3 border rounded-xl flex flex-col gap-2 transition-all ${getStyles()} ${
        acknowledged ? 'opacity-50' : ''
      }`}
    >
      <div className="flex justify-between items-center text-[10px] font-bold">
        <span>{severity.toUpperCase()}</span>
      </div>
      <p className="text-xs text-white leading-snug">{message}</p>
      {!acknowledged && (
        <button
          onClick={() => onAcknowledge(id)}
          className="self-end text-[9px] px-2 py-1 bg-slate-900 hover:bg-slate-850 text-slate-300 font-semibold border border-slate-800 rounded-md transition-all cursor-pointer"
        >
          Mark Read
        </button>
      )}
    </div>
  )
}

AlertBannerComponent.propTypes = {
  id: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  severity: PropTypes.string.isRequired,
  acknowledged: PropTypes.bool.isRequired,
  onAcknowledge: PropTypes.func.isRequired
}

AlertBannerComponent.defaultProps = {}

export const AlertBanner = React.memo(AlertBannerComponent)
