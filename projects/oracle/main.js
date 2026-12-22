function writeType(typeWord) {
    document.getElementById("typeIndicator").innerText = "prediction type: " + typeWord;
}
function writeAnswer(answer) {
    document.getElementById("resultOut").innerText = answer;
}

function getPrediction() {
    if(typeof start !== "function") {
        return;
    }
    start();
}