#!/usr/bin/env bash
set -euo pipefail

# Automated PostgreSQL backup with 14-day retention rotation.
BACKUP_DIR="${BACKUP_DIR:-./backups/postgres}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
POSTGRES_DB="${POSTGRES_DB:-praveengroups}"
POSTGRES_USER="${POSTGRES_USER:-praveengroups_user}"
POSTGRES_HOST="${POSTGRES_HOST:-localhost}"
POSTGRES_PORT="${POSTGRES_PORT:-5432}"

mkdir -p "$BACKUP_DIR"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
BACKUP_FILE="${BACKUP_DIR}/praveengroups_${TIMESTAMP}.dump"

echo "Starting PostgreSQL backup to ${BACKUP_FILE}..."
pg_dump -h "$POSTGRES_HOST" -p "$POSTGRES_PORT" -U "$POSTGRES_USER" -d "$POSTGRES_DB" -F c -f "$BACKUP_FILE"

# Verify backup archive integrity
pg_restore --list "$BACKUP_FILE" > /dev/null
echo "Backup verified successfully."

# Remove backups older than RETENTION_DAYS
find "$BACKUP_DIR" -name "praveengroups_*.dump" -type f -mtime +"$RETENTION_DAYS" -delete
echo "Retention cleanup complete (kept last ${RETENTION_DAYS} days)."
