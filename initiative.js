import {Creature} from "/creatures.js"
import {createElement, id} from "/script.js"

let initBox = id("initBox")
let creatureArray = []

for (let i = 0; i < 20; i++) {
    creatureArray.push(new Creature(1, 1, 1, "Joe"))
}

function loadCreatures() {
    creatureArray.sort((a, b) => a.init - b.init)
    for (let i = 0; i < creatureArray.length; i++) {
        let creatureObject = initBox.renderCreature(creatureArray[i])
    }
}

loadCreatures()