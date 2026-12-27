import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import RecentAlerts from '../components/RecentAlerts'
import StatCard from '../components/StatCard'

const API_BASE_URL = 'http://localhost:8080/api/monitoring'

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('The monitoring API returned an unexpected response')
  }

  return data
}

function createIncident(alert, index) {
  const message = String(alert.message || '')
  const normalizedMessage = message.toLowerCase()
  const level = String(alert.level || 'INFO').toUpperCase()
  const isResolved = /recover|resolved|successful|cleared/.test(normalizedMessage)

  let type = 'SYSTEM'
  if (/cpu/.test(normalizedMessage)) type = 'CPU'
  else if (/disk/.test(normalizedMessage)) type = 'DISK'
  else if (/memory|ram/.test(normalizedMessage)) type = 'RAM'
  else if (/nginx/.test(normalizedMessage)) type = 'NGINX'

  return {
    id: index + 1,
    type,
    severity: ['WARNING', 'ERROR', 'CRITICAL'].includes(level) ? 'HIGH' : 'LOW',
    status: isResolved ? 'RESOLVED' : 'OPEN',
    source: 'SysWatch-Agent',
    created: alert.timestamp,
  }
}

function Dashboard() {
  const [alerts, setAlerts] = useState([])
  const [alertsLoading, setAlertsLoading] = useState(true)
  const [alertsError, setAlertsError] = useState(null)

  useEffect(() => {
    let active = true
    let controller
    let initialLoad = true

    const loadMonitoringData = async () => {
      controller?.abort()
      controller = new AbortController()

      if (initialLoad) {
        setAlertsLoading(true)
      }

      const [alertsResult] = await Promise.allSettled([
        fetchJson(`${API_BASE_URL}/alerts`, controller.signal),
      ])

      if (!active) {
        return
      }

      if (alertsResult.status === 'fulfilled') {
        setAlerts(alertsResult.value)
        setAlertsError(null)
      } else {
        setAlertsError(alertsResult.reason.message)
      }

      if (initialLoad) {
        setAlertsLoading(false)
        initialLoad = false
      }
    }

    loadMonitoringData()
    const interval = window.setInterval(loadMonitoringData, 10000)

    return () => {
      active = false
      controller?.abort()
      window.clearInterval(interval)
    }
  }, [])

  const incidents = alerts.map(createIncident)
  const openIncidents = incidents.filter((incident) => incident.status === 'OPEN')
  const highSeverityIncidents = incidents.filter(
    (incident) => incident.severity === 'HIGH',
  )
  const resolvedIncidents = incidents.filter(
    (incident) => incident.status === 'RESOLVED',
  )

  const incidentCards = [
    {
      label: 'TOTAL INCIDENTS',
      value: incidents.length,
      percentage: incidents.length > 0 ? 100 : 0,
    },
    {
      label: 'OPEN INCIDENTS',
      value: openIncidents.length,
      percentage: incidents.length
        ? (openIncidents.length / incidents.length) * 100
        : 0,
    },
    {
      label: 'HIGH SEVERITY',
      value: highSeverityIncidents.length,
      percentage: incidents.length
        ? (highSeverityIncidents.length / incidents.length) * 100
        : 0,
    },
    {
      label: 'RESOLVED',
      value: resolvedIncidents.length,
      percentage: incidents.length
        ? (resolvedIncidents.length / incidents.length) * 100
        : 0,
    },
  ]

  return (
    <div className="min-h-screen bg-[#07111f] text-slate-300">
      <Navbar />
      <main className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 lg:px-12 lg:py-9">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {incidentCards.map((stat) => (
            <StatCard
              key={stat.label}
              {...stat}
              loading={alertsLoading}
            />
          ))}
        </section>

        <RecentAlerts
          incidents={incidents}
          loading={alertsLoading}
          error={alertsError}
        />
      </main>
    </div>
  )
}

export default Dashboard
