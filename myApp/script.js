const textInput=document.getElementById("text")
const button=document.getElementById("button")
const tasks=document.getElementById("tasks")


button.addEventListener("click",createTask)

function createTask(){
    const task=textInput.value
    if(task=="") {
        alert("please type a task")
        return
    }
    const newTask=document.createElement("li")
    newTask.textContent=task
    tasks.appendChild(newTask)
    textInput.value=""
    console.log(task,"hello listening your button")
}