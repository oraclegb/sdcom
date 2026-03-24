import React from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import StatsCard from './components/StatsCard.jsx'
import ThreatChart from './components/ThreatChart.jsx'
import AlertsTable from './components/AlertsTable.jsx'
import SystemStatus from './components/SystemStatus.jsx'
import useDashboardData from './hooks/useDashboardData.js'
import { Shield, AlertTriangle, Activity, Cpu } from 'lucide-react'

function App() {
  const { stats, alerts, activity, systems, loading, error } = useDashboardData()

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading SOC Dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="loading-screen">
        <p className="error-text">⚠ Failed to load dashboard data: {error}</p>
      </div>
    )
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="dashboard-body">
          <div className="stats-grid">
            <StatsCard
              title="Threats Blocked"
              value={stats?.threatsBlocked?.toLocaleString() ?? '—'}
              icon={<Shield size={22} />}
              color="#00f5ff"
              trend="up"
              trendValue="12%"
            />
            <StatsCard
              title="Vulnerabilities"
              value={stats?.vulnerabilities ?? '—'}
              icon={<AlertTriangle size={22} />}
              color="#ffa502"
              trend="down"
              trendValue="3%"
            />
            <StatsCard
              title="Active Incidents"
              value={stats?.activeIncidents ?? '—'}
              icon={<Activity size={22} />}
              color="#ff4757"
              trend="up"
              trendValue="2%"
            />
            <StatsCard
              title="System Health"
              value={stats ? `${stats.systemHealth}%` : '—'}
              icon={<Cpu size={22} />}
              color="#39ff14"
              trend="neutral"
              trendValue="0%"
            />
          </div>

          <div className="chart-section">
            <ThreatChart data={activity ?? []} />
          </div>

          <div className="bottom-grid">
            <AlertsTable alerts={alerts ?? []} />
            <SystemStatus systems={systems ?? []} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
