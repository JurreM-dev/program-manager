windowHeightCounter = 10000;
function createStellaWindow(title) {
  const stellaWindow = document.createElement("div");
  stellaWindow.classList.add("stellaWindow");

  const topBar = document.createElement("div");
  topBar.classList.add("windowTopBar");
  stellaWindow.appendChild(topBar);

  const closeBtn = document.createElement("button");
  closeBtn.classList.add("windowCloseBtn");
  closeBtn.innerText = "X";
  topBar.appendChild(closeBtn);
  closeBtn.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  closeBtn.onclick = () => {
    stellaWindow.remove();
  };

  const windowTitle = document.createElement("p");
  windowTitle.classList.add("windowTitle");
  windowTitle.innerText = title;
  topBar.appendChild(windowTitle);

  makeDraggable(stellaWindow, topBar);

  document.body.appendChild(stellaWindow);

  stellaWindow.addEventListener("pointerdown", () => {
    if (Number(stellaWindow.style.zIndex) !== windowHeightCounter) {
      windowHeightCounter++;
      stellaWindow.style.zIndex = windowHeightCounter;
    }
  });
}
