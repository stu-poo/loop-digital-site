#!/usr/bin/env bash
# One-off setup on the VPS (run as root after deploy.sh has pulled the repo):
#   bash /root/loop-digital-site/deploy/ops/install-ops.sh
# 1. Daily backups at 02:30 NZ time  2. Uptime Kuma at status.loopdigital.co.nz
set -euo pipefail
OPS=/root/loop-digital-site/deploy/ops

# 1. Daily backup cron (server clock is UTC; 13:30 UTC = 02:30 NZDT, 01:30 NZST)
install -m 755 "$OPS/daily-backup.sh" /usr/local/bin/loop-daily-backup
echo '30 13 * * * root /usr/local/bin/loop-daily-backup' > /etc/cron.d/loop-daily-backup
chmod 644 /etc/cron.d/loop-daily-backup
/usr/local/bin/loop-daily-backup && tail -1 /var/log/loop-backup.log

# 2. Uptime Kuma, copied next to the other Docker projects
mkdir -p /docker/uptime-kuma
cp "$OPS/uptime-kuma/docker-compose.yml" /docker/uptime-kuma/docker-compose.yml
(cd /docker/uptime-kuma && docker compose up -d)
echo "Uptime Kuma started. Open https://status.loopdigital.co.nz once DNS points there, and create the admin login."
