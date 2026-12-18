# n8n: Scrokroad through the built-in OpenAI credential

n8n's own **OpenAI** credential has a **Base URL** field. Point it at Scrokroad and the built-in **OpenAI Chat Model** works in AI Agents and Basic LLM Chains, with no community node.

## Setup

1. In n8n, go to **Credentials → Add credential → OpenAI**.
2. **API Key:** your Scrokroad key (create it in the Scrokroad console; a per-key spend limit is optional).
3. **Base URL:** `https://api.scrokroad.com/v1`
4. Click **Test**. n8n calls `GET /models`, which lists the models your key can call and runs no inference, so it costs nothing.
5. Add an **AI Agent** or **Basic LLM Chain** node, connect an **OpenAI Chat Model** to its *Chat Model* input, select the credential, and set **Model** to *By ID* with an exact id from the [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=n8n), for example `deepseek-v4.1-flash`.

Or import [`workflow.json`](workflow.json) (Webhook → Basic LLM Chain → OpenAI Chat Model), then select your credential on the model node and activate it:

```bash
curl -G http://localhost:5678/webhook/scrokroad-chat --data-urlencode "q=In one sentence: what is n8n?"
```

## Notes

- **Model by ID.** Set the model node's **Model** to *By ID* and type an exact Scrokroad id (that is how it was tested).
- **Tools.** AI Agent tools work: the model gets the tool definitions and n8n runs the tool calls.

## Tested

**Tested on 2026-12-18** with n8n 2.50.16 (npm, local) against production:
- the OpenAI credential test with the Base URL above: "Connection successful!";
- the same three nodes (Webhook → Basic LLM Chain → OpenAI Chat Model, `deepseek-v4.1-flash` by ID), created through n8n's REST API, activated and called through the webhook: a one-sentence answer. `workflow.json` is that workflow with the credential removed and the webhook path renamed; the import itself was not run.
