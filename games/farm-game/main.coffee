# ========================================
# variables
# ========================================

# DOM & navigation
currentSidePage = "shop"
page = document.body

# stats & player data
currentSeed = null
money = 10
inventory = {}

# plot management
plotsCount = 20
plotManagement = new Array(plotsCount).fill null    
plots = []
growingPlants = []

# randomizer seeds
lastSeed = 0
lastWeatherSeed = 0
mutationChancePerSecond = 5 / (20 * 20 * 60)

# weather
currentWeather = null

# restocking
restockTime = 180
baseRestockTime = 180

# shop
shop = {}

# animals
animalManagement = 
    maxAnimals: 2
    animals: []
animalOutBoxes = []

# ========================================
# functionality
# ========================================

# stats
updateMoney = (amount = 0) -> 
    money += amount
    $("moneyCounter").innerText = "coins: #{money}"

updateEquippedDisplay = (equipped = null) ->
    place = $("equippedDisplay")
    place.innerHTML = ""
    if not equipped
        return
    place.appendChild document.createTextNode "current seed: " 
    emojiDisplayed = document.createElement "span"
    plant = plants[equipped]
    if plant.customization and plant.customization.type is "styleAttribute" and plant.customization.showInShop
        emojiDisplayed.style = plant.customization.content
    emojiDisplayed.innerText = plant.emoji
    place.appendChild emojiDisplayed


# plots & farm
clickPlot = (event) -> 
    plot = event.target.closest ".plot"
    return if not plot
    if(!plot.status || plot.status == "empty")
        if not currentSeed
            return
        if inventory[currentSeed].owned <= 0
            return

        plot.innerText = "🌱"

        plot.status = "growing"

        growPlant = 
            key: currentSeed
            planted: Date.now()
            plotIdx: plot.index
            id: Math.floor(Math.random() * 10000000000)

        plotManagement[plot.index] = growPlant

        inventory[currentSeed].owned--
        if inventory[currentSeed].owned <= 0
            currentSeed = null
        growingPlants.push growPlant
        renderShop() if currentSidePage is "shop"
        save()
    else if(plot.status == "grown")
        plot.status = "empty"
        plot.innerText = ""
        updateMoney plot.cropWorth
        plot.cropWorth = 0
        plotManagement[plot.index] = null
        save()

renderPlant = (plot, plant) ->
    emoji = document.createElement "span"
    emoji.innerText = plant.emoji
    if plant.customization and plant.customization.type is "styleAttribute"
        emoji.style.cssText = plant.customization.content
    plot.replaceChildren emoji

renderPlots = () ->
    now = Date.now()
    placeArea = $("placeArea")
    placeArea.replaceChildren()
    plots = []

    for plotIdx in [0..plotsCount - 1]
        plot = document.createElement "div"
        plot.index = plotIdx
        plot.classList.add "plot"
        placeArea.appendChild plot
        plots.push(plot)

    if plotManagement.length > plotsCount
        cutted = plotManagement.length - plotsCount
        plotManagement.splice(-cutted)

    growingPlants = []

    console.log plots

    for plotData in plotManagement
        if not plotData
            continue
        if plotData.planted + plants[plotData.key].duration * 1000 - now <= 0
            renderPlant plots[plotData.plotIdx], plants[plotData.key]
            plots[plotData.plotIdx].cropWorth = plants[plotData.key].sellPrice + Math.floor(Math.random() * plants[plotData.key].sellPriceVariance)
            plots[plotData.plotIdx].status = "grown"
        else
            plots[plotData.plotIdx].innerText = "🌱"
            plots[plotData.plotIdx].status = "growing"
        growingPlants.push plotData


# second updates
secondUpdate = () -> 
    removedIds = []
    now = Date.now()
    for growing in growingPlants
        
        # rain updates
        growing.planted -= 150 if currentWeather is "rain"
        
        # snowy updates
        growing.planted += 150 if currentWeather is "snowy"

        # thunderstorm updates
        changeOdds = Math.random()
        if changeOdds < mutationChancePerSecond and currentWeather is "thunderstorm"
            if plants[growing.key].variants and plants[growing.key].variants.length > 0
                variations = plants[growing.key].variants
                randomIdx = Math.floor(Math.random() * variations.length)
                variant = variations[randomIdx]
                growing.key = variant

        if growing.planted + plants[growing.key].duration * 1000 - now <= 0
            renderPlant plots[growing.plotIdx], plants[growing.key]
            removedIds.push growing.id
            plots[growing.plotIdx].status = "grown"
            plots[growing.plotIdx].cropWorth = plants[growing.key].sellPrice + Math.floor(Math.random() * plants[growing.key].sellPriceVariance)

    growingPlants = growingPlants.filter (growing) -> not removedIds.includes growing.id
    if removedIds.length > 0
        save()

    secondAnimalUpdate()
    stockCountDown()
    refreshWeather()

stockCountDown = () ->
    timer = $ "restockTimer"
    now = Date.now()
    interval = 180000
    curSeed = Math.floor now / interval

    if curSeed isnt lastSeed
        lastSeed = curSeed
        refreshShop()
        renderShop() if currentSidePage is "shop"
        notification "farm game shop refreshed!"
    msLeft = interval - (now % interval)
    totalSLeft = Math.ceil msLeft / 1000
    minutesLeft = Math.floor totalSLeft / 60
    secondsLeft = totalSLeft % 60

    if secondsLeft < 10
        secondsLeft = "0#{secondsLeft}"
    
    return if not timer
    timer.innerText = "restock in: #{minutesLeft}:#{secondsLeft}"



# buying and equipping plants
buyPlant = (plant) -> 
    if money < plant.buyPrice
        return
    if plant.stock <= 0
        return
    updateMoney -plant.buyPrice
    inventory[plant.name].owned++
    shop[plant.name].stock--
    save()
    renderShop() if currentSidePage is "shop"

equipPlant = (plant) ->
    if(inventory[plant.name].owned <= 0)
        return
    currentSeed = plant.name
    updateEquippedDisplay(currentSeed)
    renderShop() if currentSidePage is "shop"

clearSidePage = () -> 
    sidePage = $("sidePage")
    for box in sidePage.querySelectorAll ".shopItemBox"
        box.remove()

    for head in sidePage.querySelectorAll ".shopHead"
        head.remove()

    for item in sidePage.querySelectorAll ".sidePageChild"
        item.remove()

    sidePage

# rendering shop
refreshShop = () ->
  baseSeed = Math.floor Date.now() / 180000
  index = 0

  for own key, plant of plants
    index++
    shop[plant.name] = Object.assign {}, plant
    x = Math.sin(baseSeed + index) * 104729
    chance = x - Math.floor x

    if chance < plant.shopChance
      y = Math.sin(baseSeed + index * 100) * 104729
      stockRand = y - Math.floor y
      shop[plant.name].stock = plant.shopMin + Math.floor(stockRand * (plant.shopMax - plant.shopMin + 1))
    else
      shop[plant.name].stock = 0
    
renderShop = () -> 
    scrolled = $("sidePage").scrollTop
    shopElement = clearSidePage()

    mainHead = document.createElement "h1"
    mainHead.innerText = "shop"
    mainHead.classList.add "shopHead"
    shopElement.appendChild mainHead

    timeCounter = document.createElement "h3"
    timeCounter.id = "restockTimer"
    timeCounter.classList.add "shopHead"
    shopElement.appendChild timeCounter

    cropsHead = document.createElement "h2"
    cropsHead.innerText = "crops"
    cropsHead.classList.add "shopHead"
    shopElement.appendChild cropsHead
    for own key, plant of shop
        if plant.shopWeatherExclusive
            continue if plant.shopWeatherExclusive isnt currentWeather

        box = document.createElement "div"
        box.classList.add "shopItemBox"

        if plant.shopExclusiveCardColor
            box.style.backgroundColor = plant.shopExclusiveCardColor

        title = document.createElement "h2"
        emoji = document.createElement "span"
        emoji.innerText = plant.emoji
        if plant.customization and plant.customization.type is "styleAttribute" and plant.customization.showInShop
            emoji.style.cssText = plant.customization.content
        title.appendChild emoji
        title.appendChild document.createTextNode "     #{plant.name}"
        box.appendChild title

        amount = document.createElement "p"
        amount.innerText = "stock: #{plant.stock}, owned: #{inventory[plant.name].owned}, price: #{plant.buyPrice}"
        box.appendChild amount

        buyBtn = document.createElement "button"
        buyBtn.innerText = "buy"
        buyBtn.classList.add "buyBtn"

        buyBtn.shopBtnType = "buyCrop"
        buyBtn.plant = plant

        equipBtn = document.createElement "button"
        equipBtn.innerText = "equip"
        if currentSeed and currentSeed is plant.name
            equipBtn.innerText = "equipped"
        equipBtn.classList.add "buyBtn"
        equipBtn.classList.add "equipBtn"

        equipBtn.shopBtnType = "equipCrop"
        equipBtn.plant = plant

        box.appendChild buyBtn
        box.appendChild equipBtn

        buyBtn.classList.add "shopBtn"
        equipBtn.classList.add "shopBtn"

        shopElement.appendChild box

    upgradesHead = document.createElement "h2"
    upgradesHead.innerText = "upgrades"
    upgradesHead.classList.add "shopHead"
    shopElement.appendChild upgradesHead

    box = document.createElement "div"
    box.classList.add "shopItemBox"
        
    title = document.createElement "h2"
    title.innerText = "extra farm plot"
    box.appendChild title

    amount = document.createElement "p"
    evaluatedAmount = Math.round(500 * (1.4 ** Math.max(0, plotsCount - 20)))
    amount.innerText = "price: #{evaluatedAmount}"
    box.appendChild amount

    buyBtn = document.createElement "button"
    buyBtn.innerText = "buy"
    buyBtn.classList.add "buyBtn"

    buyBtn.onclick = do (plant) ->
        ->
            if money < evaluatedAmount
                return
            updateMoney -evaluatedAmount
            plotsCount++
            save()
            renderShop()
            renderPlots()

    box.appendChild buyBtn

    shopElement.appendChild box

    shopElement.scrollTop = scrolled
    
    if not currentSeed
        updateEquippedDisplay()

    stockCountDown()

handleSidePageClick = (event) ->
    if currentSidePage is "shop"
        button = event.target.closest ".shopBtn"
        return if not button
        return if not button.shopBtnType
        if button.shopBtnType is "buyCrop"
            return if not button.plant
            buyPlant button.plant
        else if button.shopBtnType is "equipCrop"
            return if not button.plant
            equipPlant button.plant
    else if currentSidePage is "animals"
        clicked = event.target.closest ".animalsClickable"
        return if not clicked
        return if not clicked.clickType
        if clicked.clickType is "outBox"
            return if clicked.index is undefined or clicked.index is null

            animal = animalManagement.animals[clicked.index]
            console.log animal.currentOutItems
            return if animal.currentOutItems <= 0

            animal.currentOutItems--
            updateMoney animal.output.sellPrice + Math.ceil(Math.random() * animal.output.sellPriceVariance)
            save()
            renderAnimalPart()
        else if clicked.clickType is "delBtn"
            return if clicked.animalIdx is undefined or clicked.animalIdx is null

            animalManagement.animals.splice clicked.animalIdx, 1
            save()
            renderAnimalPart()


# animals
renderAnimalPart = () -> 
    animalOutBoxes = []
    animalPage = clearSidePage()

    mainTitle = document.createElement "h1"
    mainTitle.classList.add "shopHead"
    mainTitle.innerText = "animals"
    animalPage.appendChild mainTitle

    counter = document.createElement "h3"
    counter.classList.add "shopHead"
    counter.innerText = "owned animals: #{animalManagement.animals.length}/#{animalManagement.maxAnimals}"
    animalPage.appendChild counter

    # rendering animals
    i = 0
    for animal in animalManagement.animals 
        box = document.createElement "div"
        box.classList.add "shopItemBox"

        animalName = document.createElement "h3"
        animalName.innerText = "#{animal.emoji}    #{animal.name}"
        box.appendChild animalName

        delBtn = document.createElement "button"
        delBtn.classList.add "animalDelBtn"
        delBtn.animalIdx = i
        delBtn.classList.add "animalsClickable"
        delBtn.innerText = "🗑"
        delBtn.clickType = "delBtn"
        box.appendChild delBtn

        outBox = document.createElement "div"
        outBox.classList.add "animalOutBox"
        outBox.classList.add "animalsClickable"
        outBox.clickType = "outBox"
        outBox.index = i

        if animal.currentOutItems > 0
            span = document.createElement "span"
            span.innerText = animal.output.emoji
            outBox.appendChild span

        box.appendChild outBox
        box.classList.add "animalBox"

        animalPage.appendChild box

        animal.index = i
        animalOutBoxes.push outBox

        i++ 

    # making animal shop
    shopHead = document.createElement "h2"
    shopHead.innerText = "animal shop"
    shopHead.classList.add "shopHead"
    animalPage.appendChild shopHead

    list = document.createElement "select"
    list.classList.add "sidePageChild"

    for own key, animal of animals
        option = document.createElement "option"
        option.innerText = "#{animal.price} coins: #{animal.emoji} --- #{animal.name}"
        list.appendChild option

    animalPage.appendChild list

    buyBtn = document.createElement "button"
    buyBtn.innerText = "buy"
    buyBtn.classList.add "sidePageChild"

    buyBtn.onclick = do (list) ->
        ->
            valueParts = list.value.split "-"
            animalName = valueParts.pop().trim()
            buyAnimal animalName
            
    
    animalPage.appendChild buyBtn

buyAnimal = (animalName) -> 
    return if animalManagement.animals.length >= animalManagement.maxAnimals
    animal = animals[animalName]
    return if not animal
    return if money < animal.price

    updateMoney(-animal.price)

    animalOwned =
        lastOut: Date.now()
        output: animal.output
        currentOutItems: 0
        name: animal.name
        emoji: animal.emoji
        id: Math.floor(Math.random() * 10000000)

    animalManagement.animals.push animalOwned

    save()
    renderAnimalPart() if currentSidePage is "animals"

secondAnimalUpdate = () ->
    changeCount = 0

    updateAnimalOut = (animal) ->
        if animal.output.time * 1000 <= Date.now() - animal.lastOut 
            if animal.currentOutItems >= animal.output.max
                animal.lastOut = Date.now()
                return
            animal.currentOutItems += 1
            animal.lastOut += animal.output.time * 1000
            changeCount++
            updateAnimalOut(animal)

    for animal in animalManagement.animals
        updateAnimalOut(animal)

    if changeCount > 0 and currentSidePage is "animals"
        renderAnimalPart()

# weather
refreshWeather = () ->
    baseSeed = Math.floor Date.now() / 600000
    return if baseSeed is lastWeatherSeed

    x = Math.sin(baseSeed) * 2147483647
    chance = x - Math.floor x

    if chance < 0.2
        currentWeather = "rain"
    else if chance < 0.4
        currentWeather = "thunderstorm"
    else if chance < 0.6
        currentWeather = "snowy"
    else 
        currentWeather = null

    updateWeatherDisplay()

updateWeatherDisplay = () ->
    place = $("weatherDisplay")
    if currentWeather is "rain"
        place.innerText = "🌧"
        place.title = "weather: rainy, crops grow 15% faster"
    else if currentWeather is "thunderstorm"
        place.innerText = "🌩"
        place.title = "weather: thunderstorm, some crops have a small chance of mutating into their variants"
    else if currentWeather is "snowy"
        place.innerText = "🌨"
        place.title = "weather: snowy, crops grow 15% slower"
    else
        place.innerText = ""
        place.title = "weather: clear"

    renderShop() if currentSidePage is "shop"

# inventory and save handeling
loadInventory = () ->
    potential = await localforage.getItem "farmGameInventory"
    if potential
        inventory = potential
        for own key, value of plants when key not of inventory
            inventory[key] =
                owned: 0
    else
        for plantKey in Object.keys(plants)
            inventory[plantKey] =
                owned: 0
    maybeMoney = await localforage.getItem "farmGameMoney"
    if maybeMoney
        money = maybeMoney
        updateMoney()
    refreshShop()
    renderShop() if currentSidePage is "shop"

loadPlots = () -> 
    potential = await localforage.getItem "farmGamePlotManagement"
    if potential 
        storedAmount = Number potential.amount
        if Number.isInteger(storedAmount) and storedAmount > 0
            plotsCount = Math.max(plotsCount, storedAmount)
        plotManagement = potential.register
        while plotManagement.length < plotsCount
            plotManagement.push null

    renderPlots()
    renderShop() if currentSidePage is "shop"

loadAnimals = () ->
    potential = await localforage.getItem "farmGameAnimalManagement"
    if potential
        animalManagement = potential
        secondAnimalUpdate()

save = () -> 
    localforage.setItem "farmGameInventory", inventory
    plotManagementObj = 
        amount: plotsCount
        register: plotManagement
    localforage.setItem "farmGamePlotManagement", plotManagementObj
    localforage.setItem "farmGameAnimalManagement", animalManagement
    localforage.setItem "farmGameMoney", money


# starting
initialize = () -> 
    await loadInventory()
    await loadPlots()
    await loadAnimals()
    setInterval secondUpdate, 1000

    $("placeArea").addEventListener "click", clickPlot
    $("sidePage").addEventListener "click", handleSidePageClick

initialize()