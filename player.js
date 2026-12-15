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

function loadCreatures() {
    table.clear(1)
    let encounter = localStorage.get("Encounter")
    for (let i = 0; i < encounter.length; i++) {
        let creatureRow = table.createElement("div", rowClasses)
        if (encounter[i]["Tag"] === "Player") {
            creatureRow.classList.add("player")
        }
        creatureRow.createElement("span", [], encounter[i]["Init"])
        creatureRow.createElement("span", [], encounter[i]["Name"] + (encounter[i]["Identifier"] !== "" && encounter[i]["Identifier"] ? ` (${encounter[i]["Identifier"]})` : ""))
        if (showAC) {
            creatureRow.createElement("span", [], encounter[i]["AC"])
        }
        if (showHealth) {
            if (encounter[i]["Tag"] === "Player") {
                creatureRow.createElement("span", [])
            } else {
                creatureRow.createElement("span", [], encounter[i]["TempHP"] > 0 ? `${encounter[i]["CurrentHP"]} + ${encounter[i]["TempHP"]} / ${encounter[i]["MaxHP"]}` : `${encounter[i]["CurrentHP"]} / ${encounter[i]["MaxHP"]}`)
            }
        }
        creatureRow.createElement("span", [], encounter[i]["Conditions"].join(", "))
    }
}

window.addEventListener("storage", function(event) {
    if (event.storageArea === localStorage) {
        loadCreatures()
    }
})

loadCreatures()