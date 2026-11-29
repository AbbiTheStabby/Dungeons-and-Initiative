Storage.prototype.set = function(key, value) {
    this.setItem(key, JSON.stringify(value))
}

Storage.prototype.get = function(key) {
    return JSON.parse(this.getItem(key))
}

Storage.prototype.push = function(key, value) {
    let existingData = this.get(key)
    if (existingData instanceof Array) {
        existingData.push(value)
        this.set(key, existingData)
    } else {
        throw new Error(`Cannot push ${value} to ${key} as it is an ${typeof existingData}, not an Array`)
    }
}

Storage.prototype.contains = function(key, value) {
    let existingData = this.get(key)
    if (existingData instanceof Array) {
        return existingData.contains(value)
    } else {
        throw new Error(`Cannot push ${value} to ${key} as it is an ${typeof existingData}, not an Array`)
    }
}