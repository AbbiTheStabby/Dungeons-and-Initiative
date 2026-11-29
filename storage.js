Storage.prototype.set = function(key, value) {
    this.setItem(key, JSON.stringify(value))
}

Storage.prototype.get = function(key) {
    return JSON.parse(this.getItem(key))
}

Storage.prototype.push = function(key, value) {
    let existingData = storageArray(this, key, "push", value)
    existingData.push(value)
    this.set(key, existingData)
}

Storage.prototype.contains = function(key, value) {
    let existingData = storageArray(this, key, "contains", value)
    return existingData.contains(value)
}

Storage.prototype.pull = function(key, value) {
    let existingData = storageArray(this, key, "pull", value)
    let index = existingData.indexOf(value)
    delete existingData[index]
    this.set(key, existingData)
    return index
}

function storageArray(storageObject, key, task, value) {
    let foundObject = storageObject.get(key)
    if (foundObject instanceof Array) {
        return foundObject
    } else if (foundObject === null) {
        storageObject.set(key, [])
        return []
    } else {
        throw new Error(`Cannot ${task} ${value} to ${key} as it is an ${typeof foundObject}, not an Array`)
    }
}