#!/bin/bash

SOURCE="/var/log/nginx"
BACKUP_DIR="$HOME/syswatch_backups"

mkdir -p "$BACKUP_DIR"

if [ ! -r "$SOURCE/access.log" ]; then
    echo "Cannot read Nginx access log"
    exit 1
fi

timestamp=$(date '+%Y%m%d_%H%M%S')

tar -czf "$BACKUP_DIR/nginx_logs_$timestamp.tar.gz" \
    -C "$SOURCE" access.log error.log

if [ "$?" -eq 0 ]; then
    echo "Backup completed successfully."
else
    echo "Backup failed."
    exit 1
fi
