plots = 5
currentSeed = null
money = 10
inventory = {}

growingPlants = []
id = 1

page = document.body

updateMoney = (amount) -> 
    money += amount
    document.getElementById("moneyCounter").innerText = "coins: #{money}"

clickPlot = (event) -> 
    plot = event.target.closest ".plot"
    if(!plot.status || plot.status == "empty")
        if(not currentSeed) 
            return

        plot.innerText = "🌱"

        plot.status = "growing"

        growPlant = 
            key: currentSeed
            plotElement: plot
            timeLeft: plants[currentSeed].duration
            id: id++

        growingPlants.push growPlant
    else if(plot.status == "grown")
        plot.status = "empty"
        plot.innerText = ""
        updateMoney plot.cropWorth
        plot.cropWorth = 0
        

secondUpdate = () -> 
    removedIds = []
    for growing in growingPlants
        growing.timeLeft--
        if growing.timeLeft <= 0
            growing.plotElement.innerText = plants[growing.key].emoji
            removedIds.push growing.id
            growing.plotElement.status = "grown"
            growing.plotElement.cropWorth = plants[growing.key].sellPrice + Math.floor(Math.random() * plants[growing.key].sellPriceVariance)

    growingPlants = growingPlants.filter (growing) -> not removedIds.includes growing.id
        
    
renderShop = () -> 
    shop = document.getElementById("shop")
    for own key, plant of plants
        box = document.createElement "div"
        box.classList.add "shopItemBox"
        
        title = document.createElement "h2"
        title.innerText = plant.emoji + "  " + plant.name
        box.appendChild title

        amount = document.createElement "p"
        amountCount = plant.shopMin + Math.floor(Math.random() * (plant.shopMax - plant.shopMin))
        amount.innerText = "stock: #{amountCount}"
        box.appendChild amount

        shop.appendChild box

loadInventory = () ->
    for plantKey in Object.keys(plants)
        inventory[plantKey] =
            owned: 0

    console.log inventory

setInterval secondUpdate, 1000

for plot in [0..plots]
    plot = document.createElement "div"
    plot.classList.add "plot"
    document.getElementById("placeArea").appendChild plot

document.getElementById("placeArea").addEventListener "click", clickPlot
loadInventory()
renderShop()