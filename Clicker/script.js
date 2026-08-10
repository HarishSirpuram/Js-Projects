let body = document.querySelector("body")

body.addEventListener("click",(e) => {
    // console.log(e.clientX,e.clientY);

    const circleElement = document.createElement("div")
    circleElement.classList.add("circle")
    circleElement.textContent = "HI"
    circleElement.style.top = `${e.clientY -25}px`
    circleElement.style.left = `${e.clientX -25}px`

    const color = ["red","blue","green","orange","purple"]
    circleElement.style.backgroundColor = color[Math.floor(Math.random() * 5)]


    body.append(circleElement)
    setTimeout(() => {
        circleElement.remove()
    }, 5000);
    
})