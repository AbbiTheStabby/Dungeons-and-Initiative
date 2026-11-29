import {createElement} from "/script.js"

export class Creature {
    constructor(init, hp, ac, name) {
        this.init = init
        this.ac = ac
        this.maxHp = hp
        this.currentHp = hp
        this.tempHp = 0
        this.name = name
        this.conditions = []
    }

    function
    renderCreature() {
        let container = createElement("div")
        container.createElement("span", [], this.init)
        container.createElement("span", [], this.ac)
        if (this.tempHp > 0) {
            container.createElement("span", [], `${this.currentHp} + ${this.tempHp} / ${this.maxHp}`)
        }
        container.createElement("span", [], `${this.currentHp} / ${this.maxHp}`)
        container.createElement("span", [], this.name)
        container.createElement("span", [], this.conditions.join(", "))
        return container
    }
}

/**
 * Renders the given creature and appends it to this element
 * @param creature Creature
 */
HTMLElement.prototype.renderCreature = function(creature) {
    let creatureHTMLObject = creature.renderCreature()
    this.appendChild(creatureHTMLObject)
    return creatureHTMLObject
}
