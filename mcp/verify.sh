#!/usr/bin/env sh
# Free check: calls list_models on the Scrokroad MCP server. The key is read from the
# environment and passed on stdin, so it never appears in the process list.
set -eu
: "${SCROKROAD_API_KEY:?Set SCROKROAD_API_KEY first}"
URL="${SCROKROAD_MCP_URL:-https://api.scrokroad.com/mcp}"
printf 'Authorization: Bearer %s\n' "$SCROKROAD_API_KEY" | curl -sS -H @- \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -H 'mcp-protocol-version: 2025-11-25' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"list_models","arguments":{"limit":3}}}' \
  "$URL"
echo
