#!/usr/bin/env bash
# Run from project root after: netlify login && netlify link
set -euo pipefail

if [[ ! -f .env.local ]]; then
  echo "Missing .env.local"
  exit 1
fi

echo "Setting Netlify production environment variables..."

while IFS= read -r line || [[ -n "$line" ]]; do
  [[ -z "$line" || "$line" =~ ^# ]] && continue
  key="${line%%=*}"
  value="${line#*=}"
  netlify env:set "$key" "$value" --context production
done < .env.local

netlify env:set AUTH_URL "https://letitapply.netlify.app" --context production
netlify env:set AUTH_TRUST_HOST "true" --context production

echo "Done. Redeploy with: netlify deploy --prod --build"
