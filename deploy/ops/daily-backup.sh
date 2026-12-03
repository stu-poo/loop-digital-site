#!/usr/bin/env bash
# Daily backup of everything Loop hosts on this VPS (/docker: client sites, app data, compose files).
# Installed by install-ops.sh as a daily cron job. Keeps the last 14 daily archives.
# Note: these sit on the same server. Hostinger's weekly snapshot is the off-server copy for now.
set -euo pipefail

DEST=/root/backups/daily
KEEP_DAYS=14
STAMP=$(date +%Y%m%d-%H%M)

mkdir -p "$DEST"
tar --warning=no-file-changed -czf "$DEST/docker-$STAMP.tar.gz" -C / docker /root/loop-digital-site/deploy 2>/dev/null || [ $? -eq 1 ]

# Prune old daily archives and old pre-deploy site copies
find "$DEST" -name 'docker-*.tar.gz' -mtime +$KEEP_DAYS -delete
find /root/loop-site-backups -mindepth 1 -maxdepth 1 -type d -mtime +30 -exec rm -rf {} + 2>/dev/null || true

echo "$(date -Is) backup ok: $DEST/docker-$STAMP.tar.gz ($(du -h "$DEST/docker-$STAMP.tar.gz" | cut -f1))" >> /var/log/loop-backup.log
