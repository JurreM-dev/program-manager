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
    elif(type == "hellish"):
        asyncio.ensure_future(hellishPrediction())
    elif(type == "neutral"):
        asyncio.ensure_future(neutralPrediction())

# aether predictions

aetherPredictions = [
    "You will find money sooner or later",
    "Fortune will come find you",
    "Some day, love will reach you",
    "Something good will happen to you soon",
    "You will soon have a positive realisation"
]

async def aetherPrediction():
    window.writeAnswer(secrets.token_hex(40))
    await asyncio.sleep(2)
    answer = random.choice(aetherPredictions)
    window.writeAnswer(answer)

# hellish predictions

hellishPredictions = [
    "You will be betrayed by someone you trust",
    "You will lose something important to you",
    "You will be hurt by someone you love",
    "You will be disappointed by someone you care about",
    "You will be left alone when you need help the most"
]

async def hellishPrediction():
    window.writeAnswer(secrets.token_hex(40))
    await asyncio.sleep(2)
    answer = random.choice(hellishPredictions)
    window.writeAnswer(answer)

# neutral predictions

neutralPredictions = [
    "Something will change in your life...",
    "Something big is coming.",
    "An achievement, good or bad, may happen soon.",
    "Soon you'll find to have changed a lot from now",
    "You will soon have a realisation"
]

async def neutralPrediction():
    window.writeAnswer(secrets.token_hex(40))
    await asyncio.sleep(2)
    answer = random.choice(neutralPredictions)
    window.writeAnswer(answer)

window.start = create_proxy(start)