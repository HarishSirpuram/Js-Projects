let btns = document.querySelectorAll("button")
console.log(btns);
let body = document.querySelector("body")

btns.forEach((elem) => {
    elem.addEventListener("click",(e) => {
        console.log(e)
        body.style.backgroundColor = e.target.textContent
        
    })
})