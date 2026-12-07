import {createElement} from "./script.js"
import {popup} from "./popup.js";

export function roll(sides=20) {
    return Math.floor(Math.random() * sides) + 1
}

export function createDiceElement(amount=1, size=20, bonus=0, descriptor="") {
    let element = createElement("abbr", [], `${amount}d${size} + ${bonus}`)
    element.setAttribute("title", "Roll Dice")
    element.addEventListener("click", function() {
        let rolls = []
        for (let i = 0; i < amount; i++) {
            rolls.push(roll(size))
        }
        popup(`You rolled a ${rolls.sum() + bonus}${descriptor === "" ? " " : ` for ${descriptor}. `} (${rolls.join(" + ")}${bonus = 0 ? "" : ` + ${bonus}`})`)
    })
    return element
}