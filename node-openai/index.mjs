// Chat completion through Scrokroad with the official OpenAI JS SDK (streaming).
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: process.env.SCROKROAD_BASE_URL ?? "https://api.scrokroad.com/v1",
  apiKey: process.env.SCROKROAD_API_KEY,
});

const stream = await client.chat.completions.create({
  model: process.env.SCROKROAD_MODEL,
  messages: [{ role: "user", content: "Explain speculative decoding in two sentences." }],
  max_tokens: 256,
  stream: true,
});
for await (const chunk of stream) process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
process.stdout.write("\n");
