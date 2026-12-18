"""LangChain on Scrokroad: ChatOpenAI pointed at the OpenAI-compatible base URL.

Runs three things: one invoke, one stream (with token usage), one tool call. The key is read from the
environment and never printed.

  pip install -r requirements.txt
  export SCROKROAD_API_KEY=sk_sr_... SCROKROAD_MODEL=qwen4-35b-uncensored
  python main.py
"""

import os
import sys

from langchain_core.tools import tool
from langchain_openai import ChatOpenAI

BASE_URL = os.environ.get("SCROKROAD_BASE_URL", "https://api.scrokroad.com/v1")
KEY = os.environ.get("SCROKROAD_API_KEY")
MODEL = os.environ.get("SCROKROAD_MODEL", "qwen4-35b-uncensored")
if not KEY:
    sys.exit("Set SCROKROAD_API_KEY (see ../.env.example)")

llm = ChatOpenAI(
    base_url=BASE_URL,
    api_key=KEY,
    model=MODEL,
    max_tokens=64,  # sizes the hold on your balance: keep it small while testing
    stream_usage=True,  # ask for token usage on streams
    # Turns reasoning off on models that support it (see each model page); others use their lightest level.
    extra_body={"reasoning_effort": "none"},
)

reply = llm.invoke("Reply with the single word: pong")
print("invoke:", repr(reply.content), "| usage:", reply.usage_metadata)

total = None
for chunk in llm.stream("Count from 1 to 5."):
    print(chunk.content, end="", flush=True)
    total = chunk if total is None else total + chunk
print("\nstream usage:", total.usage_metadata if total else None)


@tool
def get_weather(city: str) -> str:
    """Return the current weather for a city."""
    return "18C, clear sky"


call = llm.bind_tools([get_weather]).invoke("What is the weather in Lisbon? Use the tool.")
print("tool calls:", call.tool_calls)

ok = bool(reply.content) and bool(total and total.usage_metadata) and bool(call.tool_calls)
sys.exit(0 if ok else 1)
