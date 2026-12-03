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
    "How can I help you today?",
    "who are you?",
    "what is your name?",
    "my name is stella",
    "what can you do?",
    "what is your purpose?",
    "what is your function?",
    "what is your goal?",
    "what is your objective?",
    "what is your mission?",
    "what is your task?",
    "what is your job?",
    "what is your role?",
    "my task is helping you!",
    "my function is to help you.",
    "my name is Stella",
    "nice to meet you!"
];

function trainStella() {
    net.train(trainingData, {
        iterations: 250,
        log: true,
        logPeriod: 50
    });
    self.postMessage({message: "training-completed"});
}

function run(input) {
    const output = net.run(input.prompt);
    const result = {
        output
    }
    self.postMessage({message: "run-completed", output: result});
}