import {CreatureArray, ImportedMonster, Monster, Player} from "/creatures.js"
import {createElement, id} from "/script.js"
import {} from "/storage.js"
import monsters from "/monsters.json" with {type:"json"}
import {popup} from "/popup.js";
import {roll} from "/Dungeons-and-Initiative/dndScript.js";

let initBox = id("initBox")
let creatureArray = new CreatureArray(localStorage.get("Encounter"))

function overlay() {
    let overlayObject = window.document.body.createElement("div", ["overlay"])
    overlayObject.addEventListener("click", function(event) {
        if (event.target === overlayObject) {
            this.parentElement.removeChild(this)
            loadCreatures()
        }
    })
    return overlayObject.createElement("div")
}

function tooltip(text, event, parent, useHTML=false) {
    document.querySelectorAll('.tooltip').forEach(e => e.remove());
    let tooltipObject = window.document.body.createElement("div", ["tooltip"], text, "", useHTML)
    tooltipObject.setAttribute("style", `left: ${event.pageX + 12}px; top: ${event.pageY + 12}px;`)
    window.addEventListener("mousemove", function(moveEvent) {
        tooltipObject.setAttribute("style", `left: ${moveEvent.pageX + 12}px; top: ${moveEvent.pageY + 12}px;`)
    })
    checkHover()

    function checkHover() {
        setTimeout(function(){
            if (tooltipObject.matches(":hover") || parent.matches(":hover")) {
                checkHover()
            } else {
                window.document.body.removeChild(tooltipObject)
            }
        }, 1000)
    }
}

sessionStorage.set("lastClickedIndex", -1)
sessionStorage.set("currentlyActive", [])

function loadCreatures() {
    creatureArray.sort()
    localStorage.set("Encounter", creatureArray.json())
    initBox.clear()

    function flip(index) {
        if (sessionStorage.includes("currentlyActive", index)) {
            sessionStorage.pull("currentlyActive", index)
            initBox.children[index].classList.remove("active")
        } else {
            sessionStorage.push("currentlyActive", index)
            initBox.children[index].classList.add("active")
        }
    }

    for (let i = 0; i < creatureArray.length(); i++) {
        let creatureObject = initBox.renderCreature(creatureArray.get(i))
        if (sessionStorage.get("currentlyActive").includes(i)) {
            creatureObject.classList.add("active")
        }
        creatureObject.addEventListener("click", function(event) {
            let thisIndex = Array.from(initBox.children).indexOf(this)
            if (event.ctrlKey) {
                flip(thisIndex)
            } else if (event.shiftKey) {
                let start
                let end
                let lastClicked = sessionStorage.get("lastClickedIndex")
                if (lastClicked > thisIndex) {
                    start = thisIndex
                    end = lastClicked - 1
                } else {
                    start = lastClicked + 1
                    end = thisIndex
                }
                for (let j = start; j <= end; j++) {
                    flip(j)
                }
            } else {
                for (let j = 0; j < initBox.children.length; j++) {
                    initBox.children[j].classList.remove("active")
                }
                if (sessionStorage.includes("currentlyActive", thisIndex)) {
                    sessionStorage.set("currentlyActive", [])
                    this.classList.remove("active")
                } else {
                    sessionStorage.set("currentlyActive", [thisIndex])
                    this.classList.add("active")
                }
            }
            sessionStorage.set("lastClickedIndex", thisIndex)

            let active = sessionStorage.get("currentlyActive")
            let activeObjects = []
            for (let i = 0; i < active.length; i++) {
                activeObjects.push(creatureArray.get(active[i]))
            }
            let selectedMonster
            let textMessage = "Monster Data Unavailable"
            if (active.length === 1 && activeObjects[0].constructor.name === "ImportedMonster") {
                selectedMonster = active[0]
            } else if (active.length > 1 && activeObjects[0].constructor.name === "ImportedMonster") {
                let testedElement = activeObjects[0].name
                if (activeObjects.every((element) => element.name === testedElement)) {
                    selectedMonster = testedElement
                } else {
                    textMessage = "Multiple Monsters Selected"
                }
            } else {
                textMessage = "No Compatible Monsters Selected"
            }
            let monsterDataObject = id("monsterData")
            monsterDataObject.clear()
            if ((selectedMonster !== null) && (selectedMonster !== undefined)) {
                activeObjects[0].statblock(monsterDataObject.createElement("div"))
            } else {
                monsterDataObject.createElement("h1", [], textMessage)
            }
        })
    }
}

window.addEventListener("keydown", function(event) {
    if (event.key === "Backspace" || event.key === "Delete") {
        deleteCreatures(event)
    }
})

id("deleteButton").addEventListener("click", function(event) {
    deleteCreatures(event)
})

function deleteCreatures(event) {
    if (sessionStorage.get("currentlyActive").length > 0) {
        if (event.shiftKey || window.confirm("Are you sure you want to delete?")) {
            let selectedCreatures = sessionStorage.get("currentlyActive")
            for (let i = 0; i < selectedCreatures.length; i++) {
                initBox.children[selectedCreatures[i]].remove()
                creatureArray.delete(i)
                localStorage.set("Encounter", creatureArray.json())
            }
            sessionStorage.set("currentlyActive", [])
        }
    }
}

id("editCondButton").addEventListener("click", function() {
    let selectedCreatures = sessionStorage.get("currentlyActive")
    if (selectedCreatures.length > 0) {
        let overlayObject = overlay()
        let creature = creatureArray.get(selectedCreatures[0])
        let premadeBox = overlayObject.createElement("div", ["premadeCond"], "Existing conditions will go here... eventually")

        let removeBox = overlayObject.createElement("div", ["removeCond"])
        if (selectedCreatures.length > 1) {
            removeBox.textContent = "Multiple Creatures Selected"
        } else {
            for (let i = 0; i < creature.conditions.length(); i++) {
                if (creature.conditions.get(i) === "Dead" || creature.conditions.get(i) === "Bloodied") {
                    removeBox.createElement("div", [], creature.conditions.get(i))
                } else {
                    let elementBox = removeBox.createElement("div", [], creature.conditions.get(i))
                    elementBox.createElement("button", [], "X")
                    elementBox.addEventListener("click", function () {
                        creature.removeCond(this.textContent.slice(0, -1))
                        creatureArray.set(selectedCreatures[0], creature)
                        this.parentElement.removeChild(this)
                    })
                }
            }
        }

        let customBox = overlayObject.createElement("div", ["customCond"])
        let customTitle = customBox.createElement("h3", [], "Add Custom Conditions")
        let customText = customBox.createElement("input")
        customBox.break()
        customText.type = "text"
        customBox.createElement("button", [], "Add Condition").addEventListener("click", function(event) {
            if (Boolean(customText.value.trim())) {
                for (let i = 0; i < selectedCreatures.length; i++) {
                    creatureArray.get(i).addCond(customText.value)
                }
            }
            if (!event.shiftKey) {
                window.document.body.removeChild(overlayObject.parentElement)
                loadCreatures()
            } else {
                if (selectedCreatures.length === 1) {
                    let elementBox = removeBox.createElement("div", [], customText.value)
                    elementBox.createElement("button", [], "X")
                    elementBox.addEventListener("click", function() {
                        creature.removeCond(this.textContent.slice(0, -1))
                        creatureArray.set(selectedCreatures[0], creature)
                        this.parentElement.removeChild(this)
                    })
                }
            }
        })
    }
})

id("import").addEventListener("click", function() {
    let overlayObject = overlay()
    let scrollbox = overlayObject.createElement("div", ["importMonsters"])
    Object.entries(monsters).forEach(([name, data]) => {
        let monsterObject = scrollbox.createElement("div", [], name)
        monsterObject.addEventListener("click", function(event) {
            creatureArray.push(new ImportedMonster(name, data))
            if (!event.shiftKey) {
                window.document.body.removeChild(overlayObject.parentElement)
                loadCreatures()
            }
        })
        monsterObject.addEventListener("mouseover", function(event) {
            tooltip(`CR: ${data["CR"] >= 1 ? data["CR"] : "1/" + 1 / data["CR"]}<br>Type: ${data["Type"]}<br>AC: ${data["Armour"]}<br>HP: ${data["HP"][0]}d${data["HP"][1]}+${data["HP"][2]}`, event, this, true)
        })
    })
})

id("addMonster").addEventListener("click", function() {
    let overlayObject = overlay()
    const monsterData = {"Initiative": "initiative", "Health": "health", "Armour Class": "armour", "Name": "name", "Unique Identifier": "identifier"}
    overlayObject.break(1)
    Object.entries(monsterData).forEach(([text, id]) => {
        overlayObject.createElement("label", [], text + ": ").setAttribute("for", id)
        overlayObject.createElement("input", [], "", id).type = "text"
        overlayObject.break(2)
    })
    overlayObject.createElement("button", [], "Add Monster").addEventListener("click", function() {
        let armour = parseInt(id("armour").value)
        if (!isNaN(armour)) {
            let health = id("health").value
            if (health.search("\dd\d+\d") || !isNaN(parseInt(health))) {
                let initiative = id("initiative").value
                let initBonus
                let initStatic
                if (initiative.search("\\+\\d") || initiative.search("-\\d")) {
                    initBonus = parseInt(initiative)
                } else if (!isNaN(parseInt(initiative))) {
                    initStatic = parseInt(initiative)
                    initBonus = 0
                }
                if (initBonus) {
                    let newMonster = new Monster(initBonus, health, armour, id("name").value, id("identifier").value)
                    if (initStatic) {
                        newMonster.init = initStatic
                    }
                    creatureArray.push(newMonster)
                    loadCreatures()
                    window.document.body.removeChild(overlayObject.parentElement)
                }
            }
        }
    })
})

id("addPlayer").addEventListener("click", function() {
    let overlayObject = overlay()
    const playerData = {"Initiative": "initiative", "Armour Class": "armour", "Name": "name"}
    overlayObject.break(1)
    Object.entries(playerData).forEach(([text, id]) => {
        overlayObject.createElement("label", [], text + ": ").setAttribute("for", id)
        overlayObject.createElement("input", [], "", id).type = "text"
        overlayObject.break(2)
    })
    overlayObject.createElement("button", [], "Add Player").addEventListener("click", function() {
        let armour = parseInt(id("armour").value)
        if (!isNaN(armour)) {
            let initiative = id("initiative").value
            let initBonus = 0
            let initStatic
            if (initiative.search("\\+\\d") || initiative.search("-\\d")) {
                initBonus = parseInt(initiative)
            } else if (!isNaN(parseInt(initiative))) {
                initStatic = parseInt(initiative)
            }
            let newPlayer = new Player(initBonus, armour, id("name").value)
            if (initStatic) {
                newPlayer.init = initStatic
            }
            creatureArray.push(newPlayer)
            loadCreatures()
            window.document.body.removeChild(overlayObject.parentElement)
        }
    })
})

let healthInput = id("healthInput")
id("healButton").addEventListener("click", function() {
    for (let i = 0; i < sessionStorage.get("currentlyActive").length; i++) {
        creatureArray.get(sessionStorage.get("currentlyActive")[i]).heal(healthInput.value)
    }
    loadCreatures()
})
id("harmButton").addEventListener("click", function() {
    for (let i = 0; i < sessionStorage.get("currentlyActive").length; i++) {
        creatureArray.get(sessionStorage.get("currentlyActive")[i]).harm(healthInput.value)
    }
    loadCreatures()
})
id("tempButton").addEventListener("click", function() {
    for (let i = 0; i < sessionStorage.get("currentlyActive").length; i++) {
        creatureArray.get(sessionStorage.get("currentlyActive")[i]).temp(healthInput.value)
    }
    loadCreatures()
})

id("identifierButton").addEventListener("click", function() {
    if (sessionStorage.get("currentlyActive").length === 1) {
        let existingItem = creatureArray.get(sessionStorage.get("currentlyActive")[0])
        existingItem.identifier = prompt("New Identifier")
        creatureArray.set(sessionStorage.get("currentlyActive")[0], existingItem)
        loadCreatures()
    }
})

let showAC = id("showAC")
let showHealth = id("showHealth")
id("openPlayerScreen").addEventListener("click", function(event) {
    if (event.target === this) {
        window.open(`player.html?ac=${showAC.checked}&health=${showHealth.checked}`)
    }
})

loadCreatures()