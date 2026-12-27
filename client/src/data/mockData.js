export const stats = [
  { label: 'CPU Usage', value: '42%' },
  { label: 'Memory Usage', value: '68%' },
  { label: 'Disk Usage', value: '73%' },
  { label: 'Server Uptime', value: '24d 6h' },
]

export const serverLogs = [
  {
    timestamp: '2026-12-19 21:49:32',
    level: 'INFO',
    service: 'nginx',
    message: 'Request completed successfully',
  },
  {
    timestamp: '2026-12-19 21:47:18',
    level: 'WARN',
    service: 'postgres',
    message: 'Connection pool utilization reached 82%',
  },
  {
    timestamp: '2026-12-19 21:42:05',
    level: 'ERROR',
    service: 'api-server',
    message: 'Failed to process request /v1/events',
  },
  {
    timestamp: '2026-12-19 21:38:44',
    level: 'CRITICAL',
    service: 'redis',
    message: 'Memory limit exceeded on cache node',
  },
  {
    timestamp: '2026-12-19 21:35:11',
    level: 'INFO',
    service: 'systemd',
    message: 'Health check service restarted',
  },
]

export const recentAlerts = [
  {
    message: 'Redis memory usage exceeded 90%',
    severity: 'Critical',
    timestamp: '2 min ago',
    status: 'Investigating',
  },
  {
    message: 'API response time above threshold',
    severity: 'Warning',
    timestamp: '18 min ago',
    status: 'Acknowledged',
  },
  {
    message: 'Disk usage reached 70%',
    severity: 'Warning',
    timestamp: '1 hr ago',
    status: 'Resolved',
  },
]
