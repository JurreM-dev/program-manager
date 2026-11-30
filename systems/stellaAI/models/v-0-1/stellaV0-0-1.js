importScripts("https://unpkg.com/brain.js")

const net = new brain.NeuralNetwork({
    activation: "sigmoid"
});

self.onmessage = function(event) {
    const data = event.data;

    if(data.task == "train") {
        trainStella();
    }
    if(data.task == "run") {
        const output = net.run(data.input);
        self.postMessage({message: "run-completed", output: output});
    }
}

function trainStella() {
    net.train([
        {input: {attack: 0.84, defense: 0.90, speed: 0.57}, output: [1]},
        {input: {attack: 0.26, defense: 0.14, speed: 0.21}, output: [0]},
        {input: {attack: 0.99, defense: 0.33, speed: 0.78}, output: [1]},
        {input: {attack: 0.01, defense: 0.72, speed: 0.25}, output: [0]}
    ],
    {
        iterations: 500,
        log: true,
        errorTresh: 0.005,
        logPeriod: 50
    });
    self.postMessage({message: "training-completed"});
}