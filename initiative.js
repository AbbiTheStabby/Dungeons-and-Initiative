import {Creature} from "/creatures.js"
import {createElement, id} from "/script.js"

let initBox = id("initBox")
for (let i = 0; i < 20; i++) {
    initBox.renderCreature(new Creature(1, 1, 1, "Joe"))
}
