document.body.addEventListener("contextmenu", openStarter);

function stopProp(event) {
    event.stopPropagation();
}

function openStarter(event) {
    event.preventDefault();

    openContextMenu(event.x, event.y, ["startTerminalBtn", "newFileBtn"]);
}

const revealed = [];
let closer;
let preventer;

function openContextMenu(x, y, includedArr) {
    const menu = document.getElementById("contextMenu");

    menu.style.display = "flex";

    menu.style.top = `${y}px`;
    menu.style.left = `${x}px`;

    includedArr.forEach((included) => {
        const reveal = document.getElementById(included);
        revealed.push(reveal);
        reveal.style.display = "block"
    });

    menu.addEventListener('pointerdown', stopProp);

    document.body.addEventListener('pointerdown', closeContextMenu);
}

function closeContextMenu(event) {
    const menu = document.getElementById("contextMenu");
    menu.style.display = "none";

    for(let i = revealed.length - 1; i >= 0; i--) {
        revealed[i].style.display = "none";
        revealed.pop();
        console.log(revealed);
    }

    removeEventListener('pointerdown', menu);
    removeEventListener('pointerdown', document.body);
}