#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/.."
mkdir -p docs/current
failed=0
run(){ local name=$1; shift; "$@" >"docs/current/$name.txt" 2>&1; local rc=$?; echo "$name exit=$rc"; if [ "$rc" != 0 ]; then failed=1; fi; }
run backend bash -c 'cd backend && PYTHONPATH=. python -m pytest -q'
run web bash -c 'cd web && npm run build'
run mobile bash -c 'cd mobile && flutter analyze && flutter test'
run jpl bash -c 'cd backend && python verify_jpl.py'
exit "$failed"