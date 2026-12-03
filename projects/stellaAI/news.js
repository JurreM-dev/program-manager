import news from "./news.json" with { type: "json" };

const newsPage = document.getElementById("researchNewspage");

const readPlace = document.createElement("div");
readPlace.style.display = "none"
readPlace.style.padding = "20px"
newsPage.appendChild(readPlace);

readPlace.toggle = () => {
    if(readPlace.style.display === "none") {
        readPlace.style.display = "block"
    } else {
        readPlace.style.display = "none"
    }
}

news.reverse().forEach((article) => {
    const articleHeader = document.createElement("div");
    articleHeader.classList.add("article-header");
    articleHeader.innerHTML = `
        <h2>${article.title}</h2>
        <p>${article.date}</p>
    `;
    newsPage.appendChild(articleHeader);
    articleHeader.addEventListener("click", () => {
        readPlace.innerHTML = `
            <h3>${article.title}</h3>
            <p>${article.content}</p>
        `;
        readPlace.toggle();
    });
})