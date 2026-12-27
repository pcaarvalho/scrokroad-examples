# Scrokroad examples

[![check](https://github.com/pcaarvalho/scrokroad-examples/actions/workflows/check.yml/badge.svg)](https://github.com/pcaarvalho/scrokroad-examples/actions/workflows/check.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Minimal, runnable examples for [Scrokroad](https://scrokroad.com/?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme), an uncensored model API: uncensored DeepSeek, GLM, Kimi and Qwen open-weight models, plus original DeepSeek, Kimi and MiniMax, through OpenAI- and Anthropic-compatible endpoints, for security teams, red teamers, researchers and builders. Prepaid USD credits; every charge on the record.

> Maintained by the Scrokroad team. MIT licensed. Public Beta, in production, with open signup and paid usage from day one.

## Endpoints

| API | Base URL |
|---|---|
| OpenAI Chat Completions | `https://api.scrokroad.com/v1` |
| Anthropic Messages | `https://api.scrokroad.com` (the SDK appends `/v1/messages`) |
| MCP server (Streamable HTTP) | `https://api.scrokroad.com/mcp` |

One key works for all three. Streaming and tool calls are supported.

## Setup

1. [Create an account](https://scrokroad.com/signup?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme) and add credits ($5 to $500 per top-up; credit never expires).
2. Create an API key (a per-key spend limit is optional). Keys are shown once and stored only as a hash.
3. Pick an exact model id on the [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme).
4. Export both values. Every example reads them from the environment:

```bash
export SCROKROAD_API_KEY=sk_sr_...   # never commit it; see .env.example
export SCROKROAD_MODEL=qwen4-35b-uncensored   # or any id from the models page
```

First call (OpenAI-style Chat Completions):

```bash
curl https://api.scrokroad.com/v1/chat/completions \
  -H "Authorization: Bearer $SCROKROAD_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"model\": \"$SCROKROAD_MODEL\", \"max_tokens\": 64, \"reasoning_effort\": \"none\", \"messages\": [{\"role\": \"user\", \"content\": \"Say hello in five words.\"}]}"
```

`max_tokens` sizes the hold on your balance, so keep it small for a first test. `reasoning_effort: "none"` turns reasoning off on the models that support it (see each model page), so the short answer is not spent on reasoning tokens. Listing models (`GET /v1/models`) runs no inference and costs nothing.

## Examples

| Folder | What it shows |
|---|---|
| [`claude-code/`](claude-code) | Claude Code on Scrokroad models: `env.sh` pins every model slot and starts with reasoning off and an output limit. Covers the pitfalls (missing pins, `/v1` in the base URL, cost display). |
| [`opencode/`](opencode) | `opencode.jsonc` with `{env:…}` substitution, reasoning off and an output limit, plus the background-service / `--standalone` note. |
| [`python-openai/`](python-openai) | OpenAI Python SDK, base URL `…/v1`. |
| [`python-anthropic/`](python-anthropic) | Anthropic Python SDK, base URL without `/v1`. |
| [`node-openai/`](node-openai) | OpenAI JS SDK with streaming. |
| [`langchain/`](langchain) | LangChain `ChatOpenAI`: invoke, stream with usage, tool call. |
| [`n8n/`](n8n) | n8n's built-in OpenAI credential with Scrokroad's Base URL: AI Agent / LLM Chain, plus an importable workflow. |
| [`bruno/`](bruno) | Bruno collection: models, Chat Completions, Responses, Messages, count tokens, request lookup, limits. Run end-to-end with the Bruno CLI. |
| [`codexbar/`](codexbar) | Local CodexBar plugin: your credit balance in the macOS menu bar (one free `GET /v1/credits`). |
| [`mcp/`](mcp) | MCP configs for Claude Code, Cursor and VS Code (Copilot), plus a free `verify.sh`. |
| [`docker-agent/`](docker-agent) | Docker Agent's built-in `scrokroad` provider: basic, image input (`capabilities.image`) and reasoning off (`extra_body`). Run end-to-end. |
| [`goose/`](goose) | Goose declarative custom provider (`scrokroad.json`). |
| [`inspect-ai/`](inspect-ai) | Inspect AI evals with `--model openai-api/scrokroad/<model>` (no plugin). Run end-to-end. |
| [`promptfoo/`](promptfoo) | promptfoo `openai:chat` provider with `apiBaseUrl`. Run end-to-end. |
| [`librechat/`](librechat) | LibreChat custom endpoint in `librechat.yaml`. Documented, not run. |
| [`zed/`](zed) | Zed Agent Panel, `language_models.openai_compatible`. Documented, not run. |
| [`openhands/`](openhands) | OpenHands LLM settings: `openai/<model>` + Base URL. Documented, not run. |
| [`security-tools/`](security-tools) | Base-URL settings for Strix, PentestAgent and RAPTOR (authorised security work only; config shapes, not yet run end-to-end). |
| [`budgets/`](budgets) | Per-key spend limits, stopping on `402`, and an idempotent MCP `run_inference` replay. |

Claude Code and OpenCode are verified with real tool-calling sessions. The OpenAI and Anthropic SDKs (Python, JS/TS) are tested unmodified. Each folder's README names the client version it was tested with.

## How billing works (short)

Before a request runs, its maximum cost is held. Afterwards the actual tokens are charged and the rest returns at once. A request that fails before output costs $0. A partial response is charged for the prompt plus the output delivered. Internal retries are never charged, and the balance never goes negative. Details: [docs/billing](https://scrokroad.com/docs/billing?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme).

## Privacy

Scrokroad never stores your prompts or completions. They pass through the gateway in memory and are discarded when the request ends. Only billing metadata is kept (token counts, model, cost, timestamps).

## Acceptable use

Uncensored models have refusal behaviour removed from the weights; otherwise they are the same model. All use is governed by the [Acceptable Use Policy](https://scrokroad.com/acceptable-use?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme).

## Links

- Docs: https://scrokroad.com/docs/quickstart?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme
- Coding agents: https://scrokroad.com/docs/coding-agents?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme
- MCP: https://scrokroad.com/docs/mcp?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme
- Dify: install the [Scrokroad plugin from the Dify Marketplace](https://marketplace.dify.ai/plugin/pcaarvalho/scrokroad) and paste your key. Setup and what was tested: https://scrokroad.com/docs/integrations/dify?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=readme-dify
- Contact: hello@scrokroad.com · X: [@Scrokroad](https://x.com/Scrokroad)
- Security reports: see [SECURITY.md](SECURITY.md)

License: [MIT](LICENSE).
