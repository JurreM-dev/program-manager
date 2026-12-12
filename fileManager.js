let root = {
  files: [],
  programs: [],
  name: "root",
  directory: "/",
};

let loaded = false;

let currentDirectory = root;
let currentPath = "/";

window.fileManagerReady = (async () => {
  const potential = await localforage.getItem("rootSave");
  if (potential) {
    root = potential;
    currentDirectory = root;
    currentPath = "/";
  }

  loaded = true;
})();

// MAIN SYSTEMS
function saveRoot() {
  localforage.setItem("rootSave", root);
  sendRefreshMessage();
}

function getDirectoryByPath(path) {
  if (path === "/") {
    return root;
  }

  let directory = root;
  const pathParts = path.split("/").filter((part) => part !== "");
  for (const part of pathParts) {
    directory = directory.files.find(
      (file) => file.name === part && file.type === "directory",
    );
    if (!directory) {
      throw new Error("Directory not found");
    }
  }
  return directory;
}

// MAIN FILE MANAGER COMMANDS
function mkdir(dirName, Logs = console.log) {
  if(!loaded) return;
  if(currentDirectory.files.some(dir => dir.name === dirName)) {
    Logs("directory already exists");
    return;
  }
  let newDir = {
    type: "directory",
    name: dirName,
    directory: currentPath + dirName + "/",
    files: [],
  };
  currentDirectory.files.push(newDir);
  saveRoot();
  Logs("directory created: " + dirName);
}

function touch(fileName, Logs = console.log) {
  if(!loaded) return;
  let fileParts = fileName.split(".");
  let newFile = {
    type: "file",
    name: fileName,
    directory: currentPath + fileName,
    content: "",
    typeFile: fileParts[fileParts.length - 1],
  };
  currentDirectory.files.push(newFile);
  saveRoot();
  Logs("succesfully created file " + fileName);
}

function cd(dirName, Logs = console.log) {
  if(!loaded) return;
  if (dirName === "..") {
    if (currentPath !== "/") {
      let pathParts = currentPath.split("/").filter((part) => part !== "");
      pathParts.pop();
      currentPath =
        "/" + pathParts.join("/") + (pathParts.length > 0 ? "/" : "");
      currentDirectory = getDirectoryByPath(currentPath);
    }
  } else {
    let dir = currentDirectory.files.find(
      (f) => f.name === dirName && f.type === "directory",
    );
    if (dir) {
      currentDirectory = dir;
      currentPath += dirName + "/";
      Logs("changed directory to " + currentPath);
    } else {
      Logs("error, could not find directory");
      return false;
    }
  }
}

function rm(fileName, Logs = console.log) {
  if(!loaded) return;
  let fileIndex = currentDirectory.files.findIndex((f) => f.name === fileName);
  if (fileIndex !== -1) {
    currentDirectory.files.splice(fileIndex, 1);
    saveRoot();
    Logs("file removed: " + fileName);
  } else {
    Logs("file not found");
  }
}

function ls(parts, Logs = console.log) {
  if(!loaded) return;
  Logs("\n" + "current directory: " + currentPath + "\n");
  let files = currentDirectory.files;
  if (files.length === 0) {
    Logs("no files found");
  } else {
    let fileNames = files.map((f) => f.name);
    Logs("files in current directory:");
    fileNames.forEach((name) => {
      if (!name.startsWith(".") && parts.includes("--all")) {
        Logs("- " + name);
      } else if (name.startsWith(".")) {
      } else {
        Logs("- " + name);
      }
    });
  }
}

function mv(fileName, path, logs = console.log, del = true) {
  if(!loaded) return;
  function goto(pathName) {
    if(cd(pathName, logs) === false) {
      logs("directory not found");
      return;
    }
  }

  const startDir = currentDirectory;
  const startPath = currentPath;

  const pathParts = path.trim().split("/");
  const fileExists = currentDirectory.files.some(file => file.name === fileName) 
  if(!fileExists) {
    logs("file does not exist");
    return;
  }
  const file = currentDirectory.files.find(file => file.name === fileName);
  pathParts.forEach((part) => {
    part = part.trim();
    goto(part);
  });
  currentDirectory.files.push(file);
  currentDirectory = startDir;
  currentPath = startPath;

  if(del) {
    rm(fileName, logs);
  }
  saveRoot();
}

function cp(fileName, path, logs = console.log) {
  if(!loaded) return;
  mv(fileName, path, logs, false);
}

// READING AND WRITING FILES

function writeFile(fileName, content, log = console.log) {
  if(!loaded) return;
  const file = currentDirectory.files.find(
    (entry) => entry.name === fileName && entry.type === "file",
  );
  if (file) {
    file.content = content;
  } else {
    let fileParts = fileName.split(".");
    currentDirectory.files.push({
      type: "file",
      name: fileName,
      directory: currentPath + fileName,
      content: content,
      typeFile: fileParts[fileParts.length - 1]
    });
  }
  saveRoot();
}

function writeBinary(fileName, binArr, log = console.log) {
  if(!loaded) return;
  const file = currentDirectory.files.find(
    (entry) => entry.name === fileName && entry.type === "binary",
  );
  if (file) {
    file.content = binArr;
  } else {
    let fileParts = fileName.split(".");
    currentDirectory.files.push({
      type: "binary",
      name: fileName,
      directory: currentPath + fileName,
      content: binArr,
      typeFile: fileParts[fileParts.length - 1]
    });
  }
  saveRoot();
}

function readFile(fileName, log = console.log) {
  if(!loaded) return;
  let file = currentDirectory.files.find(
    (f) => f.name === fileName && f.type === "file",
  );
  if (file) {
    return file.content;
  } else {
    log("File not found");
  }
}

function readBin(fileName, log = console.log) {
  if(!loaded) return;
  let file = currentDirectory.files.find(
    (f) => f.name === fileName && f.type === "binary",
  );
  if (file) {
    return file.content;
  } else {
    log("File not found");
  }
}

function readDir() {
  if(!loaded) return;
  const list = [];
  currentDirectory.files.forEach((file) => {
    const item = {
      name: file.name,
      type: file.type,
      fileType: file.typeFile ?? "??"
    }
    list.push(item);
  });
  return list;
}

function refreshFiles() {
  loaded = false;
  (async () => {
  const potential = await localforage.getItem("rootSave");
  if (potential) {
    root = potential;
    currentDirectory = root;
    currentPath = "/";
  }
  loaded = true;
})();
}

function sendRefreshMessage() {
  const isEmbedded = window.self !== window.top;

  if(!isEmbedded) {
    return;
  }
  const message = {
    type: "REFRESH_ORDER"
  }

  const parentOrigin = window.parent.location.origin;

  window.parent.postMessage(message, parentOrigin);
}

window.addEventListener("message", (event) => {
  const ownOrigin = window.location.origin;
  if (event.origin !== ownOrigin) {
    console.log("unsafe data refresh attempt")
    return;
  }

  console.log("Message received from iframe:", event.data);
  
  if (event.data.type === "REFRESH_ORDER") {
    refreshFiles();
  }
});