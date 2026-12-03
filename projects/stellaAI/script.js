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
    stella?.dispose();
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

        if(inElement.type === "number" && val <= 100) {
          val /= 100;
        } else if(inElement < -1 || inElement > 100) {
          print("that's a too high value for current models to handle");
          return;
        }
        console.log(val);
        input[key] = val;
    });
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
        document.getElementById("chatOutput").appendChild(canvas);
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
