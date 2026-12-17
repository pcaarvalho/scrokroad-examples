# Budgets: keep an agent's spend bounded

How Scrokroad bills a request: before it runs, its maximum cost is held from your prepaid balance; afterwards the
actual tokens are charged and the rest returns at once. A request that fails before any output costs $0; a partial
response is charged for the prompt plus the output delivered; internal retries are never charged. The balance never
goes negative.

## 1. One key per agent, with a spend limit

Create the key in the console (API keys, or Console → MCP for MCP keys) and set its spend limit there. Every request
is checked against the limit before any model is contacted; one that would cross it is refused with
`402 spend_limit_exceeded` and is not charged. When a key reaches its limit, create a new key with a higher one.

## 2. Stop on 402: [`budget_stop.py`](budget_stop.py)

```bash
pip install -r budgets/requirements.txt
python budgets/budget_stop.py
```

With a key that has room it prints the usage; with a key whose limit is used up:

```text
Budget stop: 402 This API key has reached its spending limit. (request_id: req_..., path: /v1/messages, type: billing_error)
```

`max_tokens` sizes the hold: a very large value needs that much balance available even if the answer is short
(`402 insufficient_credits`).

## 3. Idempotent MCP replay: [`mcp-replay.ts`](mcp-replay.ts)

`run_inference` (the paid MCP tool) takes `max_cost_micros` (refuse at no charge if the worst-case estimate is
higher) and `idempotency_key` (a retry with the same key and arguments never runs or charges again).

```bash
cd budgets && npm install && npx tsx mcp-replay.ts
```

```text
first:  succeeded <charged_usd> req_...
replay: succeeded <same charged_usd> req_... (same id) replayed = true output = null
```

The replay returns the final status and charge, not the text (prompts and outputs are not stored).
With `MAX_COST_MICROS=100` the call is refused with `cost_limit_exceeded` and not charged. `max_cost_micros` caps the
worst-case estimate, not the final bill; the key's spend limit is the hard ceiling.

After a timeout or a lost response, repeat the call with the **same** `idempotency_key` first. Retry with a new key
only if the final charge was 0.

Docs: https://scrokroad.com/docs/mcp/billing?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=budgets
