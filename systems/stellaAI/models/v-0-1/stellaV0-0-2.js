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
        run(data.input);
    }
}

function trainStella() {
    net.train([
        {input: {A: 1}, output: [
            0, 1, 1, 1, 0,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 1, 1, 1, 1, 
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
        ]},
        {input: {B: 1}, output: [
            1, 1, 1, 1, 0, 
            1, 0, 0, 0, 1, 
            1, 0, 0, 0, 1, 
            1, 1, 1, 1, 0, 
            1, 0, 0, 0, 1, 
            1, 0, 0, 0, 1, 
            1, 1, 1, 1, 0, 
        ]}
    ],
    {
        iterations: 600,
        log: true,
        errorTresh: 0.002,
        logPeriod: 50
    });
    self.postMessage({message: "training-completed"});
}

function run(input) {
    const output = net.run(input);
    const result = {
        output
    }
    self.postMessage({message: "run-completed", output: result});
}