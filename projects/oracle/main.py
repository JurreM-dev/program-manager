import random
from pyscript import window, document
from pyscript.ffi import create_proxy
import asyncio
import secrets

answerTypes = ["Aetherial", "hellish", "neutral", "underworldly", "galaxy", "???"]

colorHave = document.querySelectorAll(".hasColor")
def setBack(color):
    document.body.style.backgroundColor = color

def setDeco(emoji):
    elements = document.querySelectorAll(".deco")
    for element in elements:
        element.innerText = emoji

def start():
    type = random.choice(answerTypes)
    window.writeType(type)
    if(type == "Aetherial"):
        asyncio.ensure_future(aetherPrediction())
    elif(type == "hellish"):
        asyncio.ensure_future(hellishPrediction())
    elif(type == "neutral"):
        asyncio.ensure_future(neutralPrediction())
    elif(type == "underworldly"):
        asyncio.ensure_future(underworldPrediction())
    elif(type == "galaxy"):
        asyncio.ensure_future(galaxyPrediction())
    elif(type == "???"):
        asyncio.ensure_future(unknownPrediction())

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
    setDeco("🌟")
    for hasColor in colorHave:
        hasColor.style.color = "yellow"
    setBack("white")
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
    for hasColor in colorHave:
        setDeco("👹")
        hasColor.style.color = "red"
    setBack("black")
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
    setDeco("-")
    for hasColor in colorHave:
        hasColor.style.color = "black"
    setBack("gray")
    answer = random.choice(neutralPredictions)
    window.writeAnswer(answer)

# underworldly predictions

underworldPredictions = [
    "One day, death will come...",
    "Even life has an end, and so does yours.",
    "Time runs out...",
    "You will soon find yourself in a dark place.",
    "Remember, the end is inevitable."
]

async def underworldPrediction():
    window.writeAnswer(secrets.token_hex(40))
    await asyncio.sleep(2)
    setDeco("☠")
    for hasColor in colorHave:
        hasColor.style.color = "lime"
    setBack("black")
    answer = random.choice(underworldPredictions)
    window.writeAnswer(answer)

# galaxy predictions

galaxyPredictions = [
    "The universe is vast and full of mysteries.",
    "You are a small part of a much larger whole.",
    "The stars will guide you to your destiny.",
    "Your journey is just beginning, and the cosmos awaits.",   
    "Embrace the unknown, for it holds infinite possibilities."
]

async def galaxyPrediction():
    window.writeAnswer(secrets.token_hex(40))
    await asyncio.sleep(2)
    setDeco("🌠")
    for hasColor in colorHave:
        hasColor.style.color = "yellow"
    setBack("purple")
    answer = random.choice(galaxyPredictions)
    window.writeAnswer(answer)

# ??? predictions

unknownPredictions = [
    "The answer is beyond comprehension.",
    "???",
    "WhoamIwhereamIwhoareyouwhatisthishelpme",
    "Βίος",
    "Don't ask questions you can't answer."
]

async def unknownPrediction():
    window.writeAnswer(secrets.token_hex(40))
    await asyncio.sleep(2)
    setDeco("???")
    for hasColor in colorHave:
        hasColor.style.color = "white"
    setBack("black")
    answer = random.choice(unknownPredictions)
    window.writeAnswer(answer)

window.start = create_proxy(start)