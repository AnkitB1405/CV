#!/usr/bin/env bash
# Renders index.html to ../public/Ankit_Bembalgi.pdf. Needs Chrome, uv and poppler-utils.
set -euo pipefail
cd "$(dirname "$0")"
chrome=${CHROME:-$(ls ~/.cache/puppeteer/chrome-headless-shell/*/*/chrome-headless-shell | tail -1)}
tmp=$(mktemp --suffix=.pdf); trap 'rm -f "$tmp"' EXIT
# hinting=none matters: hinted glyph widths shift the line breaks.
"$chrome" --headless --disable-gpu --font-render-hinting=none --no-pdf-header-footer \
  --virtual-time-budget=8000 --print-to-pdf="$tmp" index.html
pdfinfo "$tmp" | grep -q '^Pages: *1$' || { echo "resume is no longer one page" >&2; exit 1; }
uv run -q --no-project --with pypdf python - "$tmp" ../public/Ankit_Bembalgi.pdf <<'PY'
import sys
from pypdf import PdfWriter
w = PdfWriter(clone_from=sys.argv[1])
me = 'Ankit Bembalgi'
w.metadata = {'/Title': me + ' - Resume', '/Subject': 'Resume', '/Author': me, '/Creator': me, '/Producer': me}
w.write(sys.argv[2])
PY
