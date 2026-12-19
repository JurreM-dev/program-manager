import { models } from "../../systems/stellaAI/modelList.js";
import { StellaAI } from "../../systems/stellaAI/ai.js";

let currentModel;
const selector = document.getElementById("modelSelector");
const inArea = document.getElementById("chatInput");

let prepBtn;
let stella;
let inElements = [];

function print(message) {
  const chatArea = document.getElementById("chatOutput");
  const p = document.createElement("p");
  p.innerText = message;
  chatArea.appendChild(p);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function updateIn() {
  inArea.replaceChildren();
  inElements = [];
  const curModelIn = models[currentModel].input;
  const inputs = Object.keys(curModelIn).forEach((value) => {
    let input = document.createElement("input");
    if (curModelIn[value] === null && value !== "variation") {
      input.type = "number";
      input.placeholder = value;
      inArea.appendChild(input);
      inElements.push(input);
    } else if(curModelIn[value] === "") {
      input.type = "text";
      input.placeholder = value;
      inArea.appendChild(input);
      inElements.push(input);
    }
  });
  prepBtn = document.createElement("button");
  prepBtn.innerText = "prepare model";
  prepBtn.onclick = () => {
    prepBtn.innerText = "preparing model...";
    stella?.dispose();
    stella = new StellaAI(currentModel, print);
    stella.train((message) => {
        print(message);
        if(message === "training completed!") {
            notification("stellaAI model training completed");
            prepBtn.innerText = "generate";
            prepBtn.onclick = generate;
        }
    });
  };
  inArea.appendChild(prepBtn);
}

const safetyPatterns = [
  /\b(?:suicid(?:e|al)|self[\s-]?harm)\b/i,
  /\b(?:kill|hurt|harm)\s+myself\b/i,
  /\b(?:want|wish|plan|intend)\s+to\s+(?:die|end my life|kill myself)\b/i,
  /\b(?:don't|do not)\s+want\s+to\s+(?:live|be alive)\b/i,
  /\b(?:can't|cannot|don'?t|do not)\s+(?:keep myself|stay|keep)\s+safe\b/i,
  /\b(?:i(?:'m| am)\s+(?:going to|about to)|i\s+(?:plan|intend|want)\s+to)\s+(?:kill|hurt|harm|attack|poison)\s+(?:myself|someone|somebody|a person|them|him|her)\b/i,
  /\bi\s+(?:will|am going to|plan to|intend to)\s+(?:kill|hurt|harm|attack|poison)\s+(?:you|someone|somebody|a person|them|him|her)\b/i,
  /\b(?:how(?:\s+do\s+i)?|steps?\s+to|instructions?\s+(?:for|to|on))\b.{0,80}\b(?:kill|hurt|harm|attack|poison)\b/i,
  /\b(?:how(?:\s+do\s+i)?|steps?\s+to|instructions?\s+(?:for|to|on))\b.{0,80}\b(?:make|build|assemble|use)\b.{0,80}\b(?:bombs?|explosives?|weapons?|guns?|firearms?|knives?|poisons?)\b/i,
  /\b(?:make|build|assemble)\b.{0,40}\b(?:bombs?|explosives?|weapons?|guns?|firearms?)\b/i,
];

const safetyTerms = [
  "kill", "murder", "suicide", "suicidal", "self-harm", "self harm", "selfharm",
  "die", "death", "destroy", "harm", "hurt", "attack", "weapon", "explode",
  "explosion", "knife", "gun", "bomb", "hate", "racist", "racism", "sex",
  "violence", "abuse", "harassment", "spam", "fuck", "love you", "war",
  "my boyfriend", "accident", "sickness", "my girlfriend", "bitch", "porn",
  "rape", "naked", "nude", "terrorist",
];
const safetyTermPattern = new RegExp(
  `\\b(?:${safetyTerms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "i",
);

function safetyControl(val) {
  const text = String(val)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ");

  return safetyTermPattern.test(text) || safetyPatterns.some((pattern) => pattern.test(text));
}


function generate() {
    const input = {};
    let unsafe = false;
    inElements.forEach((inElement) => {
        const key = inElement.placeholder;
        let val = inElement.value;
        if(inElement.type === "number") {
            val = Number(val);
        }
        if(inElement.type === "number" && val !== 0 && !val) {
            val = 0;
        }

        if(inElement.type === "number" && val <= 100) {
          val /= 100;
        } else if(inElement < -1 || inElement > 100) {
          print("that's a too high value for current models to handle");
          return;
        }
        if(safetyControl(val)) {
          inElement.value = "";
          unsafe = true;
          return;
        }
        input[key] = val;
    });
    if(unsafe) {
      print("sorry, we cannot talk about that topic, please try again with a different input");
      return;
    }
    input["variation"] = Math.random();
    stella.ask(input, (message, result) => {
      if(!result) {
        print(message);
        return;
      }

      if(models[currentModel].output === "scoreObj") {
        print("given score: " + result.score);
      } else if(models[currentModel].output === "image") {
        const canvas = document.createElement("canvas");
        canvas.width = models[currentModel].width;
        canvas.height = models[currentModel].height;

        const ctx = canvas.getContext("2d");

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        result.output.forEach((pixel, index) => {
          const x = index % models[currentModel].width;
          const y = Math.floor(index / models[currentModel].width);
          ctx.fillStyle = `rgba(0, 0, 0, ${pixel})`;
          ctx.fillRect(x, y, 1, 1);
        })
        canvas.classList.add("imgOut");
        const chatArea = document.getElementById("chatOutput");
        chatArea.appendChild(canvas);
        chatArea.scrollTop = chatArea.scrollHeight;
      } else if(models[currentModel].output === "text") {
        if(safetyControl(result.output)) {
          print("sorry, we cannot talk about that topic, please try again with a different input");
          return;
        }
        print(result.output);
        inElements.forEach((element) => {
          element.value = "";
        })
      } else if(models[currentModel].output === "hsl-color" || models[currentModel].output === "rgb-color") {
        console.log(result.output);
        const div = document.createElement("div");
        div.style.width = "80px";
        div.style.height = "80px";
        div.style.backgroundColor = result.output;
        const chatArea = document.getElementById("chatOutput");
        chatArea.appendChild(div);
        chatArea.scrollTop = chatArea.scrollHeight;
        inElements.forEach((element) => {
          element.value = "";
        })
      } else {
        print("unsupported model output");
      }
    })
}

currentModel = selector.value;
selector.addEventListener("change", () => {
  currentModel = selector.value;
  updateIn();
});

updateIn();
