importScripts("https://unpkg.com/brain.js")

const net = new brain.recurrent.LSTM({
    hiddenLayers: [32, 16, 8]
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

const trainData = [
    { input: "open the file hello.txt", output: "open-file|hello.txt"},
    { input: "open the file this.star", output: "open-file|this.star"},
    { input: "open the file cool.particle", output: "open-file|cool.particle"},
    { input: "open the file creations.md", output: "open-file|creations.md"},
    { input: "open the file report.pdf", output: "open-file|report.pdf"},
    { input: "open the file index.html", output: "open-file|index.html"},
    { input: "open the file app.js", output: "open-file|app.js"},
    { input: "open the file data.json", output: "open-file|data.json"},
    { input: "open the file image.png", output: "open-file|image.png"},
    { input: "please open notes.txt", output: "open-file|notes.txt"},
    { input: "can you open README.md", output: "open-file|README.md"},
    { input: "show me project.css", output: "open-file|project.css"},
    { input: "load config.yaml", output: "open-file|config.yaml"},
    { input: "please open draft.docx", output: "open-file|draft.docx"},
    { input: "open the file hello.txt", output: "open-file|hello.txt"}
];

function trainStella() {
    net.train(trainData, {
        iterations: 100,
        log: true,
        logPeriod: 50
    });
    self.postMessage({message: "training-completed"});
}

function run(input) {
    const out = net.run(input.prompt);
    console.log(out);
    const id = out.split("|")[0];
    const value = input.prompt.split(" ").pop();
    const output = [id, value];
    self.postMessage({message: "run-completed", output});
}