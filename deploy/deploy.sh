#!/usr/bin/env bash
# Deploy loopdigital.co.nz from GitHub to the VPS web root.
# Run on the VPS as root:  bash /root/loop-digital-site/deploy/deploy.sh
# Pulls main, then copies the site files into the folder the loop-site-web-1 nginx container serves.
# preview/ (client demo pages) lives only on the server and is never touched.
set -euo pipefail

REPO_DIR=/root/loop-digital-site
WEB_ROOT=/docker/loop-site/site
BACKUP_DIR=/root/loop-site-backups/$(date +%Y%m%d-%H%M%S)

if [ ! -d "$REPO_DIR/.git" ]; then
  git clone https://github.com/stu-poo/loop-digital-site "$REPO_DIR"
fi
git -C "$REPO_DIR" fetch --quiet origin main
git -C "$REPO_DIR" reset --quiet --hard origin/main

mkdir -p "$BACKUP_DIR"
cp -a "$WEB_ROOT"/. "$BACKUP_DIR"/
echo "Backup of current site: $BACKUP_DIR"

rsync -a --exclude '.git' --exclude 'deploy/' --exclude 'README.md' --exclude '.gitignore' \
  --exclude 'preview/' "$REPO_DIR"/ "$WEB_ROOT"/

# nginx (in the container) must be able to read every file and enter every folder
find "$WEB_ROOT" -type d -exec chmod 755 {} +
find "$WEB_ROOT" -type f -exec chmod 644 {} +

echo "Deployed $(git -C "$REPO_DIR" rev-parse --short HEAD) to $WEB_ROOT"
