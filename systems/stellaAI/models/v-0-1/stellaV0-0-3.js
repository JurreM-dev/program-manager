importScripts("https://unpkg.com/brain.js")

const net = new brain.recurrent.LSTM();

self.onmessage = function(event) {
    const data = event.data;

    if(data.task == "train") {
        trainStella();
    }
    if(data.task == "run") {
        run(data.input);
    }
}

const trainingData = [
    "hello there! I am Stella!",
    "hii! My name is stella, I'm here to help you!",
    "I am an AI assistant in the stella V0.1 series!",
    "How are you today?",
    "How can I help you today?"
];

function trainStella() {
    net.train(trainingData, {
        iterations: 2000,
        log: true,
        logPeriod: 200
    });
    self.postMessage({message: "training-completed"});
}

function run(input) {
    const output = net.run(input).prompt;
    const result = {
        output
    }
    self.postMessage({message: "run-completed", output: result});
}