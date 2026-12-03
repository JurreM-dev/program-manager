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
}

function updateIn() {
  inArea.replaceChildren();
  const curModelIn = models[currentModel].input;
  const inputs = Object.keys(curModelIn).forEach((value) => {
    if (curModelIn[value] === null && value !== "variation") {
    console.log(value);
      let input = document.createElement("input");
      input.type = "number";
      input.placeholder = value;
      inArea.appendChild(input);
      inElements.push(input);
    }
  });
  prepBtn = document.createElement("button");
  prepBtn.innerText = "prepare model";
  prepBtn.onclick = () => {
    prepBtn.innerText = "preparing model...";
    stella = new StellaAI(currentModel, print);
    stella.train((message) => {
        print(message);
        if(message === "training completed!") {
            prepBtn.innerText = "generate";
            prepBtn.onclick = generate;
        }
    });
  };
  inArea.appendChild(prepBtn);
}

function generate() {
    const input = {};
    inElements.forEach((inElement) => {
        const key = inElement.placeholder;
        let val = inElement.value;
        if(inElement.type === "number") {
            val = Number(val);
        }
        if(inElement.type === "number" && val !== 0 && !val) {
            val = 0;
        }
        console.log(val);
    });
}

currentModel = selector.value;
selector.addEventListener("change", () => {
  currentModel = selector.value;
  updateIn();
});

updateIn();
