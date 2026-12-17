"""Messages API call through Scrokroad with the official Anthropic Python SDK.

The base URL is the origin without /v1: the SDK appends /v1/messages itself.
"""
import os

import anthropic

client = anthropic.Anthropic(
    base_url=os.environ.get("SCROKROAD_ANTHROPIC_BASE_URL", "https://api.scrokroad.com"),
    api_key=os.environ["SCROKROAD_API_KEY"],
)

message = client.messages.create(
    model=os.environ["SCROKROAD_MODEL"],
    max_tokens=256,
    messages=[{"role": "user", "content": "Explain speculative decoding in two sentences."}],
)
print(message.content[0].text)
print(message.usage)
