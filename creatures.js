import {ArrayPlus, createElement, UniqueArray} from "/script.js"
import {roll, createTestElement} from "/Dungeons-and-Initiative/dndScript.js";
import monsters from "/monsters.json" with {type:"json"}

export class CreatureArray extends ArrayPlus {
    constructor(jsonData) {
        super();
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
                } else if (currentCreature["Tag"] === "Player") {
                    currentCreatureObject = new Player(currentCreature["Init"], currentCreature["AC"], currentCreature["Name"])
                }
                currentCreatureObject.currentHp = currentCreature["CurrentHP"]
                currentCreatureObject.tempHp = currentCreature["TempHP"]
                currentCreatureObject.conditions = new UniqueArray(currentCreature["Conditions"])

                this.array.push(currentCreatureObject)
            }
        }
    }

    function
    sort() {
        super.sort((a, b) => a.init - b.init)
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
        this.conditions = new UniqueArray
    }

    function
    renderCreature() {
        let container = createElement("div")
        container.createElement("span", [], this.init)
        container.createElement("span", [], this.ac)
        container.createElement("span", [], this.tempHp > 0 ? `${this.currentHp} + ${this.tempHp} / ${this.maxHp}` : `${this.currentHp} / ${this.maxHp}`)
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
            "Conditions": this.conditions.raw()
        }
    }

    harm(damage) {
        damage = parseInt(damage)
        if (Number.isInteger(damage)) {
            if (this.tempHp > damage) {
                this.tempHp -= damage
            } else {
                damage -= this.tempHp
                this.tempHp = 0
                this.currentHp -= damage
                this.healthCheck()
            }
        }
    }

    heal(health) {
        health = parseInt(health)
        if (Number.isInteger(health)) {
            this.currentHp += parseInt(health)
            this.healthCheck()
        }
    }

    temp(amount) {
        amount = parseInt(amount)
        if (Number.isInteger(amount)) {
            this.tempHp = amount
        }
    }

    healthCheck() {
        if (this.currentHp <= 0) {
            this.currentHp = 0
            this.conditions.remove("Bloodied")
            this.conditions.push("Dead")
        } else if (this.currentHp < this.maxHp / 2) {
            this.conditions.remove("Dead")
            this.conditions.push("Bloodied")
        } else if (this.currentHp > this.maxHp) {
            this.currentHp = this.maxHp
            this.conditions.remove("Bloodied")
            this.conditions.remove("Dead")
        } else {
            this.conditions.remove("Bloodied")
            this.conditions.remove("Dead")
        }
    }

    addCond(condition) {
        if (!this.conditions.toLowerCase().includes(condition.toLowerCase())) {
            this.conditions.push(condition)
        }
    }

    removeCond(condition) {
        if (!this.conditions.remove(condition)) {
            if (!this.conditions.remove(condition.toLowerCase())) {
                this.conditions.remove(condition.toUpperCase())
            }
        }
    }
}

export class Player extends Creature {
    constructor(init, ac, name) {
        super(init, 0, ac, name);
    }
    function
    renderCreature() {
        let container = createElement("div")
        container.createElement("span", [], this.init)
        container.createElement("span", [], this.ac)
        container.createElement("span", [], "")
        let identifier = this.identifier
        if (identifier && identifier[0] !== " ") {
            identifier = ` (${identifier})`
        } else {
            identifier = ""
        }
        container.createElement("span", [], this.name + identifier)
        container.createElement("span", [], this.conditions.join(", "))
        return container
    }

    // These just exist for efficiency
    heal() {return true}
    harm() {return true}
    temp() {return true}
}

export class Monster extends Creature {
    constructor(initBonus, health, ac, name, identifier="") {
        let hp
        if (Array.isArray(health)) {
            hp = roll(health[0], health[1]) + health[2]
        } else {
            hp = parseInt(health)
        }
        super(roll() + initBonus, hp, ac, name);
        this.identifier = identifier
    }

    function
    renderCreature() {
        let container = createElement("div")
        container.createElement("span", [], this.init)
        container.createElement("span", [], this.ac)
        container.createElement("span", [], this.tempHp > 0 ? `${this.currentHp} + ${this.tempHp} / ${this.maxHp}` : `${this.currentHp} / ${this.maxHp}`)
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

    function
    statblock(parent) {
        parent.createElement("h1", [], this.name)
        let sizetext
        if (this.data.Size.length === 1) {
            sizetext = this.data.Size[0]
        } else if (this.data.Size.length === 2) {
            sizetext = this.data.Size.join(" or ")
        } else {
            sizetext = this.data.Size[0] + " to " + this.data.Size.slice(-1)
        }
        parent.createElement("h4", [], `${sizetext} ${this.data.Type}, ${this.data.Alignment}`)

        let speedText
        Object.entries(this.data.Speed).forEach(([movement, speed]) => {
            if (movement === "Walk") {
                speedText = `${speed} ft.`
            } else {
                speedText += `, ${movement} ${speed} ft.`
            }
        })

        Object.entries({
            "AC": this.data.Armour,
            "HP": `${this.data.HP[0]}d${this.data.HP[1]} + ${this.data.HP[2]}`,
            "Speed": speedText,
            "Initiative": this.data.Initiative > 0 ? `+${this.data.Initiative} (${10 + this.data.Initiative})` : `${this.data.Initiative} (${10 + this.data.Initiative})`,
        }).forEach(([key, value]) => {
            parent.createElement("strong", [], `${key} `)
            parent.createElement("span", [], value)
            parent.break()
        })

        let statTable = parent.createElement("table")
        let titleRow = statTable.createElement("tr")
        titleRow.createElement("th", [], "Name")
        titleRow.createElement("th", [], "Stat")
        titleRow.createElement("th", [], "Mod")
        titleRow.createElement("th", [], "Save")
        Object.entries(this.data.Stats).forEach(([stat, amounts]) => {
            let statRow = statTable.createElement("tr")
            statRow.createElement("td", [], stat)
            for (let i = 0; i < amounts.length; i++) {
                if (i > 0) {
                    statRow.createElement("td").appendChild(createTestElement(parseInt(amounts[i]), stat))
                } else {
                    statRow.createElement("td", [], amounts[i])
                }
            }
        })

        if (this.data.Damage) {
            Object.entries(this.data.Damage).forEach(([result, damageTypes]) => {
                parent.createElement("strong", [], result + " ")
                parent.createElement("span", [], damageTypes[0])
                for (let i = 1; i < damageTypes.length; i++) {
                    parent.createElement("span", [], ", " + damageTypes[i])
                }
                parent.break()
            })
        }

        parent.createElement("strong", [], "Senses ")
        Object.entries(this.data.Senses).forEach(([senseName, senseRange]) => {
            if (senseName === "Passive perception") {
                parent.createElement("span", [], `${senseName} ${senseRange}`)
            } else {
                parent.createElement("span", [], `${senseName} ${senseRange} ft, `)
            }
        })
        parent.break()

        parent.createElement("strong", [], "Languages ")
        Object.entries(this.data.Languages).forEach(([langName, langRange]) => {
            if (langRange === 0) {
                parent.createElement("span", [], langName + ", ")
            } else {
                parent.createElement("span", [], `${langName} ${langRange} ft, `)
            }
        })
        parent.lastChild.textContent = parent.lastChild.textContent.slice(0, -2)
        parent.break()

        parent.createElement("strong", [], "CR ")
        parent.createElement("span", [], `${this.data.CR >= 1 ? this.data.CR : "1/" + 1 / this.data.CR} (XP ${this.data.XP}; PB +${this.data.PB})`)
        parent.break()

        Object.entries(this.data.Features).forEach(([category, features]) => {
            parent.createElement("h2", [], category)
            Object.entries(features).forEach(([featureName, featuresText]) => {
                parent.createElement("strong", [], featureName + " ")
                parent.createElement("span", [], featuresText)
                parent.break()
            })
        })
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
