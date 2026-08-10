let expenseInp = document.querySelector("#expense");
let amountInp = document.querySelector("#amount");
let categoryInp = document.querySelector("#category");
let dateInp = document.querySelector("#date");
let btn = document.querySelector("#exp-btn");
let form = document.querySelector("form");
let expensesCard = document.querySelector("#exp-cards");
let totalExp = document.querySelector("#total-exp");
let filterByCategory = document.querySelector("#filter");
let filterByDate = document.querySelector("#filter-date");
let clearBtn = document.querySelector("#clear-btn");
let expensebody = document.querySelector("#expensebody");
let section = document.querySelector("section");
let bgbtn = document.querySelector(".bg-btn");
let formModal = document.querySelector(".open-form");
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
console.log(expenses);

let filteredExpenses = [];

renderExpenses();
calculateExpenses()

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let expText = expenseInp.value;
  console.log(expText);

  let amountText = Number(amountInp.value);
  console.log(amountText);

  let categoryVal = categoryInp.value;
  console.log(categoryVal);

  let dateVal = dateInp.value;
  console.log(dateVal);

  let newExp = {
    id: Date.now(),
    title: expText,
    amount: amountText,
    category: categoryVal,
    date: dateVal,
  };

  expenses.push(newExp);
  console.log(expenses);

  localStorage.setItem("expenses", JSON.stringify(expenses));

  form.reset();
  section.style.display = "none";
  renderExpenses();
  // calculateExpenses()
});

function renderExpenses(expenseList = expenses) {
  // console.log(expenses);

  expensebody.innerHTML = "";

  expenseList.forEach((exp) => {
    console.log(exp);
    
    expensebody.innerHTML += `
            <tr>
            <td>${exp.title}</td>
            <td>${exp.category}</td>
            <td>${exp.amount}</td>
            <td>${exp.date}</td>
            <td>
            <button class="del-btn">Delete</button>
            </td>
            </tr>
        `;

        let deleteBtn = document.querySelectorAll(".del-btn")
        console.log(deleteBtn);
    
        deleteBtn.forEach((btn) => {
            console.log(btn);
            btn.addEventListener("click",(e) => {
                console.log(e);
                deleteExp(exp.id)
            })
        })
  });
}

formModal.addEventListener("click", (e) => {
  console.log(e);

  section.style.display = "flex";
});

bgbtn.addEventListener("click", () => {
  section.style.display = "none";
});

function deleteExp(id){
    expenses = expenses.filter((exp) => {
        return exp.id !== id
    })
    console.log(expenses);

    localStorage.setItem("expenses",JSON.stringify(expenses))
    renderExpenses()
    calculateExpenses()  
}

function calculateExpenses(){
    let totalExpense = expenses.reduce((prevTotal,currentExpense) => {
        return prevTotal + currentExpense.amount
    },0)
    console.log(totalExpense);

    totalExp.textContent = `Total Expenses: ₹${totalExpense}`
}

filterByCategory.addEventListener("change",(e) => {
    applyFilters()

})

filterByDate.addEventListener("change",(e) => {
    applyFilters()
})

function applyFilters(){
    filteredExpenses = expenses
    // console.log(filterByCategory.value);
    // console.log(filterByDate.value);
       if(filterByCategory.value != "All"){
           filteredExpenses = filteredExpenses.filter((exp) => {
        return exp.category === filterByCategory.value
       })
    }
        if(filterByDate.value != ""){
            filteredExpenses= filteredExpenses.filter((exp) => {
            return exp.date === filterByDate.value
        })
    }
    console.log(filteredExpenses);

    renderExpenses(filteredExpenses)
}
applyFilters()

clearBtn.addEventListener("click",() => {
    filterByCategory.value = "All"
    filterByDate.value = ""
    renderExpenses()
})











// function filterDate(dateVal){
//     filteredExpenses = expenses.filter((exp) => {
//         // console.log(exp);
//         if(dateVal === ""){
//             return exp
//         }else{
//             return exp.date === dateVal
//         }
//     })
//     // console.log(filteredExpenses);

//     renderExpenses(filteredExpenses)
// }

// function filterExpenses(category){
//     filteredExpenses = expenses.filter((exp) => {
//         // console.log(exp)
//         if(category === "All"){
//             return exp;
//         }else{
//             return exp.category === category
//         }
//     })
//     // console.log(filteredExpenses);

//     renderExpenses(filteredExpenses)

// }


    // console.log(exp);

    // const cardDiv = document.createElement("div")
    // cardDiv.classList.add("card")

    // const title = document.createElement("span")
    // title.textContent = `${exp.title}`

    // const category = document.createElement("span")
    // category.textContent = `${exp.category}`

    // const amount = document.createElement("span")
    // amount.textContent = `₹${exp.amount}`

    // const date = document.createElement("span")
    // date.textContent = `${exp.date}`

    // const deleteBtn = document.createElement("button")
    // deleteBtn.textContent = "Delete"
    // deleteBtn.classList.add("del-btn")

    // cardDiv.append(title,category,amount,date,deleteBtn)
    // expensesCard.append(cardDiv)

    // totalExp.textContent = `${totalExpense}`