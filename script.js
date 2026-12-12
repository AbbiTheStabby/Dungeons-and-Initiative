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

/**
 * Clears all children of this element, leaving the first {amountLeft}
 * @param {Number} amountLeft
 */
HTMLElement.prototype.clear = function(amountLeft = 0) {
    while (this.children.length > amountLeft) {
        this.removeChild(this.lastChild)
    }
}

/**
 * Adds {amount} linebreaks to this element
 * @param {Number} amount
 */
HTMLElement.prototype.break = function(amount = 1) {
    for (let i = 0; i < amount; i++) {
        this.createElement("br")
    }
}

/**
 * I got tired of typing out document.getElementByID()
 * @param {string} ObjectID
 * @returns {HTMLElement}
 */
export function id(ObjectID) {
    return document.getElementById(ObjectID)
}

/**
 * A superclass for custom arrays
 */
export class ArrayPlus {
    constructor(baseData=[]) {
        this.array = baseData
    }

    function
    /**
     * Returns the length of the array
     * @returns {number}
     */
    length() {
        return this.array.length
    }

    /**
     * Sorts and returns this array using the key/function given
     * @param func
     * @returns {*[]}
     */
    sort(func=(a, b) => a - b) {
        this.array.sort(func)
        return this.array
    }

    /**
     * Gets the element at the given index
     * @param {integer} index
     * @returns {*}
     */
    get(index) {
        return this.array[index]
    }

    /**
     * Pushes/Appends an item to the end of the list
     * @param {any} item
     */
    push(item) {
        this.array.push(item)
    }

    /**
     * Sets the value of the object at the specified index
     * @param {Number} index
     * @param value
     */
    set(index, value) {
        this.array[index] = value
    }

    /**
     * Deletes an item at a specified index
     * @param {integer} index
     */
    delete(index) {
        this.array.splice(index, 1)
        if (this.array.length === 1 && this.array[0] === undefined) {
            this.array = []
        }
    }

    /**
     * Returns this array as a string, joined by the given connector
     * @param {string} connector
     * @returns {string}
     */
    join(connector=" ") {
        return this.array.join(connector)
    }

    /**
     * Checks if this array includes item
     * @param {any} item
     * @returns {boolean}
     */
    includes(item) {
        return this.array.includes(item)
    }

    /**
     * Removes an item based on its name, and returns if it was present
     * @param {any} item
     * @returns {boolean}
     */
    remove(item) {
        for (let i = 0; i < this.array.length; i++) {
            if (this.array[i] === item) {
                this.delete(i)
                return true
            }
        }
        return false
    }

    /**
     * Returns the raw array of this object
     * @returns {Array}
     */
    raw() {
        return this.array
    }

    /**
     * Returns this array where every element is lowercase
     * @returns {*[]}
     */
    toLowerCase() {
        let lowered = []
        for (let i = 0; i < this.array.length; i++) {
            lowered.push(this.array[i].toLowerCase())
        }
        return lowered
    }
}

/**
 * A Custom Array that only allows unique elements
 */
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
    /**
     * Adds an item to the current array
     * @param {any} item
     */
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

/**
 * Returns the total of all numbers in the array
 * @param {number[]} array
 * @returns {number}
 */
export function sum(array) {
    let total = 0
    for (let i = 0; i < array.length; i++) {
        total += array[i]
    }
    return total
}

/**
 * Returns the total of all numbers in this array
 * @returns {number}
 */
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