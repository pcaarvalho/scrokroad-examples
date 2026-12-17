// run_inference with a cost cap, then an idempotent replay that never runs or charges twice.
// SCROKROAD_API_KEY: a key with the inference:execute permission and a spend limit.
import { randomUUID } from "node:crypto";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";

const url = new URL(process.env.SCROKROAD_MCP_URL ?? "https://api.scrokroad.com/mcp");
const client = new Client({ name: "budget-demo", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(url, {
  requestInit: { headers: { Authorization: "Bearer " + process.env.SCROKROAD_API_KEY } },
}));

interface InferenceResult {
  status: string;
  request_id: string;
  replayed?: boolean;
  output: unknown;
  cost: { charged_usd: string };
}

async function runInference(args: Record<string, unknown>) {
  const result = await client.callTool({ name: "run_inference", arguments: args });
  if (result.isError) {
    // A tool failure is a result with isError, not an exception.
    const [first] = result.content as Array<{ text?: string }>;
    const { error } = JSON.parse(first?.text ?? "{}");
    throw new Error(`${error?.code}: ${error?.message}`);
  }
  return result.structuredContent as InferenceResult;
}

const args = {
  model: process.env.SCROKROAD_MODEL,
  messages: [{ role: "user", content: "Say hello in five words." }],
  max_output_tokens: 200,
  max_cost_micros: Number(process.env.MAX_COST_MICROS ?? 100_000), // refuse at no charge above $0.10 worst case
  idempotency_key: randomUUID(),                                    // keep it: it makes the retry safe
};

try {
  const first = await runInference(args);
  console.log("first: ", first.status, first.cost.charged_usd, first.request_id);
  const replay = await runInference(args); // same key, same arguments
  console.log("replay:", replay.status, replay.cost.charged_usd, replay.request_id,
    "replayed =", replay.replayed, "output =", replay.output);
} catch (err) {
  console.log(String(err));
} finally {
  await client.close();
}
