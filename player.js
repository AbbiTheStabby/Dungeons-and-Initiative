import {getQuery} from "./script.js";
import "./storage.js"

let showAC = getQuery("ac") === "true"
let showHealth = getQuery("health") === "true"

let table = document.body.createElement("div", [], "", "playerMonsterTable")
let rowClasses = []

let headerRow = table.createElement("div", rowClasses)
headerRow.createElement("span", [], "Init")
headerRow.createElement("span", [], "Name")
let columns = 0
if (showAC) {
    columns += 1
    headerRow.createElement("span", [], "AC")
}
if (showHealth) {
    columns += 1
    headerRow.createElement("span", [], "Health")
}
if (columns !== 0) {
    table.style.setProperty("--context-columns", columns)
} else {
    headerRow.style.gridTemplateColumns = "1fr 3fr 5fr"
    rowClasses = ["columnFallback"]
}
headerRow.createElement("span", [], "Conditions")