# LibreChat: Scrokroad as a custom endpoint

LibreChat adds OpenAI-compatible APIs as **custom endpoints** in `librechat.yaml`.

## Setup

1. Add the key to LibreChat's `.env` (never commit it; a per-key spend limit is optional):

   ```bash
   SCROKROAD_API_KEY=...
   ```

2. Merge [`librechat.yaml`](librechat.yaml) into yours under `endpoints.custom`:

   ```yaml
   endpoints:
     custom:
       - name: "Scrokroad"
         apiKey: "${SCROKROAD_API_KEY}"
         baseURL: "https://api.scrokroad.com/v1"
         models:
           default: ["deepseek-v4.1-flash", "qwen4-35b-uncensored"]
           fetch: true
         titleConvo: true
         titleModel: "deepseek-v4.1-flash"
         modelDisplayLabel: "Scrokroad"
   ```

3. Restart LibreChat and pick **Scrokroad** in the endpoint menu.

`models.fetch: true` lists the models your key can call through `GET /v1/models`, which runs no inference and costs nothing. The `default` list is used if fetching fails. Exact ids: [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=librechat).

## Status

**Documented, not run.** The keys come from LibreChat's custom-endpoint reference (`name`, `apiKey`, `baseURL`, `models.default`, `models.fetch`, `titleConvo`, `titleModel`, `modelDisplayLabel`), read on 2026-12-18. LibreChat itself (Docker stack with MongoDB) was not started for this example.
