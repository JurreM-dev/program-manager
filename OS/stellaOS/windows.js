windowHeightCounter = 10000
function createStellaWindow() {
    const stellaWindow = document.createElement("div");
    stellaWindow.classList.add("stellaWindow");

    const topBar = document.createElement("div");
    topBar.classList.add("windowTopBar");
    stellaWindow.appendChild(topBar)
    
    makeDraggable(stellaWindow, topBar);

    document.body.appendChild(stellaWindow);

    stellaWindow.addEventListener('pointerdown', () => {
        if(Number(stellaWindow.style.zIndex) !== windowHeightCounter) {
            windowHeightCounter++;
            stellaWindow.style.zIndex = windowHeightCounter;
        }
    })
}