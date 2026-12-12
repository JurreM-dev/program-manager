const callObj = {
    installApp,
    openApp
}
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

let curTerminal;

function print(msg, terminal = null) {
    const text = document.createElement("p");
    text.innerText = msg;
    text.classList.add("gradientText");
    if(!curTerminal) {
        return;
    }
    curTerminal.appendChild(text);
}

function runCommand(input) {
    curTerminal = input.closest(".terminal").querySelector(".terminalOut");
    const data = input.value;
    input.value = "";
    print(">> " + data);
    system.exec(data);
    curTerminal.scrollTop = curTerminal.scrollHeight
}

function startTerminal() {
    const terminal = createStellaWindow("terminal", terminalUI).querySelector(".terminal")
    curTerminal = terminal.querySelector(".terminalOut");
    print("stellaOS terminal running")
}

document.getElementById("terminalOpener").onclick = startTerminal;