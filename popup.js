let popupBar = document.createElement("div");
popupBar.classList.add("popup-bar");
document.body.appendChild(popupBar);

/**
 * Creates a popup in the bottom right corner, with the content of {data}
 * @param {string} data
 */
export function popup(data) {
    let popup = document.createElement("div")
    popup.classList.add("popup")
    popup.textContent = data
    popupBar.appendChild(popup)

    let progressBar = document.createElement("div")
    progressBar.classList.add("progress-bar")
    popup.appendChild(progressBar)

    let progressAmount = document.createElement("div")
    progressAmount.classList.add("progress")
    progressBar.appendChild(progressAmount)

    setTimeout(function() {
        popup.style.marginRight = "8px"
        setTimeout(function() {
            fill()
        }, 1000)
    }, 1)

    popup.addEventListener("click", function() {
        remove()
    })

    function remove() {
        popup.style.marginRight = "-208px"
        setTimeout(function() {
            popup.remove()
        }, 1000)
    }

    function fill() {
        let startingWidth = parseFloat(progressAmount.style.width)
        if (!startingWidth) {
            startingWidth = 0
        }
        const multiplier = (200 - startingWidth) / 200
        progressAmount.style.width = "200px"
        progressAmount.style.transitionDuration = (5 * multiplier) + "s"
        setTimeout(function(){
            let amount = parseFloat(window.getComputedStyle(progressAmount).getPropertyValue('width'))
            if (amount === 200) {
                remove()
            }
        }, 5050 * multiplier);
    }

    popup.addEventListener("mouseover", function() {
        progressAmount.style.width = window.getComputedStyle(progressAmount).getPropertyValue('width')
    })

    popup.addEventListener("mouseout", function() {
        fill()
    })

    popup.addEventListener("click", function() {
        remove()
    })
}