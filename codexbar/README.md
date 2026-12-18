# CodexBar: Scrokroad balance in the macOS menu bar

[CodexBar](https://github.com/steipete/CodexBar) shows usage for AI providers in the menu bar and loads local
provider plugins. `scrokroad.ts` adds your Scrokroad credit balance.

## Install

1. Copy `scrokroad.ts` to `~/.config/codexbar/providers/`, or use **Settings → Plugins → Install…** in CodexBar.
2. Approve the plugin when CodexBar asks. It declares one origin, `https://api.scrokroad.com`.
3. Paste a Scrokroad API key in the plugin's **API key** setting. A key restricted by scopes needs access to `/v1/credits`.

## What it shows

One `GET https://api.scrokroad.com/v1/credits` per refresh. It is read-only, runs no inference and costs nothing.

| Row | Field | When |
|---|---|---|
| Available | `available_micros` | always |
| Held for running requests | `reserved_micros` | when above zero: the maximum cost held for requests in flight, released when they settle |
| Debt | `debt_micros` | when above zero |

- **Account-level balance:** these are your account's prepaid credits. If you set a spend limit on a key, the plugin does not show that key's remaining limit, because the endpoint doesn't return it.
- **Exact amounts:** money comes as integer micro-dollars and is formatted to the cent with exact integer arithmetic. The row is marked `dataConfidence: "exact"`.
- **Errors:** 401, 403, 429 and 5xx are mapped to CodexBar's classified errors (expired key, permission, rate limit, unavailable).

## Tested

**Tested on 2026-12-18:**
- 13 offline cases through a small harness that emulates the plugin API this file uses (`defineProvider`, `ctx.http.get`, `ctx.fail.*`): rounding, large values, non-integer and non-number fields, every error status.
- One live `GET /v1/credits` against production through the same harness: HTTP 200, the `Available` row rendered.

**Not yet tested inside the CodexBar app itself**, which was not installed on the test machine. If something differs there, please open an issue with the CodexBar version.

Scrokroad: https://scrokroad.com/?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=codexbar
