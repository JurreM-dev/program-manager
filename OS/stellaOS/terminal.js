const terminalUI = `
    <div class="terminal">
    <div class="gradientText">
        <div class="terminalOut"></div>
        <hr>
        <div class="terminalInBox">
            <p>>></p>
            <input class="terminalIn" spellcheck="false">
        </div>
    </div>
    </div>
`

function startTerminal() {
    createStellaWindow("terminal", terminalUI)
}