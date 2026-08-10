let currentTime = Date.now()
console.log(currentTime);

let olympicTime = new Date(2028,6,14).getTime()
console.log(olympicTime);

let timeDiff = olympicTime - currentTime
console.log(timeDiff);

const day = Math.floor((timeDiff)/(1000 * 60 * 60 * 24))
console.log(day);
timeDiff%=(1000 * 60 * 60 * 24)
const hours = Math.floor((timeDiff)/(1000 * 60 * 60))
timeDiff%=(1000 * 60 * 60)
const minutes = Math.floor((timeDiff)/(1000 * 60))
timeDiff%=(1000 * 60)
const seconds = Math.floor((timeDiff)/1000)
timeDiff%=1000

document.querySelector("#result").textContent = `${day}:Days  ${hours}:Hours  ${minutes}:Minutes  ${seconds}:Seconds`

