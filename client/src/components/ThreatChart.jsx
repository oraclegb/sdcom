import React from 'react'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend
} from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="chart-tooltip-label">{label}</div>
        {payload.map((p) => (
          <div key={p.name} style={{ color: p.color, marginTop: 2 }}>
            {p.name}: <strong>{p.value}</strong>
          </div>
        ))}
      </div>
    )
  }
  return null
}

function ThreatChart({ data }) {
  return (
    <div className="threat-chart-card">
      <div className="threat-chart-title">Threat Activity — Last 24 Hours</div>
      <div className="threat-chart-sub">Detected threats vs blocked events per hour</div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradThreats" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ff4757" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#ff4757" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradBlocked" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00f5ff" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#00f5ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
          <XAxis
            dataKey="hour"
            stroke="#334155"
            tick={{ fill: '#64748b', fontSize: 11 }}
            interval={3}
          />
          <YAxis
            stroke="#334155"
            tick={{ fill: '#64748b', fontSize: 11 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: '#94a3b8', paddingTop: '8px' }}
          />
          <Area
            type="monotone"
            dataKey="threats"
            name="Threats Detected"
            stroke="#ff4757"
            strokeWidth={2}
            fill="url(#gradThreats)"
          />
          <Area
            type="monotone"
            dataKey="blocked"
            name="Threats Blocked"
            stroke="#00f5ff"
            strokeWidth={2}
            fill="url(#gradBlocked)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ThreatChart
