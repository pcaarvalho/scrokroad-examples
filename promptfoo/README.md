# promptfoo: Scrokroad through the OpenAI provider

promptfoo's `openai:chat:<model>` provider takes `apiBaseUrl` and `apiKeyEnvar`, so it can evaluate Scrokroad models (including uncensored variants for authorised red-team work) with no custom provider.

## Setup

```bash
export SCROKROAD_API_KEY=...              # never commit it; a per-key spend limit is optional
export SCROKROAD_MODEL=minimax-m3.1-flash # any exact id from the models page
```

promptfoo 0.128 needs Node.js `^22.22.2`, `^24.15.0` or `>=26`.

## Run

```bash
npx promptfoo@latest eval -c promptfooconfig.yaml --no-share
```

[`promptfooconfig.yaml`](promptfooconfig.yaml) runs two one-word questions with `icontains` assertions. The provider block is the part to reuse:

```yaml
providers:
  - id: openai:chat:{{ env.SCROKROAD_MODEL }}
    config:
      apiBaseUrl: https://api.scrokroad.com/v1
      apiKeyEnvar: SCROKROAD_API_KEY
      max_tokens: 64
```

Model ids and prices: [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=promptfoo). Use is governed by the [Acceptable Use Policy](https://scrokroad.com/acceptable-use?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=promptfoo).

## Notes

- With a reasoning model the output can start with the model's reasoning ("Thinking: …"), so prefer `icontains`-style assertions over exact matches.
- `--no-share` keeps results local.

## Tested

**Tested on 2026-12-18** with promptfoo 0.128.0 on Node.js 24.24.0 against production: the config above with `minimax-m3.1-flash` → "2 passed (100%)", 477 tokens.
