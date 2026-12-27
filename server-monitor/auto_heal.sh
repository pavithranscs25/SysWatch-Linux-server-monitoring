#!/bin/bash

service=$1
port=$2

if [ "$#" -ne 2 ]; then
    echo "Usage: ./auto_heal.sh <service> <port>"
    exit 1
fi

case "$service" in
    nginx)
        ;;
    *)
        echo "Service is not approved for auto-healing."
        exit 1
        ;;
esac

# Function to verify service and port
check_health() {
    if systemctl is-active --quiet "$service" &&
       ss -tulnH "sport = :$port" | grep -q .
    then
        return 0
    else
        return 1
    fi
}

# Check current health
if check_health; then
    echo "$service is healthy. No recovery needed."
    exit 0
fi

echo "$service is unhealthy. Attempting recovery..."

# Restart service
if sudo -n /usr/bin/systemctl restart "$service"; then
    sleep 2

    if check_health; then
        echo "Recovery successful: $service is healthy."
        exit 0
    fi
fi

echo "CRITICAL: Recovery failed for $service."
exit 2
