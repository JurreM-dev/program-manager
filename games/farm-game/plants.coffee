plants =
    carrot: 
        name: "carrot"
        duration: 10
        shopChance: 1
        shopMin: 15
        shopMax: 25
        sellPrice: 20
        sellPriceVariance: 8
        buyPrice: 10
        emoji: "🥕"
        customization: null
    lettuce: 
        name: "lettuce"
        duration: 18
        shopChance: 0.8
        shopMin: 10
        shopMax: 30
        sellPrice: 30
        sellPriceVariance: 5
        buyPrice: 18
        emoji: "🥬"
        customization: null
    strawberry:
        name: "strawberry"
        duration: 30
        shopChance: 0.95
        shopMin: 3
        shopMax: 9
        sellPrice: 45
        sellPriceVariance: 20
        buyPrice: 35
        emoji: "🍓"
        variants: ["orange strawberry", "blue strawberry"]
        customization: null
    tomato: 
        name: "tomato"
        duration: 45
        shopChance: 0.8
        shopMin: 2
        shopMax: 12
        sellPrice: 55
        sellPriceVariance: 40
        buyPrice: 40
        emoji: "🍅"
        customization: null
    potato: 
        name: "potato"
        duration: 60
        shopChance: 0.7
        shopMin: 1
        shopMax: 5
        sellPrice: 75
        sellPriceVariance: 50
        buyPrice: 65
        emoji: "🥔"
        variants: ["giant potato"]
        customization: null
    corn: 
        name: "corn"
        duration: 120
        shopChance: 0.5
        shopMin: 3
        shopMax: 11
        sellPrice: 150
        sellPriceVariance: 50
        buyPrice: 120
        emoji: "🌽"
        customization: null
    wheat: 
        name: "wheat"
        duration: 160
        shopChance: 0.42
        shopMin: 10
        shopMax: 30
        sellPrice: 70
        sellPriceVariance: 100
        buyPrice: 55
        emoji: "🌾"
        customization: null
    apple:
        name: "apple"
        duration: 600
        shopChance: 0.38
        shopMin: 1
        shopMax: 5
        sellPrice: 350
        sellPriceVariance: 200
        buyPrice: 200
        emoji: "🍎"
        variants: ["golden apple"]
        customization: null
    blueberries:
        name: "blueberries"
        duration: 210
        shopChance: 0.6
        shopMin: 4
        shopMax: 20
        sellPrice: 100
        sellPriceVariance: 50
        buyPrice: 80
        emoji: "🫐"
        customization: null
    "blue strawberry":
        name: "blue strawberry"
        duration: 330
        shopChance: 0.25
        shopMin: 1
        shopMax: 5
        sellPrice: 10
        sellPriceVariance: 2500
        buyPrice: 1000
        emoji: "🍓"
        variants: ["strawberry", "orange strawberry"]
        customization:
            type: "styleAttribute"
            showInShop: true
            content: "filter: hue-rotate(250deg);"
    grapes:
        name: "grapes"
        duration: 480
        shopChance: 0.55
        shopMin: 3
        shopMax: 8
        sellPrice: 300
        sellPriceVariance: 200
        buyPrice: 250
        emoji: "🍇"
        variants: ["thunder grapes"]
        customization: null
    watermelon:
        name: "watermelon"
        duration: 400
        shopChance: 0.45
        shopMin: 4
        shopMax: 8
        sellPrice: 500
        sellPriceVariance: 350
        buyPrice: 400
        emoji: "🍉"
        customization: null
    "golden apple":
        name: "golden apple"
        duration: 1200
        shopChance: 0.19
        shopMin: 1
        shopMax: 3
        sellPrice: 1000
        sellPriceVariance: 500
        buyPrice: 650
        emoji: "🍎"
        variants: ["apple"]
        customization:
            type: "styleAttribute"
            showInShop: true
            content: "filter: sepia(100%) saturate(300%) brightness(110%);"
    pepper: 
        name: "pepper"
        duration: 780
        shopChance: 0.15
        shopMin: 2
        shopMax: 5
        sellPrice: 200
        sellPriceVariance: 5000
        buyPrice: 2000
        emoji: "🌶"
        customization: null
    pineapple:
        name: "pineapple"
        duration: 660
        shopChance: 0.21
        shopMin: 1
        shopMax: 7
        sellPrice: 850
        sellPriceVariance: 600
        buyPrice: 700
        emoji: "🍍"
        customization: null
    "giant potato":
        name: "giant potato"
        duration: 800
        shopChance: 0.05
        shopMin: 1
        shopMax: 1
        sellPrice: 2000
        sellPriceVariance: 2000
        buyPrice: 900
        emoji: "🥔"
        variants: ["potato"]
        customization:
            type: "styleAttribute"
            showInShop: false
            content: "font-size: 300px;"
    "orange strawberry":
        name: "orange strawberry"
        duration: 1200
        shopChance: 0.09
        shopMin: 2
        shopMax: 6
        sellPrice: 3200
        sellPriceVariance: 1000
        buyPrice: 1100
        emoji: "🍓"
        variants: ["strawberry", "blue strawberry"]
        customization:
            type: "styleAttribute"
            showInShop: true
            content: "filter: hue-rotate(50deg) saturate(160%) brightness(130%);"
    "thunder grapes":
        name: "thunder grapes"
        duration: 900
        shopChance: 0.9
        shopWeatherExclusive: "thunderstorm"
        shopExclusiveCardColor: "yellow"
        shopMin: 1
        shopMax: 15
        sellPrice: 1500
        sellPriceVariance: 1000
        buyPrice: 950
        emoji: "🍇"
        variants: ["grapes"]
        customization: 
            type: "styleAttribute"
            showInShop: true
            content: "filter: hue-rotate(120deg) invert(100%) saturate(100%) brightness(150%); text-shadow: 0 0 10px red;"