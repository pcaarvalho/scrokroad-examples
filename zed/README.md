# Zed: Scrokroad as an OpenAI-compatible provider

Zed's Agent Panel can use any OpenAI-compatible API declared under `language_models.openai_compatible` in `settings.json`.

## Setup

1. Merge [`settings.json`](settings.json) into your Zed settings (**Zed → Settings → Open Settings**):

   ```json
   {
     "language_models": {
       "openai_compatible": {
         "scrokroad": {
           "api_url": "https://api.scrokroad.com/v1",
           "available_models": [
             { "name": "deepseek-v4.1-flash", "display_name": "DeepSeek V4.1 Flash (Scrokroad)", "max_tokens": 1048576,
               "capabilities": { "tools": true, "images": false } }
           ]
         }
       }
     }
   }
   ```

2. Provide the key without putting it in `settings.json`. Either enter it in the Agent Panel's provider settings (stored in the system keychain), or start Zed with `SCROKROAD_API_KEY` set: Zed derives the variable name from the provider id `scrokroad`. A per-key spend limit is optional.
3. Pick the model in the Agent Panel.

Add one `available_models` entry per model id you want. All listed Scrokroad models have a 1,048,576-token context window. Exact ids and capabilities: [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=zed). Images are accepted as base64 data URLs only, so the example leaves `images` off.

## Status

**Documented, not run.** The structure follows Zed's "Use API Access → OpenAI-Compatible Endpoints" docs read on 2026-12-18 (Zed v1.57.0 was the latest release that day). Zed was not installed on the test machine.
