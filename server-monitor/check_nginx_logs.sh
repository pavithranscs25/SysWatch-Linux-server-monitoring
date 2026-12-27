#!/bin/bash


LOG_FILE="/var/log/nginx/access.log"

if [ ! -r "$LOG_FILE" ]
then
	echo "ERROR: Cannot read $LOG_FILE"
	exit 3
fi

successful_requests=$(tail -10 "$LOG_FILE" | grep -c ' 200 ')
not_found=$(tail -10 "$LOG_FILE" | grep -c ' 404 ')
server_error=$(tail -10 "$LOG_FILE"  | grep -c ' 500 ')


echo "========== NGINX LOG MONIOTIRING =========="
echo "Successful Requests: $successful_requests"
echo "Not Found: $not_found"
echo "Server Errors: $server_error"


if [ "$server_error" -eq 0 ]
then
	severity="NORMAL"
elif [ "$server_error" -ge 1 ] && [ "$server_error" -le 4 ]
then
	severity="WARNING"
else
	severity="CRITICAL"
fi

echo "Incident Status: $severity"

case "$severity" in
    NORMAL)
        exit 0
        ;;
    WARNING)
        exit 1
        ;;
    CRITICAL)
        exit 2
        ;;
esac

echo "==============================="
