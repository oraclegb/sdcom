import React, { useState, useEffect } from 'react'
import { Bell } from 'lucide-react'

function Header() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const dateStr = time.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })

  const timeStr = time.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  })

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-title">Security Operations Center</div>
        <div className="header-subtitle">{dateStr}</div>
      </div>

      <div className="header-right">
        <div className="header-clock">{timeStr}</div>

        <button className="notif-btn" aria-label="Notifications">
          <Bell size={16} />
          <span className="notif-badge">5</span>
        </button>

        <div className="user-info">
          <div className="user-avatar">AD</div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#cbd5e1' }}>Admin</div>
            <div className="user-label">Analyst Dashboard</div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
