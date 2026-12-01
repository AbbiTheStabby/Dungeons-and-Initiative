import {CreatureArray, ImportedMonster} from "/creatures.js"
import {createElement, id} from "/script.js"
import {} from "/storage.js"
import monsters from "/monsters.json" with {type:"json"}

let initBox = id("initBox")
let creatureArray = new CreatureArray(localStorage.get("Encounter"))

function popup() {
    let overlay = window.document.body.createElement("div", ["popup"])
    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            this.parentElement.removeChild(this)
        }
    })
    return overlay.createElement("div")
}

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
        creatureObject.addEventListener("click", function(event) {
            let thisIndex = Array.from(initBox.children).indexOf(this)
            if (event.ctrlKey) {
                flip(thisIndex)
            } else if (event.shiftKey) {
                let start
                let end
                let lastClicked = sessionStorage.get("lastClickedIndex", i)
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
        })
    }
}

window.addEventListener("keydown", function(event) {
    if (event.key === "Backspace" || event.key === "Delete") {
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
})

id("import").addEventListener("click", function(event) {
    let overlay = popup()
    let scrollbox = overlay.createElement("div", ["popup-scrollbox"])
    Object.entries(monsters).forEach(([name, data]) => {
        scrollbox.createElement("div", [], name).addEventListener("click", function(event) {
            creatureArray.push(new ImportedMonster(name, data))
            if (!event.shiftKey) {
                window.document.body.removeChild(this.parentElement.parentElement.parentElement)
                loadCreatures()
            }
        })
    })
})


loadCreatures()