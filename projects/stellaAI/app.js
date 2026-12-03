import { models } from "../../systems/stellaAI/modelList.js";

const pages = document.querySelectorAll(".page");
pages.forEach((page) => {
    page.style.display = "none";
});
document.getElementById("chatpage").style.display = "flex"

const page = {
    _current: "chatpage",

    get current() {
        return this._current;
    },

    set current(pageId) {
        if (this._current === pageId) return;

        const currentPage = document.getElementById(this._current);
        const newPage = document.getElementById(pageId);

        if (!newPage) {
            console.error(`Page with ID "${pageId}" not found.`);
            return;
        }

        currentPage.style.display = "none";
        newPage.style.display = "flex";

        this._current = pageId;
    }
}

document.getElementById("chatBtn").onclick = () => {
    page.current = "chatpage";
}
document.getElementById("researchNewsBtn").onclick = () => {
    page.current = "researchNewspage"
}

const optionsPlace = document.getElementById("modelSelector");
Object.keys(models).reverse().forEach((key) => {
    if(!(models[key].status === "deprecated" || models[key].status === "experimental" || models[key].status === "discontinued" || models[key].status === "internal")) {
        const option = document.createElement("option");
        console.log(key)
        option.innerText = key;
        optionsPlace.appendChild(option)
    }
})