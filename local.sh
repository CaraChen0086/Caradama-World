#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ ! -x .venv/bin/python ]; then
 python3 -m venv .venv
 .venv/bin/python -m pip install -r requirements.txt
fi
.venv/bin/python photos.py &
worker=$!
.venv/bin/python balt.py &
balt=$!
trap 'kill "$worker" "$balt" 2>/dev/null || true' EXIT
npm run dev -- --strictPort
