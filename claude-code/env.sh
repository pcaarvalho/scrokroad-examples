# Point Claude Code at Scrokroad. Usage:
#   export SCROKROAD_API_KEY=sk_sr_...      # in your shell profile, never in a file you commit
#   export SCROKROAD_MODEL=<model-id>       # an id with tool support, from https://scrokroad.com/models
#   source claude-code/env.sh && claude
#
# Every model slot is pinned: Claude Code asks for different models for the main loop,
# the opus/sonnet/haiku/fable aliases and subagents, and Scrokroad serves open-weight models only.

if [ -z "${SCROKROAD_API_KEY:-}" ] || [ -z "${SCROKROAD_MODEL:-}" ]; then
  echo "Set SCROKROAD_API_KEY and SCROKROAD_MODEL first." >&2
  return 1 2>/dev/null || exit 1
fi

# Origin only: Claude Code appends /v1/messages itself (a trailing /v1 gives /v1/v1/messages, a 404).
export ANTHROPIC_BASE_URL="${SCROKROAD_ANTHROPIC_BASE_URL:-https://api.scrokroad.com}"
export ANTHROPIC_AUTH_TOKEN="$SCROKROAD_API_KEY"
export ANTHROPIC_MODEL="$SCROKROAD_MODEL"
export ANTHROPIC_DEFAULT_OPUS_MODEL="${SCROKROAD_OPUS_MODEL:-$SCROKROAD_MODEL}"
export ANTHROPIC_DEFAULT_SONNET_MODEL="${SCROKROAD_SONNET_MODEL:-$SCROKROAD_MODEL}"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="${SCROKROAD_HAIKU_MODEL:-$SCROKROAD_MODEL}"
export ANTHROPIC_DEFAULT_FABLE_MODEL="${SCROKROAD_FABLE_MODEL:-$SCROKROAD_MODEL}"
export CLAUDE_CODE_SUBAGENT_MODEL="${SCROKROAD_SUBAGENT_MODEL:-$SCROKROAD_MODEL}"

# Starting setup for models whose page lists the reasoning level "off": reasoning off, and at most 16,000 output
# tokens per request. Always both or neither: see "Reasoning and the output limit" in README.md.
if [ "${SCROKROAD_REASONING:-off}" != "on" ]; then
  export CLAUDE_CODE_EXTRA_BODY='{"thinking":{"type":"disabled"}}'
  export CLAUDE_CODE_MAX_OUTPUT_TOKENS="16000"
fi
