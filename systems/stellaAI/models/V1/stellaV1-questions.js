importScripts("https://unpkg.com/brain.js")

let trainData;
let ready = false;

const net = new brain.recurrent.LSTM();

self.onmessage = async function(event) {
    const data = event.data;

    if(data.task == "train") {
        await load();
        trainStella();
    }
    if(data.task == "run") {
        run(data.input);
    }
}

async function load() {
    console.log("here");
    trainData = await (await fetch("./../../data/basicQuestions.json")).json();
    console.log(trainData);
    ready = true;
}

function trainStella() {
    console.log("reached");
    if(!ready) {
        console.log("not ready");
        setTimeout(() => {
            trainStella();
        }, 1000);
        return;
    }
    console.log("start training");
    net.train(trainData, {
        iterations: 250,
        log: true,
        logPeriod: 50
    });
    self.postMessage({message: "training-completed"});
    self.postMessage({ message: "training-completed" });
}

function run(input) {
    const output = net.run(input.prompt);
    const result = {
        output
    }
    self.postMessage({message: "run-completed", output: result});
}