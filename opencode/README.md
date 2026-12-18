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

## Background service and your key

OpenCode 2.x serves `opencode run` from a long-lived background service. That service keeps the environment it
started with, so a key you export later in your shell does not reach it, and the gateway answers
`Invalid API key` (401). Either:

- run with a private server: `opencode run --standalone …`, or
- put `export SCROKROAD_API_KEY=…` in your shell profile and restart the background service.

Tested with OpenCode 2.4.5. The base URL for OpenAI-compatible clients includes `/v1`.

Docs: https://scrokroad.com/docs/coding-agents?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=opencode
