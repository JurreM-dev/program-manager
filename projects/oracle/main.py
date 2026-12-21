import random
from pyscript import window
from pyscript.ffi import create_proxy
import asyncio
import secrets

answerTypes = ["Aetherial", "hellish", "neutral", "underworldly", "galaxy", "???"]

def start():
    type = random.choice(answerTypes)
    window.writeType(type)
    if(type == "Aetherial"):
        asyncio.ensure_future(aetherPrediction())

# aether predictions

aetherPredictions = [
    "You will find money sooner or later",
    "Fortune will come find you",
    "Some day, love will reach you",
    "Something good will happen to you soon",
    "You will soon have a positive realisation"
]

async def aetherPrediction():
    window.writeAnswer(secrets.token_hex(60))
    await asyncio.sleep(2)
    answer = random.choice(aetherPredictions)
    window.writeAnswer(answer)

window.start = create_proxy(start)