# Scrokroad MCP server

Remote MCP server at `https://api.scrokroad.com/mcp` (Streamable HTTP, API-key auth). Tools:
`list_models`, `get_pricing`, `get_balance`, `get_usage` (free) and `run_inference` (paid, charges your prepaid credits).

The key always comes from the `SCROKROAD_API_KEY` environment variable of the shell that starts the client,
so these files hold no secret and can be committed.

| Client | File | Where it goes |
|---|---|---|
| Claude Code | [`claude-code/.mcp.json`](claude-code/.mcp.json) | project root (`.mcp.json`) |
| Cursor | [`cursor/mcp.json`](cursor/mcp.json) | `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project). Note Cursor's `${env:…}` syntax |
| VS Code (Copilot) | [`vscode/mcp-config.json`](vscode/mcp-config.json) | `~/.copilot/mcp-config.json`, or `.mcp.json` at a workspace root |

For read tools any key works. For `run_inference`, create a key with the **Read + paid inference** preset and a
spend limit (Console → MCP).

Check the connection for free: `./mcp/verify.sh` (calls `list_models`). Then restart or reload the client and ask
it to call `list_models`. Do not ask for `run_inference` until you mean to pay for a call.

Calling `run_inference` from code with a cost cap and an idempotent retry: [`../budgets/mcp-replay.ts`](../budgets/mcp-replay.ts).

Status per client (Claude Code verified in production; Cursor and VS Code documented from the clients' own docs):
https://scrokroad.com/docs/mcp?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=mcp
