# Python, Anthropic SDK (Messages API)

```bash
pip install -r requirements.txt
export SCROKROAD_API_KEY=sk_sr_... SCROKROAD_MODEL=<model-id>
python main.py
```

Base URL `https://api.scrokroad.com`: the origin, **without `/v1`** (the SDK appends `/v1/messages`). Override with
`SCROKROAD_ANTHROPIC_BASE_URL`. The same key works for both APIs.
