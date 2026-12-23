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
| `ANTHROPIC_MODEL`, `ANTHROPIC_DEFAULT_OPUS_MODEL`, `ANTHROPIC_DEFAULT_SONNET_MODEL`, `ANTHROPIC_DEFAULT_HAIKU_MODEL`, `ANTHROPIC_DEFAULT_FABLE_MODEL`, `CLAUDE_CODE_SUBAGENT_MODEL` | a Scrokroad model id (optional per-slot overrides: `SCROKROAD_OPUS_MODEL`, `SCROKROAD_SONNET_MODEL`, `SCROKROAD_HAIKU_MODEL`, `SCROKROAD_FABLE_MODEL`, `SCROKROAD_SUBAGENT_MODEL`) |
| `CLAUDE_CODE_EXTRA_BODY` | `{"thinking":{"type":"disabled"}}`: reasoning off |
| `CLAUDE_CODE_MAX_OUTPUT_TOKENS` | `16000`: at most 16,000 output tokens per request |

## Reasoning and the output limit

The last two variables are a starting setup for models whose page lists the reasoning level `off`.

- **Why the limit:** the gateway holds the maximum cost of each request while it runs. Claude Code otherwise asks for up
  to 32,000 tokens for the session title and for your first message at the same time, and a very small balance does not
  cover both: the message gets a `402`.
- **Why reasoning is off:** In our test of 2026-12-22 on DeepSeek V4.1 Flash 1214 Uncensored, the same request took 17 to 34 seconds with reasoning off (3 runs);
  with it on, two runs took 206 and 230 seconds and one had no answer after 280.
  The trade-off is that some answers can be shallower: in OpenCode, asked about a Docker file, 1 of 3 answers with reasoning on clearly warned about an existing database, and none of 3 did with it off.
- **To turn reasoning on, or for a model without `off`:** `export SCROKROAD_REASONING=on` in a new shell before you source
  `env.sh`. It leaves out both variables: with reasoning, one answer can pass 16,000 tokens, and each request holds more
  of your balance.
- `MAX_THINKING_TOKENS=0` is not enough: Claude Code still sends its effort level, which keeps reasoning on.

## Pitfalls

- **Only the base URL set.** Claude Code still asks for its default Claude model and fails with
  `There's an issue with the selected model (...)`. Pin every slot (the script does).
- **A Claude model id** returns `404 model_not_found`; the message names the variables to set.
- **`/v1` in the base URL** produces `/v1/v1/messages` (404).
- **Cost display.** Claude Code's `total_cost_usd` / `/cost` is its own estimate. Your real charge is in the
  Scrokroad dashboard, or `GET /v1/requests/:id` with the `x-request-id` of a response.
- **Context.** Claude Code's system prompt and tool definitions are large (a one-line prompt sent about 15K input
  tokens in our test), and it assumes a 1M-token context for unknown ids. When a conversation outgrows the model's
  window, the gateway returns the standard "prompt is too long" error and Claude Code compacts.
- **Not available through any non-Anthropic endpoint:** Anthropic server tools (web search, code execution), the
  Messages API `mcp_servers` connector, PDF documents and signed thinking.

Tested with Claude Code 2.1.356 on 2026-12-23.

Docs: https://scrokroad.com/docs/coding-agents?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=claude-code
