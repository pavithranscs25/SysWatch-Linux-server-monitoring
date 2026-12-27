#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

LOG_FILE="$PROJECT_ROOT/logs/nginx_alerts.log"

if [ "$#" -lt 2 ]; then
    echo "Usage: ./incident_logger.sh <severity> <message>"
    exit 1
fi

severity=$(echo "$1" | tr '[:lower:]' '[:upper:]')
shift
message="$*"

case "$severity" in
    INFO|WARNING|ERROR|CRITICAL)
        ;;
    *)
        echo "Invalid severity"
        exit 1
        ;;
esac

mkdir -p "$PROJECT_ROOT/logs"

timestamp=$(date '+%Y-%m-%d %H:%M:%S')

echo "$timestamp - $severity - $message" >> "$LOG_FILE"

echo "Incident recorded successfully."
