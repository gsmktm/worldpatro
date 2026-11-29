#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
command -v docker >/dev/null || { echo 'Docker required'; exit 1; }
if [ ! -f .env ]; then
  (umask 077; python3 - <<'PY'
import secrets,base64
from pathlib import Path
Path('.env').write_text('POSTGRES_PASSWORD='+secrets.token_hex(24)+'\nPROFILE_KEY='+base64.urlsafe_b64encode(secrets.token_bytes(32)).decode()+'\n')
PY
  )
fi
docker compose up --build -d