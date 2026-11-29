import {Creature} from "/creatures.js"
import {createElement, id} from "/script.js"
import {} from "/storage.js"

let initBox = id("initBox")
let creatureArray = []

for (let i = 0; i < 20; i++) {
    creatureArray.push(new Creature(1, 1, 1, "Joe"))
}

function loadCreatures() {
    creatureArray.sort((a, b) => a.init - b.init)
    for (let i = 0; i < creatureArray.length; i++) {
        function flip(index) {
            if (sessionStorage.includes("currentlyActive", index)) {
                sessionStorage.pull("currentlyActive", index)
                initBox.children[index].classList.remove("active")
            } else {
                sessionStorage.push("currentlyActive", index)
                initBox.children[index].classList.add("active")
            }
        }

        let creatureObject = initBox.renderCreature(creatureArray[i])
        creatureObject.addEventListener("click", function(event) {
            if (event.ctrlKey) {
                flip(i)
            } else if (event.shiftKey) {
                let start
                let end
                let lastClicked = sessionStorage.get("lastClickedIndex", i)
                if (lastClicked > i) {
                    start = i
                    end = lastClicked - 1
                } else {
                    start = lastClicked + 1
                    end = i
                }
                for (let j = start; j <= end; j++) {
                    flip(j)
                }
            } else {
                for (let j = 0; j < initBox.children.length; j++) {
                    initBox.children[j].classList.remove("active")
                }
                if (sessionStorage.includes("currentlyActive", i)) {
                    sessionStorage.set("currentlyActive", [])
                    this.classList.remove("active")
                } else {
                    sessionStorage.set("currentlyActive", [i])
                    this.classList.add("active")
                }
            }
            sessionStorage.set("lastClickedIndex", i)
        })
    }
}

loadCreatures()