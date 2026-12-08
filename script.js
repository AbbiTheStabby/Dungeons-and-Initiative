/**
 * Creates and returns an element
 * @param {String} tag
 * @param {String[]} classes
 * @param {String} textContent
 * @param {String} id
 * @param {Boolean} useInnerHTML
 * @returns {HTMLElement}
 */
export function createElement(tag, classes = [], textContent = "", id="", useInnerHTML = false) {
    let element = document.createElement(tag)
    for (let i = 0; i < classes.length; i++) { element.classList.add(classes[i]) }
    if (textContent) {
        if (useInnerHTML) {
            element.innerHTML = String(textContent)
        } else {
            element.textContent = String(textContent)
        }
    }
    if (id) { element.id = id }
    return element
}

/**
 * Creates an element and appends it to the current object. Also returns the element
 * @param {String} tag
 * @param {String[]} classes
 * @param {String} textContent
 * @param {String} id
 * @param {Boolean} useInnerHTML
 * @returns {HTMLElement}
 * */
HTMLElement.prototype.createElement = function(tag, classes = [], textContent="", id="", useInnerHTML = false) {
    let element = createElement(tag, classes, textContent, id, useInnerHTML)
    this.appendChild(element)
    return element
}

HTMLElement.prototype.clear = function(amountLeft = 0) {
    while (this.children.length > amountLeft) {
        this.removeChild(this.firstChild)
    }
}

HTMLElement.prototype.break = function(amount = 1) {
    for (let i = 0; i < amount; i++) {
        this.createElement("br")
    }
}

export function id(ObjectID) {
    return document.getElementById(ObjectID)
}

export class ArrayPlus {
    constructor(baseData=[]) {
        this.array = baseData
    }

    function
    length() {
        return this.array.length
    }

    sort(func=(a, b) => a - b) {
        this.array.sort(func)
        return this.array
    }

    get(index) {
        return this.array[index]
    }

    push(item) {
        this.array.push(item)
    }

    delete(index) {
        delete this.array[index]
        if (this.array.length === 1 && this.array[0] === undefined) {
            this.array = []
        }
    }

    join(connector=" ") {
        return this.array.join(connector)
    }

    includes(item) {
        return this.array.includes(item)
    }

    remove(item) {
        for (let i = 0; i < this.array.length; i++) {
            if (this.array[i] === item) {
                this.delete(i)
                return true
            }
        }
        return false
    }

    raw() {
        return this.array
    }
}

export class UniqueArray extends ArrayPlus {
    constructor(unfilteredData=[]) {
        super([]);
        if (unfilteredData.length > 0) {
            let lowercaseArray = []
            for (let i = 0; i < unfilteredData.length; i++) {
                lowercaseArray.push(unfilteredData[i].toLowerCase())
            }
            let filteredArray = []
            let lowercaseFilteredArray = []
            for (let i = 0; i < lowercaseArray.length; i++) {
                if (!lowercaseFilteredArray.includes(lowercaseArray[i])) {
                    filteredArray.push(unfilteredData[i])
                    lowercaseFilteredArray.push(lowercaseArray[i])
                }
            }
            this.array = filteredArray
        }
    }

    function
    push(item) {
        let lowercaseArray = []
        for (let i = 0; i < this.length(); i++) {
            lowercaseArray.push(this.array[i].toLowerCase())
        }
        if (!lowercaseArray.includes(item.toLowerCase())) {
            super.push(item)
        }
    }
}

export function sum(array) {
    let total = 0
    for (let i = 0; i < array.length; i++) {
        total += array[i]
    }
    return total
}

Array.prototype.sum = function () {
    return sum(this)
}

export function getQuery(key=null) {
    if (key) {
        return new URLSearchParams(location.search).get(key)
    } else {
        return new URLSearchParams(location.search)
    }
}