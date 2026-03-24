import React, { useState } from 'react'
import {
  Shield, LayoutDashboard, AlertTriangle, Network,
  FileText, Settings
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Shield,          label: 'Threats',   active: false },
  { icon: AlertTriangle,   label: 'Vulnerabilities', active: false },
  { icon: Network,         label: 'Network',   active: false },
  { icon: FileText,        label: 'Reports',   active: false },
  { icon: Settings,        label: 'Settings',  active: false },
]

function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard')

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon"><Shield size={26} /></span>
        <div>
          <div className="brand-name">CyberShield</div>
          <div className="brand-sub">SOC Platform</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {navItems.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className={`nav-item${activeItem === label ? ' active' : ''}`}
            onClick={() => setActiveItem(label)}
          >
            <Icon size={16} />
            {label}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="security-status-box">
          <span className="status-indicator status-online"></span>
          <div>
            <div className="security-status-label">Security Status</div>
            <div className="security-status-value">PROTECTED</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
