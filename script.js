/**
 * Creates and returns an element
 * @param {String} tag
 * @param {String[]} classes
 * @param {String} textContent
 * @returns {HTMLElement}
 */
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

/**
 * Creates an element and appends it to the current object. Also returns the element
 * @param {String} tag
 * @param {String[]} classes
 * @param {String} textContent
 * @returns {HTMLElement}
 * */
HTMLElement.prototype.createElement = function(tag, classes = [], textContent="") {
    let element = createElement(tag, classes, textContent)
    this.appendChild(element)
    return element
}

HTMLElement.prototype.clear = function(amountLeft = 0) {
    while (this.children.length > amountLeft) {
        this.removeChild(this.firstChild)
    }
}

export function id(ObjectID) {
    return document.getElementById(ObjectID)
}

export function dice(size=20, amount=1) {
    let total = 0
    for (let i = 0; i < amount; i++) {
        total += Math.floor(Math.random() * size) + 1
    }
    return total
}