import {createElement, dice} from "/script.js"
import monsters from "/monsters.json" with {type:"json"}

export class CreatureArray {
    constructor() {
        this.array = []
    }

    get length() {
        return this.array.length
    }

    function
    sort() {
        this.array.sort((a, b) => a.init - b.init)
        return this.array
    }

    get(index) {
        return this.array[index]
    }

    /**
     *
     * @param {Creature} item
     */
    push(item) {
        this.array.push(item)
    }

    delete(index) {
        delete this.array[index]
    }
}

class Creature {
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

export class Monster extends Creature {
    constructor(initBonus, health, ac, name, identifier="") {
        let hp
        if (Array.isArray(health)) {
            hp = dice(health[0], health[1]) + health[2]
        } else {
            hp = parseInt(health)
        }
        super(dice() + initBonus, hp, ac, name);
        this.identifier = identifier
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
        let identifier = this.identifier
        if (identifier && identifier[0] !== " ") {
            identifier = ` (${identifier})`
        }
        container.createElement("span", [], this.name + identifier)
        container.createElement("span", [], this.conditions.join(", "))
        return container
    }
}

export class ImportedMonster extends Monster {
    constructor(monsterName, monsterData={}) {
        if (!monsterData) {
            monsterData = monsters[monsterName];
        }
        super(monsterData["Initiative"], monsterData["HP"], monsterData["Armour"], monsterData["Name"]);
        this.data = monsterData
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
