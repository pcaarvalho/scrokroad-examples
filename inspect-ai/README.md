# Inspect AI: Scrokroad through the `openai-api` provider

[Inspect AI](https://inspect.aisi.org.uk/) has a generic OpenAI-compatible provider. A model named `openai-api/<service>/<model>` reads `<SERVICE>_API_KEY` and `<SERVICE>_BASE_URL` from the environment, so Scrokroad works with no plugin and no code change.

## Setup

```bash
pip install inspect-ai openai
export SCROKROAD_API_KEY=...                         # never commit it; a per-key spend limit is optional
export SCROKROAD_BASE_URL=https://api.scrokroad.com/v1
export SCROKROAD_MODEL=minimax-m3.1-flash            # any exact id from the models page
```

## Run

```bash
inspect eval hello.py --model openai-api/scrokroad/$SCROKROAD_MODEL --max-tokens 64
```

[`hello.py`](hello.py) is a two-sample task scored with `includes()`. Swap in your own task; the `--model` string is the only Scrokroad-specific part. Model ids, context windows and prices: [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=inspect-ai).

## Notes

- `--max-tokens` sizes the hold on your balance, so keep it small while testing.

## Tested

**Tested on 2026-12-18** with inspect-ai 0.3.298 and openai 3.74.0 (Python 3.11) against production: `inspect eval hello.py --model openai-api/scrokroad/minimax-m3.1-flash --max-tokens 64` → 2 samples, `accuracy 1.000`, 466 tokens in total.
