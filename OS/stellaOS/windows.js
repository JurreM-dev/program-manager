function createStellaWindow() {
    const stellaWindow = document.createElement("div");
    stellaWindow.classList.add("stellaWindow");

    makeDraggable(stellaWindow);

    document.body.appendChild(stellaWindow);
}
createStellaWindow()