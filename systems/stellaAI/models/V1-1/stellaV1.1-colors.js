importScripts("https://unpkg.com/brain.js");

let trainData;
let ready = false;

const net = new brain.recurrent.LSTM();

self.onmessage = async function (event) {
  const data = event.data;

  if (data.task == "train") {
    await load();
    trainStella();
  }
  if (data.task == "run") {
    run(data.input);
  }
};

async function load() {
  const colors = await (await fetch("./../../data/advancedColors.json")).json();
  trainData = colors.map(({ input, output }) => ({
    input,
    output: output.join(","),
  }));
  console.log(trainData);
  ready = true;
}

function trainStella() {
  if (!ready) {
    console.log("not ready");
    setTimeout(() => {
      trainStella();
    }, 1000);
    return;
  }
  net.train(trainData, {
    iterations: 250,
    log: true,
    logPeriod: 50,
  });
  self.postMessage({ message: "training-completed" });
}

function run(input) {
  const strOutput = net.run(input.color); // e.g. "255,0,0"
  const output = strOutput.split(",").map(Number);
  console.log(output);
  const result = {
    output: `rgb(${output[0]}, ${output[1]}, ${output[2]})`,
  };
  self.postMessage({ message: "run-completed", output: result });
}
