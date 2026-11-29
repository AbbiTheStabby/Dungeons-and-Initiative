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

HTMLObjectElement.prototype.createElement = function(tag, classes = [], textContent="") {
    let element = createElement(tag, classes, textContent)
    this.appendChild(element)
    return element
}

export function id(ObjectID) {
    return document.getElementById(ObjectID)
}