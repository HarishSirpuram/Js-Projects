let inp = document.querySelector("input")
let form = document.querySelector("form")
let allTasks = document.querySelector("#allTasks")
let searchinp = document.querySelector("#searchinp")
let tasks = JSON.parse(localStorage.getItem("tasks")) || []
// console.log(tasks);
let filteredTasks = []
let searchbtn = document.querySelector("#searchbtn")
let searchText = ""

renderTasks()

form.addEventListener("submit",(e) => {
    e.preventDefault()

    const text = inp.value.trim()
    console.log(text);
    
    if(text === ""){
        return
    }


    let newTask = {
        id:Date.now(),
        taskName:text,
        completed:false
    }    

    console.log(newTask);

    tasks.push(newTask)

    localStorage.setItem("tasks",JSON.stringify(tasks))
  
    form.reset()

    renderTasks()

})

searchinp.addEventListener("input",(e) => {
  searchText = e.target.value
  console.log(searchText);
})

searchbtn.addEventListener("click",() => {
    searchTask(searchText)
    renderTasks(filteredTasks)
    
})

function renderTasks(tasklist = tasks){
        allTasks.innerHTML = ""
    
        tasklist.forEach((task,index) => {
            
            const parent = document.createElement("div")
            parent.classList.add("task-box")
            // console.log(parent);
    
            const span = document.createElement("span")
            span.textContent = `${task.taskName}`
            // console.log(span);

            if(task.completed){
                span.classList.add("completed")
            }
    
            const btndiv = document.createElement("div")

            const deletebutton = document.createElement("button")
            deletebutton.textContent = "Delete"
            deletebutton.setAttribute("class","delBtn")

            const donebutton = document.createElement("button")
            donebutton.textContent = task.completed ? "Undo" : "Done"
            donebutton.setAttribute("class","doneBtn")

            btndiv.append(deletebutton,donebutton)  
            
            parent.append(span,btndiv)

            allTasks.append(parent)

            deletebutton.addEventListener("click",(e) => {
                deleteSelectedTask(task.id)
                renderTasks()
            })

            donebutton.addEventListener("click",() => {
                markCompleted(task.id)
                
            })

    })

    //   console.log(tasks);
}


function deleteSelectedTask(taskid){

    tasks = tasks.filter((t) => t.id !== taskid )
    // console.log(tasks);
    
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

function markCompleted(id){
    // console.log(tasks);
    
    tasks = tasks.map((t) => {
        if(t.id === id){
            return {...t,completed:!t.completed}
        }
        return t
    })

    localStorage.setItem("tasks",JSON.stringify(tasks))
    renderTasks()
}

function searchTask(text){
        filteredTasks = tasks.filter((t) => {
          return t.taskName.toLowerCase().includes(text.toLowerCase())
        })
        console.log(filteredTasks);

}