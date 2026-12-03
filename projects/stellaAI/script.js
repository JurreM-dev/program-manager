import { models } from "../../systems/stellaAI/modelList.js";

let currentModel;
const selector = document.getElementById("modelSelector")
const inArea = document.getElementById("chatInput");

function updateIn() {
    inArea.replaceChildren()
    const curModelIn = models[currentModel].input;
    const inputs = Object.keys(curModelIn).forEach((value) => {
        if(curModelIn[value] == null && curModelIn[value] != "variation") {
            let input = document.createElement("input");
            input.type = "number"
            input.placeholder = value
            inArea.appendChild(input)
        }
    });
}

currentModel = selector.value;
selector.addEventListener("change", () => {
    currentModel = selector.value;
    updateIn()
});

updateIn();