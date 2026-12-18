# OpenHands: Scrokroad through the OpenAI-compatible settings

OpenHands talks to any OpenAI-compatible API through its LLM settings, using the `openai/` model prefix plus a Base URL. This works with the OpenHands release you already run, so no new LiteLLM version is needed.

## Setup (UI)

1. **Settings → LLM**, then turn on **Advanced**.
2. **Custom Model:** `openai/<model-id>`, for example `openai/deepseek-v4.1-flash`. The `openai/` prefix is required.
3. **Base URL:** `https://api.scrokroad.com/v1`
4. **API Key:** your Scrokroad key (a per-key spend limit is optional; agent sessions send many requests, so a limit is a good idea).
5. Save and start a conversation.

Exact model ids, context windows and prices: [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=openhands).

## Status

**Documented, not run.** The field names and the `openai/` prefix rule come from OpenHands' "OpenAI" LLM docs (Custom Model / Base URL / API Key under Advanced), read on 2026-12-18. The OpenHands CLI needs Python 3.12, which was not available on the test machine, so no session was run.
