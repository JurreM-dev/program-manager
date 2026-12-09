const callObj = {}
let system;

window.addEventListener('load', () => {
    system = new TerminalSystem(callObj, print);
}, {once: true})

const terminalUI = `
    <div class="terminal">
        <div class="terminalOut"></div>
        <hr>
        <div class="terminalInBox">
            <p style="width: 20px" class="gradientText">>></p>
            <input onkeydown="if(event.key === 'Enter'){runCommand(this)}" class="gradientText terminalIn" spellcheck="false">
        </div>
    </div>
`

function print(msg) {
    const text = document.createElement("p");
    text.innerText = msg;
    text.classList.add("gradientText")
    document.querySelectorAll(".terminalOut").forEach((terminal) => {
        terminal.appendChild(text);
    })
}

function runCommand(input) {
    const data = input.value;
    input.value = "";
    print(">> " + data);
    system.exec(data);
}

function startTerminal() {
    createStellaWindow("terminal", terminalUI)
}

startTerminal()