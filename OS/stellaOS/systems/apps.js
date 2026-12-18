let appData;

let downloadedApps = [];

let downloadedLoaded = false;
let listLoaded = false;

function installApp(appName) {
    if(!downloadedLoaded || !listLoaded) {
        return;
    }
    if(!Object.values(appData).some(app => app.name === appName)) {
        warning("app not found")
        return;
    }
    const app = Object.values(appData).find(app => app.name === appName);
    if(downloadedApps.find(now => now.name === appName) && downloadedApps.find(now => now.name === appName).version === app.version) {
        notification("app already installed");
        return;
    }
    if(downloadedApps.find(now => now.name === appName) && downloadedApps.find(now => now.name === appName).version !== app.version) {
        notification("app already installed, updating...");
        downloadedApps = downloadedApps.map(found => 
            found.name === appName ? app : found
        );
        notification("updated!");
        saveApps();
        return;
    }
    downloadedApps.push(app);
    saveApps();
    render();
    notification("app installed: " + appName);
}

function openApp(appName) {
    if(!downloadedLoaded || !listLoaded) {
        return;
    }
    if(!downloadedApps.some(app => app.name === appName)) {
        notification(`app (${appName}) not installed`);
        return;
    }
    const app = downloadedApps.find(now => now.name === appName);
    const link = "./../../" + app.path;
    createStellaWindow(appName, `
        <iframe class="appWindow" src=${link}></iframe>
    `)
}

function deleteApp(appName) {
    if(!downloadedLoaded || !listLoaded) {
        return;
    }
    if(!downloadedApps.some(app => app.name === appName)) {
        notification(`app (${appName}) not installed`);
        return;
    }
    downloadedApps = downloadedApps.filter(app => app.name !== appName);
    saveApps();
}

function render() {
    const desk = document.getElementById("desktop");
    desk.replaceChildren();
    downloadedApps.forEach((app) => {
        const icon = document.createElement("button");
        icon.innerText = app.iconEmoji;
        icon.classList.add("appIcon");
        desk.appendChild(icon);
        icon.addEventListener('dblclick', () => {
            openApp(app.name);
        })
        const openAppContextMenu = (event) => {
            openContextMenu(event.x, event.y, ["deleteBtn"]);
            document.getElementById("deleteBtn").onclick = () => { deleteApp(app.name); render(); closeContextMenu()};
        }
        icon.addEventListener('contextmenu', openAppContextMenu);
    });
}
// saving function

function saveApps() {
    localforage.setItem("stellaOSInstalledApps", downloadedApps);
}

//===============================================================//
//app store functions                                            //
//===============================================================//

function openAppStore() {
    if(!listLoaded) {
        return;
    }
    const space = createStellaWindow("app store");
    space.classList.add("appStoreContent");
    space.style.color = "white";
    renderAppStore(space);
}

function renderAppStore(space) {
    if(!listLoaded) {
        return;
    }

    const storeHead = document.createElement("h1")
    storeHead.innerText = "app store"
    space.appendChild(storeHead);

    Object.values(appData).forEach((app) => {
        if(app.version === "v0.0.0" || app.version.startsWith("x")) {
            return;
        }
        const storeItem = document.createElement("div");
        storeItem.classList.add("appStoreItem");

        const storeIcon = document.createElement("p");
        storeIcon.innerText = app.iconEmoji;
        storeIcon.classList.add("appStoreIcon");
        storeItem.appendChild(storeIcon);

        const storeName = document.createElement("p");
        storeName.innerText = app.name;
        storeItem.appendChild(storeName);

        const installBtn = document.createElement("button");
        installBtn.innerText = "install";
        installBtn.classList.add("installBtn");
        installBtn.onclick = () => {
            installApp(app.name);
        }
        storeItem.appendChild(installBtn);

        space.appendChild(storeItem);
    })
}

document.getElementById("appStoreOpener").onclick = openAppStore;

//===============================================================//
//starting functions                                             //
//===============================================================//

async function loadDownloadedApps() {
    const potential = await localforage.getItem("stellaOSInstalledApps");
    if(potential) {
        downloadedApps = potential;
    };
    downloadedLoaded = true;
    render();
}

async function fetchAppList() {
    const data = await (await fetch("./../../programs.json")).json();
    appData = data.programs;
    listLoaded = true;
}

function start() {
    fetchAppList();
    loadDownloadedApps();
}

start();