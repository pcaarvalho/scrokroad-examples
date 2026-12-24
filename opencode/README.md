# OpenCode on Scrokroad models

1. Copy [`opencode.jsonc`](opencode.jsonc) to your project root.
2. Export the key and model id (exact id from https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=opencode):

```bash
export SCROKROAD_API_KEY=sk_sr_...
export SCROKROAD_MODEL=<model-id>
opencode run --standalone "Review README.md and suggest one improvement."
```

The config reads both values with OpenCode's `{env:…}` substitution, so it holds no key. The model is referenced as
`scrokroad/<model-id>`; a custom provider does not discover models, so every id you want must be listed under
`models` (add more entries by hand if you switch between models).

## Reasoning, the output limit and session titles

- **The title agent is off** because OpenCode 2.x sends that request without an output limit, so it can hold your whole
  balance and your first message gets a `402`. With more than a small balance you can remove the `agents` line to get
  session titles back.
- **`reasoningEffort` and `limit`** are a starting setup for models whose page lists the reasoning level `off`: reasoning off
  and at most 16,000 output tokens per request. For other models, or to turn reasoning on, remove both together: with
  reasoning, one answer can pass 16,000 tokens.
- In our test of 2026-12-22 on DeepSeek V4.1 Flash 1214 Uncensored, two requests took 17 to 40 seconds with reasoning off and 40 to
  150 with it on (6 runs each). The trade-off is that some answers can be shallower: in OpenCode, asked about a Docker file, 1 of 3 answers with reasoning on clearly warned about an existing database, and none of 3 did with it off.
- `context` is the model's `context_length` in `GET /v1/models`.

## Test result: fix a failing test

On December 23, 2026, we ran OpenCode 2.6.4 with DeepSeek V4.1 Flash 1214 Uncensored (`deepseek-v4.1-flash-uncensored`) in
production, reasoning off, three times. We asked it to run a failing test, fix the code without changing the test, and run
the test again.

- In 3 of 3 runs it fixed the code and the test passed.
- In 2 of the 3 it skipped the first test run we had asked for.
- The three runs cost $0.01 in total.

It is one small task, so it does not show how the model does on larger work.

Setup for this model: https://scrokroad.com/guides/opencode/deepseek-v4.1-flash-uncensored?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=opencode-result

## Background service and your key

OpenCode 2.x serves `opencode run` from a long-lived background service. That service keeps the environment it
started with, so a key you export later in your shell does not reach it, and the gateway answers
`Invalid API key` (401). Either:

- run with a private server: `opencode run --standalone …`, or
- put `export SCROKROAD_API_KEY=…` in your shell profile and restart the background service.

Tested with OpenCode 2.4.5; the current config with OpenCode 2.6.4 on 2026-12-23. The base URL for OpenAI-compatible clients includes `/v1`.

Docs: https://scrokroad.com/docs/coding-agents?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=opencode
