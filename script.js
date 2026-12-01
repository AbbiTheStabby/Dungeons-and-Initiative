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

export function id(ObjectID) {
    return document.getElementById(ObjectID)
}