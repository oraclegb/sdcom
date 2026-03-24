import React from 'react'

function formatTime(iso) {
  const d = new Date(iso)
  const now = new Date()
  const diff = Math.floor((now - d) / 60000)
  if (diff < 1)  return 'Just now'
  if (diff < 60) return `${diff}m ago`
  return `${Math.floor(diff / 60)}h ago`
}

function AlertsTable({ alerts }) {
  const active = alerts.filter((a) => a.status === 'active').length

  return (
    <div className="alerts-card">
      <div className="alerts-header">
        <div className="alerts-title">
          Recent Security Alerts
          <span className="count-badge">{alerts.length}</span>
        </div>
        <span style={{ fontSize: '11px', color: '#ff4757' }}>
          {active} active
        </span>
      </div>

      <div className="alerts-table-wrap">
        <table className="alerts-table">
          <thead>
            <tr>
              <th>Severity</th>
              <th>Type</th>
              <th>Source</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>
                  <span className={`badge badge-${alert.severity}`}>
                    {alert.severity}
                  </span>
                </td>
                <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {alert.type}
                </td>
                <td>
                  <span className="alert-source">{alert.source}</span>
                </td>
                <td>
                  <span className="alert-time">{formatTime(alert.timestamp)}</span>
                </td>
                <td>
                  <span className={`badge badge-${alert.status}`}>
                    {alert.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AlertsTable
