# Claude Code on Scrokroad models

```bash
export SCROKROAD_API_KEY=sk_sr_...   # a dedicated key with a spend limit
export SCROKROAD_MODEL=<model-id>    # exact id with tool support: https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=claude-code
source claude-code/env.sh
claude
```

`env.sh` sets the variables Claude Code reads:

| Variable | Value |
|---|---|
| `ANTHROPIC_BASE_URL` | `https://api.scrokroad.com` (origin only, **no `/v1`**) |
| `ANTHROPIC_AUTH_TOKEN` | your Scrokroad key |
| `ANTHROPIC_MODEL`, `ANTHROPIC_DEFAULT_OPUS_MODEL`, `ANTHROPIC_DEFAULT_SONNET_MODEL`, `ANTHROPIC_DEFAULT_HAIKU_MODEL`, `CLAUDE_CODE_SUBAGENT_MODEL` | a Scrokroad model id (optional per-slot overrides: `SCROKROAD_OPUS_MODEL`, `SCROKROAD_SONNET_MODEL`, `SCROKROAD_HAIKU_MODEL`, `SCROKROAD_SUBAGENT_MODEL`) |

## Pitfalls

- **Only the base URL set.** Claude Code still asks for its default Claude model and fails with
  `There's an issue with the selected model (...)`. Pin every slot (the script does).
- **A Claude model id** returns `404 model_not_found`; the message names the five variables above.
- **`/v1` in the base URL** produces `/v1/v1/messages` (404).
- **Cost display.** Claude Code's `total_cost_usd` / `/cost` is its own estimate. Your real charge is in the
  Scrokroad dashboard, or `GET /v1/requests/:id` with the `x-request-id` of a response.
- **Context.** Claude Code's system prompt and tool definitions are large (a one-line prompt sent about 15K input
  tokens in our test), and it assumes a 1M-token context for unknown ids. When a conversation outgrows the model's
  window, the gateway returns the standard "prompt is too long" error and Claude Code compacts.
- **Not available through any non-Anthropic endpoint:** Anthropic server tools (web search, code execution), the
  Messages API `mcp_servers` connector, PDF documents and signed thinking.

Docs: https://scrokroad.com/docs/coding-agents?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=claude-code
