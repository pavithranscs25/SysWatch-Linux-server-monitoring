#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

LOG_FILE="$PROJECT_ROOT/logs/metrics.log"

mkdir -p "$PROJECT_ROOT/logs"

echo "========== SYSWATCH METRICS =========="

# CPU Usage
CPU_USAGE=$(top -bn2 -d 1 | grep "Cpu(s)" | tail -n 1 | grep -oE '[0-9.]+ id' | awk '{printf "%.2f", 100 - $1}')

# RAM Usage
RAM_USAGE=$(free | awk '/Mem:/ {printf "%.2f", ($3/$2)*100}')

# Disk Usage
DISK_USAGE=$(df -h / | awk 'NR==2 {print $5}' | tr -d '%')

# System Uptime
UPTIME=$(uptime -p)

# Nginx Status
if systemctl is-active --quiet nginx; then
    NGINX_STATUS="RUNNING"
else
    NGINX_STATUS="DOWN"
fi

# Active Nginx Connections
ACTIVE_CONNECTIONS=$(ss -Htn state established 'sport = :80' | wc -l)

# Display Metrics
echo "CPU Usage: ${CPU_USAGE}%"
echo "RAM Usage: ${RAM_USAGE}%"
echo "Disk Usage: ${DISK_USAGE}%"
echo "Uptime: ${UPTIME}"
echo "Nginx Status: ${NGINX_STATUS}"
echo "Active Connections: ${ACTIVE_CONNECTIONS}"

# Add CSV header if file is empty
if [ ! -s "$LOG_FILE" ]; then
    echo "timestamp,cpu_usage,ram_usage,disk_usage,uptime,nginx_status,active_connections" > "$LOG_FILE"
fi

# Save Metrics
echo "$(date '+%Y-%m-%d %H:%M:%S'),$CPU_USAGE,$RAM_USAGE,$DISK_USAGE,\"$UPTIME\",$NGINX_STATUS,$ACTIVE_CONNECTIONS" >> "$LOG_FILE"

echo "Metrics saved to metrics.log"
echo "======================================"