let appData;

let downloadedApps;

function installApp(appName) {
    if(!Object.values(appData).some(app => app.name === appName)) {
        warning("app not found")
        return;
    }
    notification("app installed: " + appName);
}

// saving function

function saveApps() {
    localforage.setItem("stellaOSInstalledApps", downloadedApps);
}

//===============================================================//
//starting functions                                             //
//===============================================================//

async function loadDownloadedApps() {
    const potential = await localforage.getItem("stellaOSInstalledApps");
    if(potential) {
        downloadedApps = potential;
    };
}

async function fetchAppList() {
    const data = await (await fetch("./../../programs.json")).json();
    appData = data.programs;
    console.log(appData);
}

function start() {
    fetchAppList();
    loadDownloadedApps();
}

start();