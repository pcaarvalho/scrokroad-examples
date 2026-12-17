"""Treat Scrokroad's two budget refusals (HTTP 402) as stop conditions, not retries.

insufficient_credits (balance) and spend_limit_exceeded (key limit) are refused before
inference and are not charged. Neither can succeed on retry without a human (a top-up or
a new key), and the gateway marks them with x-should-retry: false.
"""
import os

import anthropic

client = anthropic.Anthropic(
    # Origin only, no /v1: the SDK appends /v1/messages itself.
    base_url=os.environ.get("SCROKROAD_ANTHROPIC_BASE_URL", "https://api.scrokroad.com"),
    api_key=os.environ["SCROKROAD_API_KEY"],
)

try:
    message = client.messages.create(
        model=os.environ["SCROKROAD_MODEL"],
        max_tokens=1024,  # this, not the answer's real length, sizes the hold
        messages=[{"role": "user", "content": "Summarise the diff in three bullets."}],
    )
    print("ok:", message.stop_reason, message.usage.input_tokens, "in /", message.usage.output_tokens, "out")
except anthropic.APIStatusError as err:
    if err.status_code == 402:
        raise SystemExit(f"Budget stop: {err.message}")
    raise
