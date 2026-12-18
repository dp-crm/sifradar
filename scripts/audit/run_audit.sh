#!/bin/bash
# Cross-device audit of the SIF Radar site. Run from the repo root:  bash scripts/audit/run_audit.sh [quick]
# Needs: pip install playwright pillow; python3 -m playwright install chromium webkit firefox
# Reports sideways scroll, clipped or off-screen content, overlapping floating buttons, small tap targets, tiny text, broken images and script errors.
cd "$(dirname "$0")/../.."
export AUDIT_OUT=${AUDIT_OUT:-/tmp/sifradar_audit}
rm -rf "$AUDIT_OUT"; mkdir -p "$AUDIT_OUT"
(python3 scripts/audit/serve.py &) ; sleep 2
if [ "$1" = "quick" ]; then CFGS="ios android winpc"; else CFGS="ios android winpc mac ff light lightc"; fi
for c in $CFGS; do python3 scripts/audit/audit.py $c & if (( $(jobs -r | wc -l) >= 2 )); then wait -n; fi; done; wait
python3 scripts/audit/report.py
pkill -f scripts/audit/serve.py
echo "Screenshots: $AUDIT_OUT/shots"
