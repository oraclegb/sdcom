import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

function useDashboardData() {
  const [stats, setStats] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [activity, setActivity] = useState([])
  const [systems, setSystems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      const [statsRes, alertsRes, activityRes, systemsRes] = await Promise.all([
        axios.get('/api/stats'),
        axios.get('/api/alerts'),
        axios.get('/api/activity'),
        axios.get('/api/systems'),
      ])
      setStats(statsRes.data)
      setAlerts(alertsRes.data)
      setActivity(activityRes.data)
      setSystems(systemsRes.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [fetchData])

  return { stats, alerts, activity, systems, loading, error }
}

export default useDashboardData
