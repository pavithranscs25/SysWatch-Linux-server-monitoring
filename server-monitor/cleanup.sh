#!/bin/bash

BACKUP_DIR="$HOME/syswatch_backups"

if [ ! -d "$BACKUP_DIR" ]; then
    echo "Backup directory does not exist."
    exit 0
fi

echo "Cleaning old backups..."

find "$BACKUP_DIR" \
    -type f \
    -name 'nginx_logs_*.tar.gz' \
    -mtime +7 \
    -print -delete

echo "Cleanup completed."
