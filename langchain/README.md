# LangChain (Python), `ChatOpenAI`

Scrokroad is listed in the LangChain docs as an OpenAI-compatible provider used through `ChatOpenAI`.

```bash
pip install -r requirements.txt
export SCROKROAD_API_KEY=sk_sr_... SCROKROAD_MODEL=qwen4-35b-uncensored
python main.py
```

`main.py` runs one `invoke`, one `stream` (token usage through `stream_usage=True`) and one `bind_tools` call.
- Base URL `https://api.scrokroad.com/v1` (with `/v1`). Override it with `SCROKROAD_BASE_URL`.
- `extra_body={"reasoning_effort": "none"}` turns reasoning off on models that support it.

Tested 2026-12-18 with langchain-openai 1.8.11 and langchain-core 1.9.5 on `qwen4-35b-uncensored`: all three steps passed (3 requests, US$0.000047).
