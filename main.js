let input = document.getElementById("input");
let btn = document.getElementById("btn")
let taskList = document.getElementById("task-list")
function addTask(){
  if(input.value === ""){
    return;
  }
  let textinput = input.value
  let li = document.createElement("li")
  let span = document.createElement("span")
  li.innerHTML = textinput
  span.innerHTML = "&times;"
  input.value = ""
  li.appendChild(span)
  taskList.appendChild(li)
  setTasks()
  }
taskList.addEventListener("click",function(e){
  if(e.target.tagName === "LI" ){
    e.target.classList.toggle("Checked") 
    setTasks()
  }else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
      setTasks()
  }
  })
btn.addEventListener("click",addTask)
input.addEventListener("keydown",function(e){
if(e.key === "Enter"){
 addTask()
}
})
// save to locale Storage
function setTasks(){
  localStorage.setItem("set",taskList.innerHTML)
}
// load the save data from local storage
function getTasks(){
  taskList.innerHTML = localStorage.getItem("set")
}
getTasks()
