import {createElement} from "/script.js"
import {popup} from "/popup.js";

export function roll(sides=20, amount=1) {
    let total = 0
    for (let i = 0; i < amount; i++) {
        total +=  Math.floor(Math.random() * sides) + 1
    }
    return total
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

export function createTestElement(bonus=0, descriptor="") {
    let element = createDiceElement(1, 20, bonus, descriptor)
    if (String(bonus)[0] === "-") {
        element.textContent = String(bonus)
    } else {
        element.textContent = "+" + bonus
    }
    return element
}