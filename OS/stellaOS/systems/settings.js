function openSettings() {
    const settingsWindow = createStellaWindow("settings");
    generateBackgroundSettings(settingsWindow);
}

function generateBackgroundSettings(place) {
    const backgroundBox = document.createElement("div");
    backgroundBox.classList.add("backgroundSettingsBox");

    const background_standardBackground = document.createElement("div");
    background_standardBackground.style.background = "var(--standard-background)";
    backgroundBox.appendChild(background_standardBackground);

    place.appendChild(backgroundBox);
}

document.getElementById("settingsOpener").onclick = openSettings;