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
}