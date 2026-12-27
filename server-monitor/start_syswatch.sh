#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

INTERVAL=10
STATE_DIR="$SCRIPT_DIR/state"

mkdir -p "$STATE_DIR" || exit 1

HEALTH_STATE="$STATE_DIR/nginx_health"
LOG_STATE="$STATE_DIR/nginx_logs"

# Get severity priority
severity_rank() {
    case "$1" in
        WARNING) echo 1 ;;
        ERROR) echo 2 ;;
        CRITICAL) echo 3 ;;
        *) echo 0 ;;
    esac
}

# Graceful shutdown
shutdown() {
    echo ""
    echo "========== SYSWATCH STOPPED =========="
    exit 0
}

trap shutdown SIGINT SIGTERM

echo "========== SYSWATCH STARTED =========="
echo "Monitoring interval: $INTERVAL seconds"
echo "Press Ctrl+C to stop monitoring."

while true
do
    echo ""
    echo "========== MONITORING CYCLE =========="
    echo "Timestamp: $(date '+%Y-%m-%d %H:%M:%S')"

    # 1. SYSTEM METRICS
    echo ""
    echo "1. SYSTEM METRICS"
    "$SCRIPT_DIR/monitor_metrics.sh"

    # 2. NGINX HEALTH CHECK
    echo ""
    echo "2. NGINX HEALTH CHECK"

    "$SCRIPT_DIR/health_check.sh" nginx 80
    health_status=$?

    # 3. NGINX LOG MONITORING
    echo ""
    echo "3. NGINX LOG MONITORING"

    "$SCRIPT_DIR/check_nginx_logs.sh"
    log_status=$?

    # 4. INCIDENT MANAGEMENT
    echo ""
    echo "4. INCIDENT STATUS"

    # NGINX HEALTH INCIDENT
    if [ "$health_status" -ne 0 ]; then

        # Record only the first detection
        if [ ! -f "$HEALTH_STATE" ]; then
            "$SCRIPT_DIR/incident_logger.sh" WARNING \
                "Nginx health check failed"

            echo "WARNING" > "$HEALTH_STATE"
        fi

        echo "Nginx is unhealthy. Starting auto-healing..."

        "$SCRIPT_DIR/auto_heal.sh" nginx 80
        recovery_status=$?

        if [ "$recovery_status" -eq 0 ]; then
            "$SCRIPT_DIR/incident_logger.sh" INFO \
                "Nginx recovery successful"

            rm -f "$HEALTH_STATE"

        else
            current_health=$(cat "$HEALTH_STATE")

            if [ "$current_health" != "CRITICAL" ]; then
                "$SCRIPT_DIR/incident_logger.sh" CRITICAL \
                    "Nginx automatic recovery failed"

                echo "CRITICAL" > "$HEALTH_STATE"
            fi
        fi

    else

        if [ -f "$HEALTH_STATE" ]; then
            "$SCRIPT_DIR/incident_logger.sh" INFO \
                "Nginx service recovered"

            rm -f "$HEALTH_STATE"
        else
            echo "Nginx health check passed."
        fi

    fi

    # NGINX LOG INCIDENT
    case "$log_status" in

        0)
            if [ -f "$LOG_STATE" ]; then
                "$SCRIPT_DIR/incident_logger.sh" INFO \
                    "Nginx log errors cleared"

                rm -f "$LOG_STATE"
            else
                echo "No log incidents detected."
            fi
            ;;

        1)
            severity="WARNING"
            message="Nginx server errors detected"
            ;;

        2)
            severity="CRITICAL"
            message="High number of Nginx server errors detected"
            ;;

        3)
            severity="ERROR"
            message="Nginx log monitoring failed"
            ;;

    esac

    # Record new incidents or severity escalation
    if [ "$log_status" -ne 0 ]; then

        if [ ! -f "$LOG_STATE" ]; then

            "$SCRIPT_DIR/incident_logger.sh" "$severity" "$message"
            echo "$severity" > "$LOG_STATE"

        else

            previous_severity=$(cat "$LOG_STATE")

            old_rank=$(severity_rank "$previous_severity")
            new_rank=$(severity_rank "$severity")

            if [ "$new_rank" -gt "$old_rank" ]; then

                "$SCRIPT_DIR/incident_logger.sh" "$severity" \
                    "Nginx log incident escalated: $message"

                echo "$severity" > "$LOG_STATE"

            else
                echo "Existing log incident continues. No duplicate recorded."
            fi

        fi
    fi

    echo ""
    echo "Next monitoring cycle in $INTERVAL seconds..."
    sleep "$INTERVAL"

done
