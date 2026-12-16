function openFile(path) {
  let parts = path.split("/");
  const fileName = parts[parts.length - 1];
  parts.pop();

  console.log(parts);

  for (const part of parts) {
    if (!part) continue;
    cd(part, console.log);
  }

  console.log(readDir());
  console.log(fileName);
  const contents = readFile(fileName, console.log);
  if (!contents && contents !== "") {
    notification("could not properly read file");
    return;
  }
  const usedBody = document.createElement("div");
  usedBody.classList.add("fill");

  const typer = document.createElement("textarea");
  typer.classList.add("fill");
  typer.value = contents;
  typer.spellcheck = false;
  typer.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      writeFile(fileName, typer.value);
      notification(`saved file: ${fileName}`);
    }
  });
  usedBody.appendChild(typer);

  createStellaWindow(`file: ${fileName}`, usedBody);
}

function createAndOpenFile() {
  const fileName = prompt("file name?");
  if(!fileName) {
    return;
  }
  touch(fileName, notification);
  openFile(fileName);
}