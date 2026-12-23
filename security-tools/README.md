# Scrokroad with open-source security tools
For authorised security work only: https://scrokroad.com/acceptable-use
Status: config shapes taken from each tool's README; **not yet run end-to-end.** Strix's `openai/` prefix and PentestAgent's variable name are LiteLLM conventions: confirm on first run, and open an issue here if something differs.

## Strix (README: STRIX_LLM, LLM_API_KEY, LLM_API_BASE; LiteLLM model naming)
export STRIX_LLM="openai/<model-id>"
export LLM_API_KEY="$SCROKROAD_API_KEY"
export LLM_API_BASE="https://api.scrokroad.com/v1"

## PentestAgent (README: OPENAI_API_BASE; ANTHROPIC_API_BASE for Anthropic-compatible)
OPENAI_API_BASE=https://api.scrokroad.com/v1

## RAPTOR (docs/model-brokers.md: local core/llm/model_brokers/registry.json)
{ "version": 1, "brokers": [ { "name": "scrokroad",
  "upstream_base_url": "https://api.scrokroad.com", "api_path": "/v1" } ] }

## Claude Code (verified client; https://scrokroad.com/docs/coding-agents?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=security-tools)
export ANTHROPIC_BASE_URL=https://api.scrokroad.com
export ANTHROPIC_AUTH_TOKEN="$SCROKROAD_API_KEY"
export ANTHROPIC_MODEL=<model-id>   # pin every model slot to the same id
# Both, for models whose page lists the reasoning level "off"; neither otherwise. Why: ../claude-code/README.md
export CLAUDE_CODE_EXTRA_BODY='{"thinking":{"type":"disabled"}}'
export CLAUDE_CODE_MAX_OUTPUT_TOKENS="16000"

Model ids and prices: https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=security-tools
