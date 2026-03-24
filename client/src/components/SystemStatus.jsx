import React from 'react'

function formatScanTime(iso) {
  const d = new Date(iso)
  const now = new Date()
  const diff = Math.floor((now - d) / 60000)
  if (diff < 1)  return 'Just now'
  if (diff < 60) return `${diff}m ago`
  return `${Math.floor(diff / 60)}h ${diff % 60}m ago`
}

function progressClass(val) {
  if (val >= 90) return 'progress-high'
  if (val >= 70) return 'progress-medium'
  return 'progress-low'
}

function statusColor(status) {
  if (status === 'online')  return '#39ff14'
  if (status === 'warning') return '#ffa502'
  return '#ff4757'
}

function SystemStatus({ systems }) {
  const onlineCount = systems.filter((s) => s.status === 'online').length

  return (
    <div className="system-card">
      <div className="system-header">
        <div className="system-title">
          System Status
          <span className="count-badge" style={{ background: 'rgba(57,255,20,0.12)', color: '#39ff14', borderColor: 'rgba(57,255,20,0.3)' }}>
            {onlineCount}/{systems.length} Online
          </span>
        </div>
      </div>

      <div className="systems-grid">
        {systems.map((sys) => (
          <div key={sys.id} className="system-item">
            <div className="system-item-header">
              <div className="system-name">{sys.name}</div>
              <div className="system-status-row">
                <span
                  className={`status-indicator status-${sys.status}`}
                  style={{ color: statusColor(sys.status) }}
                />
                <span
                  className="system-status-text"
                  style={{ color: statusColor(sys.status) }}
                >
                  {sys.status}
                </span>
              </div>
            </div>

            {sys.status !== 'offline' ? (
              <div className="system-metrics">
                <div className="metric-row">
                  <div className="metric-label-row">
                    <span className="metric-label">CPU</span>
                    <span className="metric-value">{sys.cpu}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div
                      className={`progress-bar-fill ${progressClass(sys.cpu)}`}
                      style={{ width: `${sys.cpu}%` }}
                    />
                  </div>
                </div>
                <div className="metric-row">
                  <div className="metric-label-row">
                    <span className="metric-label">Memory</span>
                    <span className="metric-value">{sys.memory}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div
                      className={`progress-bar-fill ${progressClass(sys.memory)}`}
                      style={{ width: `${sys.memory}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ color: '#ff4757', fontSize: '11.5px', marginTop: 6 }}>
                System unreachable
              </div>
            )}

            <div className="system-last-scan">
              Last scan: {formatScanTime(sys.lastScan)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SystemStatus
