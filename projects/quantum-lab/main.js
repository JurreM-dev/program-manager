await import("./dist/runner.js");

function tupleToArr(tuple) {
  console.log(tuple);
  return tuple
    .slice(1, -1)
    .split(",")
    .map((item) => item.trim());
}

// coin flipper

document.getElementById("coinFlipper").onclick = async () => {
  const [shot] = await window.runQsharp({
    expression: "QuantumLab.simpleQChoice()",
    shots: 1,
  });

  const actual = shot.result === "true";

  document.getElementById("coinResult").innerText = actual ? "heads" : "tails";
};

// entangle
document.getElementById("entangleBtn").onclick = async () => {
  const [shot] = await window.runQsharp({
    expression: "QuantumLab.entangleRoll()",
    shots: 1,
  });

  const out = shot.result;
  const resultArray = tupleToArr(out);

  document.getElementById("entangledA").innerText = resultArray[0];
  document.getElementById("entangledB").innerText = resultArray[1];
};

// relative states
document.getElementById("relativeBtn").onclick = async () => {
  const [shot] = await window.runQsharp({
    expression: "QuantumLab.relativeStates()",
    shots: 1,
  });

  const out = shot.result;
  const resultArr = tupleToArr(out);

  document.getElementById("relativeA").innerText = resultArr[0];
  document.getElementById("relativeB").innerText = resultArr[1];
};

document.getElementById("teleportBtn").onclick = async () => {
  const [shot] = await window.runQsharp({
    expression: "QuantumLab.teleportation()",
    shots: 1,
  });

  const out = shot.result;
  document.getElementById("teleportResult").innerText = out;
};
