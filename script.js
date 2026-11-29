export function createElement(tag, classes = [], textContent = "") {
    let element = document.createElement(tag)
    for (let i = 0; i < classes.length; i++) {
        element.classList.add(classes[i])
    }
    if (textContent) {
        element.textContent = String(textContent)
    }
    return element
}

HTMLElement.prototype.createElement = function(tag, classes = [], textContent="") {
    let element = createElement(tag, classes, textContent)
    this.appendChild(element)
    return element
}

export function id(ObjectID) {
    return document.getElementById(ObjectID)
}

Storage.prototype.set = function(key, value) {
    this.setItem(key, JSON.stringify(value))
}

Storage.prototype.get = function(key) {
    return JSON.parse(this.getItem(key))
}