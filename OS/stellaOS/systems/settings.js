function openSettings() {
    const settingsWindow = createStellaWindow("settings");
    generateBackgroundSettings(settingsWindow);
}

function saveBg(bgString) {
    localStorage.setItem("stellaOSGradientBG", bgString);
}

function loadBg() {
    const bg = localStorage.getItem("stellaOSGradientBG");
    if(bg) {
        document.body.style.background = bg;
    }
}

function generateBackgroundSettings(place) {
    const title = document.createElement("h1");
    title.innerText = "background settings";
    place.appendChild(title);

    const backgroundBox = document.createElement("div");
    backgroundBox.classList.add("backgroundSettingsBox");

    const background_standardBackground = document.createElement("div");
    background_standardBackground.style.background = "var(--standard-background)";
    backgroundBox.appendChild(background_standardBackground);
    background_standardBackground.onclick = () => {
        document.body.style.background = "var(--standard-background)";
        saveBg("var(--standard-background)");
    }

    const background_greenGalaxyBackground = document.createElement("div");
    background_greenGalaxyBackground.style.background = "var(--green-galaxy-background)";
    backgroundBox.appendChild(background_greenGalaxyBackground);
    background_greenGalaxyBackground.onclick = () => {
        document.body.style.background = "var(--green-galaxy-background)";
        saveBg("var(--green-galaxy-background)");
    }

    const background_purpleGalaxyBackground = document.createElement("div");
    background_purpleGalaxyBackground.style.background = "var(--purple-galaxy-background)";
    backgroundBox.appendChild(background_purpleGalaxyBackground);
    background_purpleGalaxyBackground.onclick = () => {
        document.body.style.background = "var(--purple-galaxy-background)";
        saveBg("var(--purple-galaxy-background)");
    }

    place.appendChild(backgroundBox);
}

document.getElementById("settingsOpener").onclick = openSettings;
loadBg();