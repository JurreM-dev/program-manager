function openSettings() {
    const settingsWindow = createStellaWindow("settings");
    generateBackgroundSettings(settingsWindow);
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

    const background_greenGalaxyBackground = document.createElement("div");
    background_greenGalaxyBackground.style.background = "var(--green-galaxy-background)";
    backgroundBox.appendChild(background_greenGalaxyBackground);

    const background_purpleGalaxyBackground = document.createElement("div");
    background_purpleGalaxyBackground.style.background = "var(--purple-galaxy-background)";
    backgroundBox.appendChild(background_purpleGalaxyBackground);

    place.appendChild(backgroundBox);
}

document.getElementById("settingsOpener").onclick = openSettings;