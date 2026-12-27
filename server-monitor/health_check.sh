#!/bin/bash

service=$1
port=$2
status=0

if [ $# -ne 2 ]
then
	echo "Usage: /health_check.sh <service> <port>"
	exit 1
fi

if systemctl is-active -q "$service"
then
	echo "$service: running"
else
	echo "$service: down"
	status=1
fi

if ss -tulnH "sport = :$port" | grep -q .
then
	echo "Port $port is listening"
else
	echo "Port $port is not listening"
	status=1
fi

if [ "$status" -eq 0 ]
then
	echo "Server is healthy"
else
	echo "Server is unhealthy"
fi

exit "$status"
