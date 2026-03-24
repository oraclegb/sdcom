import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

function StatsCard({ title, value, icon, color, trend, trendValue }) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendClass = trend === 'up' ? 'trend-up' : trend === 'down' ? 'trend-down' : 'trend-neutral'

  return (
    <div className="stats-card">
      <div
        className="stats-card-accent"
        style={{ background: color }}
      />

      <div className="stats-card-top">
        <div
          className="stats-icon-circle"
          style={{ background: `${color}1a`, color }}
        >
          {icon}
        </div>
      </div>

      <div className="stats-value" style={{ color }}>
        {value}
      </div>
      <div className="stats-title">{title}</div>

      <div className={`stats-trend ${trendClass}`}>
        <TrendIcon size={12} />
        {trendValue} vs last hour
      </div>
    </div>
  )
}

export default StatsCard
