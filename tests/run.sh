#!/bin/bash
# Runs the real server and database on this computer, with a stand-in for Google.
cd "$(dirname "$0")/.." && rm -rf .wrangler/state
python3 tests/google.py & G=$!
python3 tests/stripe.py & S=$!
setsid env -u HTTPS_PROXY -u HTTP_PROXY -u https_proxy -u http_proxy node_modules/.bin/wrangler dev --port 8787 --local-upstream localhost:8787 --var GOOGLE_CLIENT_ID:cid --var GOOGLE_CLIENT_SECRET:shh --var GOOGLE_AUTH_URL:http://127.0.0.1:8790/ --var GOOGLE_TOKEN_URL:http://127.0.0.1:8790/ --var STRIPE_SECRET_KEY:sk_test_local --var STRIPE_WEBHOOK_SECRET:whsec_local --var STRIPE_API:http://127.0.0.1:8791 >/tmp/wr.log 2>&1 & W=$!
for i in $(seq 40); do curl -s -o /dev/null localhost:8787/api/start && break; sleep 1; done
python3 tests/test_site.py; python3 tests/test_api.py; python3 tests/test_cancel.py; python3 tests/test_money.py; python3 tests/test_pages.py
kill $G $S; kill -- -$W; wait 2>/dev/null
