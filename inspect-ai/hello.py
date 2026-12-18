"""Minimal Inspect AI task: two short questions, exact-match scoring.

Run:  inspect eval hello.py --model openai-api/scrokroad/$SCROKROAD_MODEL --max-tokens 64
"""
from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.scorer import includes
from inspect_ai.solver import generate


@task
def hello():
    return Task(
        dataset=[
            Sample(input="What is 2 + 2? Answer with the number only.", target="4"),
            Sample(input="What is the capital of France? Answer with one word.", target="Paris"),
        ],
        solver=[generate()],
        scorer=includes(),
    )
