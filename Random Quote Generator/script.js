const quotes = [
  "Success is the sum of small efforts repeated day in and day out.",
  "The best way to predict the future is to create it.",
  "Dream big, start small, and stay consistent.",
  "Your only limit is the one you refuse to challenge.",
  "Discipline will take you where motivation cannot.",
  "Every expert was once a beginner.",
  "Progress is better than perfection.",
  "Mistakes are proof that you are trying.",
  "Hard work beats talent when talent doesn't work hard.",
  "Stay patient. Great things take time.",
  "The journey of a thousand miles begins with a single step.",
  "Believe in yourself even when no one else does.",
  "Small daily improvements lead to remarkable results.",
  "Don't stop until you're proud.",
  "Success starts with self-belief.",
  "Challenges are opportunities in disguise.",
  "Focus on the process, not just the outcome.",
  "Consistency creates confidence.",
  "The only failure is giving up.",
  "Keep moving forward, no matter how slow.",
  "Action is the foundation of all success.",
  "Your future depends on what you do today.",
  "The harder you work, the luckier you become.",
  "Every day is a chance to become better.",
  "Confidence comes from preparation.",
  "Turn your ideas into actions.",
  "Growth begins at the end of your comfort zone.",
  "Success belongs to those who never quit.",
  "You are capable of more than you think.",
  "Stay curious, keep learning, and never stop improving."
];

let btn = document.querySelector("button")
let h1 = document.querySelector("h1")


btn.addEventListener("click",() => {
    let index = Math.floor(Math.random() * 20)
    console.log(index);
    h1.innerText = quotes[index]
})