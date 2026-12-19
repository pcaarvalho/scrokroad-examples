# Bruno: the Scrokroad API as a collection

Seven ready-to-run requests for [Bruno](https://www.usebruno.com): list models, Chat Completions, Responses, Anthropic Messages, count tokens, look up a request, and limits.

[<img src="https://fetch.usebruno.com/button.svg" alt="Fetch in Bruno" width="130" height="30">](https://fetch.usebruno.com?url=https://github.com/pcaarvalho/scrokroad-examples.git)

The button clones this repository and lets you pick the collection. Or clone it yourself and open this folder in Bruno.

## Setup

1. Create a `.env` file in this folder (it is git-ignored):

   ```bash
   SCROKROAD_API_KEY=sk_sr_...
   SCROKROAD_MODEL=your-model-id   # an exact id from the models page
   ```

   Model ids: [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=bruno).
2. Select the **Production** environment.
3. Run **List models** first. It runs no inference and costs nothing.

From the command line:

```bash
cd bruno
npx @usebruno/cli run --env Production
```

## Notes

- **Cost.** Chat completion, Response and Message are paid. `max_tokens` sizes the hold on your balance, so it is kept small.
- **Get request** reads the id saved by **Chat completion**; run that one first.
- **Responses is stateless.** Send the whole conversation each time.

## Other clients

The same API is described in OpenAPI 3.1 at https://scrokroad.com/openapi.json. Insomnia, Hoppscotch and code generators can import that file; fill in `model` and `messages` after importing.

## Tested

**Tested on 2026-12-19** with Bruno CLI 4.4.0 against production, model `deepseek-v4.1-flash`: 7 of 7 requests returned 200. The desktop app and the Fetch in Bruno button were not run.
