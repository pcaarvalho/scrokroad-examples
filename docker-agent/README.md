# Docker Agent

Scrokroad is a built-in provider in [Docker Agent](https://github.com/docker/docker-agent): set `provider: scrokroad` (or prefix a model id with `scrokroad/`) and export your key. No base URL or custom provider block is needed.

> The provider was merged into Docker Agent's `main` on 2026-12-18 (docker/docker-agent#5260) and is expected in the first release after v1.172.0. Releases up to v1.172.0 do not know `provider: scrokroad`; until the next release, build Docker Agent from `main` to use these files.

```bash
export SCROKROAD_API_KEY=sk_sr_...   # never commit it
docker agent run --exec basic.yaml "Explain what a CSRF token protects against."
```

Model ids and per-token prices are on the [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=docker-agent). Use the id exactly as shown.

## Files

| File | What it shows |
|---|---|
| [`basic.yaml`](basic.yaml) | Named model on the built-in provider, with filesystem access limited to the current directory. |
| [`vision.yaml`](vision.yaml) | Image input: `capabilities: {image: true}` on `minimax-m3.1-flash`. |
| [`fast.yaml`](fast.yaml) | Reasoning off: `reasoning_effort: none` through `provider_opts.extra_body` on `deepseek-v4.1-flash`. |

The shortest form is inline, with no `models:` block:

```yaml
agents:
  root:
    model: scrokroad/deepseek-v4.1-flash
    instruction: You are a helpful assistant.
```

## Images

Scrokroad is not in Docker Agent's embedded models.dev catalog, so Docker Agent treats Scrokroad models as text-only and **drops attached images before the request is sent**. `vision.yaml` sets `capabilities.image: true` to keep them:

```bash
docker agent run --exec --attach screenshot.png vision.yaml "What does this screenshot show?"
```

Only set it for models whose page says **Image input: yes**. `glm-5.3-uncensored` is text only. `--attach` sends a local file as a base64 data URL, which is the only image form Scrokroad accepts; remote image URLs are rejected.

## Reasoning off

Docker Agent's `thinking_budget` does not send `reasoning_effort` to Scrokroad, so `fast.yaml` passes it in the request body:

```yaml
provider_opts:
  extra_body:
    reasoning_effort: none
```

Use it only with models whose page lists the **off** reasoning level, for example `deepseek-v4.1-flash`, `deepseek-v4.1-flash-uncensored` and `qwen4-35b-uncensored`.

## Notes

- A request without balance is refused before inference with `402 insufficient_credits` and is not charged: add credits in the console.
- Docker Agent collects anonymous usage data by default; set `TELEMETRY_ENABLED=false` to turn it off.
- Requests carry `User-Agent: Cagent/<version> (<os>; <arch>)`.
- On our `basic.yaml` run, Docker Agent sent a second, longer request to the same model after the answer (it looks like session-title generation; not confirmed). It ended unfinished and was billed for its prompt and the output delivered, US$0.000086.
- Embeddings are not available on Scrokroad, so leave RAG embedding models on another provider.

Status: run end-to-end on 2026-12-18 against production with Docker Agent built from `main` at d346ea1: `basic.yaml` (text), `vision.yaml` (an attached PNG, answered correctly) and `fast.yaml` (no reasoning tokens). Without `capabilities.image`, the captured request had no image part. To be re-run with the first release binary that includes the provider.
