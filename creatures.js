import {createElement, dice} from "/script.js"
import monsters from "/monsters.json" with {type:"json"}

export class CreatureArray {
    constructor(jsonData) {
        this.array = []
        if (jsonData) {
            for (let i = 0; i < jsonData.length; i++) {
                let currentCreature = jsonData[i]
                let currentCreatureObject
                if (currentCreature["Tag"] === "Monster") {
                    currentCreatureObject = new Monster(0, currentCreature["MaxHP"], currentCreature["AC"], currentCreature["Name"], currentCreature["Identifier"])
                    currentCreatureObject.init = currentCreature["Init"]
                } else if (currentCreature["Tag"] === "ImportedMonster") {
                    currentCreatureObject = new ImportedMonster(currentCreature["Name"])
                    currentCreatureObject.init = currentCreature["Init"]
                    currentCreatureObject.maxHp = currentCreature["MaxHP"]
                    currentCreatureObject.identifier = currentCreature["Identifier"]
                }
                currentCreatureObject.currentHp = currentCreature["CurrentHP"]
                currentCreatureObject.tempHp = currentCreature["TempHP"]
                currentCreatureObject.conditions = currentCreature["Conditions"]

                this.array.push(currentCreatureObject)
            }
        }
    }

    function
    sort() {
        this.array.sort((a, b) => a.init - b.init)
        return this.array
    }

    length() {
        return this.array.length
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
        if (this.array.length === 1 && this.array[0] === undefined) {
            this.array = []
        }
    }

    json() {
        let outputData = []
        for (let i = 0; i< this.array.length; i++) {
            let currentCreature = this.array[i].json()
            currentCreature.Tag = this.array[i].constructor.name
            outputData.push(currentCreature)
        }
        return outputData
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

    json() {
        return {
            "Init": this.init,
            "AC": this.ac,
            "MaxHP": this.maxHp,
            "CurrentHP": this.currentHp,
            "TempHP": this.tempHp,
            "Name": this.name,
            "Conditions": this.conditions
        }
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

    json() {
        let superJSON = super.json()
        superJSON.Identifier = this.identifier
        return superJSON
    }
}

export class ImportedMonster extends Monster {
    constructor(monsterName, monsterData={}) {
        if (Object.keys(monsterData).length === 0) {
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
