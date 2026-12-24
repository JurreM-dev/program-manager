plots = 5
currentSeed = "carrot"

page = document.body

clickPlot = (event) -> 
    plot = event.target.closest ".plot"

    plot.innerText = plants[currentSeed].emoji

for plot in [0..plots]
    plot = document.createElement "div"
    plot.classList.add "plot"
    document.getElementById("placeArea").appendChild plot

document.getElementById("placeArea").addEventListener "click", clickPlot