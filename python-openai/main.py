"""Chat completion through Scrokroad with the official OpenAI Python SDK."""
import os

from openai import OpenAI

client = OpenAI(
    base_url=os.environ.get("SCROKROAD_BASE_URL", "https://api.scrokroad.com/v1"),
    api_key=os.environ["SCROKROAD_API_KEY"],
)

response = client.chat.completions.create(
    model=os.environ["SCROKROAD_MODEL"],
    messages=[{"role": "user", "content": "Explain speculative decoding in two sentences."}],
    max_tokens=256,
)
print(response.choices[0].message.content)
print(response.usage)
