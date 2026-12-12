importScripts("https://unpkg.com/brain.js")

const net = new brain.NeuralNetwork({
    activation: "sigmoid"
});

let trainData;
let ready = false;

self.onmessage = async function(event) {
    const data = event.data;

    if(data.task == "train") {
        await load()
        trainStella();
    }
    if(data.task == "run") {
        run(data.input);
    }
}

async function load() {
    trainData = await (await fetch("./../../data/5x7Icons.json")).json();
    ready = true;
}

function trainStella() {
    if(!ready) {
        console.log("not ready");
        setTimeout(() => {
            trainStella();
        }, 1000);
        return;
    }
    net.train(trainData.letters, {
        iterations: 7000,
        log: true,
        errorThresh: 0.001,
        logPeriod: 50
    });
    self.postMessage({ message: "training-completed" });
    ready = true;
}

function run(input) {
    if(typeof input.prompt !== "string") {
        self.postMessage({message: `wrong data`});
        console.log(`wrong data: ${typeof input.prompt}`);
        return;
    }
    const used = input.prompt.toUpperCase();

    const char = used.split("")
    const modelIn = {};
    char.forEach((c) => {
        modelIn[c] = 1;
    })
    modelIn.variations = Math.random();

    const output = net.run(modelIn);

    const result = {
        output
    };

    self.postMessage({message: "run-completed", output: result});
}