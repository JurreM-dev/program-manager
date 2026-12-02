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
        {input: {A: 1, variation: 0}, output: [
            0, 1, 1, 1, 0,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 1, 1, 1, 1, 
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
        ]},
        {input: {A: 1, variation: 0.5}, output: [  
            0, 0, 0, 0, 0,
            0, 0, 0, 0, 0,
            0, 0, 1, 0, 0,
            0, 1, 0, 1, 0,
            0, 1, 1, 1, 0,
            0, 1, 0, 1, 0,
            0, 1, 0, 1, 0
        ]},
        {input: {A: 1, variation: 1}, output: [
            0, 0, 0, 0, 0,
            0, 1, 1, 1, 0,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 1, 1, 1, 1,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1
        ]},
        {input: {B: 1, variation: 0}, output: [
            1, 1, 1, 1, 0, 
            1, 0, 0, 0, 1, 
            1, 0, 0, 0, 1, 
            1, 1, 1, 1, 0, 
            1, 0, 0, 0, 1, 
            1, 0, 0, 0, 1, 
            1, 1, 1, 1, 0, 
        ]},
        {input: {B: 1, variation: 0.5}, output: [
            1, 1, 1, 1, 1,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 1, 1, 1, 0,
            1, 0, 0, 0, 1,
            1, 0, 0, 0, 1,
            1, 1, 1, 1, 1
        ]},
        {input: {B: 1, variation: 1}, output: [
            1, 1, 1, 0, 0,
            1, 0, 0, 1, 0,
            1, 0, 0, 1, 0,
            1, 1, 1, 0, 0,
            1, 0, 0, 1, 0,
            1, 0, 0, 1, 0,
            1, 1, 1, 0, 0
        ]}
    ],
    {
        iterations: 2000,
        log: true,
        errorThresh: 0.001,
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