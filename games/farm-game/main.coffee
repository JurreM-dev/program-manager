plots = 5
currentSeed = "carrot"
growingPlants = []
id = 1

page = document.body

clickPlot = (event) -> 
    plot = event.target.closest ".plot"

    plot.innerText = "🌱"

    plot.status = "growing"

    growPlant = 
        key: currentSeed
        plotElement: plot
        timeLeft: plants[currentSeed].duration
        id: id++

    growingPlants.push growPlant

secondUpdate = () -> 
    removedIds = []
    for growing in growingPlants
        growing.timeLeft--
        if growing.timeLeft <= 0
            growing.plotElement.innerText = plants[growing.key].emoji
            removedIds.push growing.id
            growing.plotElement.status = "grown"
            growing.plotElement.cropWort = plants[growing.key].sellPrice + Math.floor(Math.random() * plants[growing.key].sellPriceVariance)

    growingPlants = growingPlants.filter (growing) -> not removedIds.includes growing.id
        
    


setInterval secondUpdate, 1000

for plot in [0..plots]
    plot = document.createElement "div"
    plot.classList.add "plot"
    document.getElementById("placeArea").appendChild plot

document.getElementById("placeArea").addEventListener "click", clickPlot