function addjob(){
    const AddBtn = document.getElementById("addBtn")
    const TaskInput = document.getElementById("taskInput")
    const TaskList = document.getElementById("taskList")
    function addTask(){
    let TaskName = TaskInput.value.trim();
    if(TaskName === ""){
        alert(` Khong duoc de trong`)
        return;
    }
    let items =document.createElement("div");
    items.classList.add("task-item")
    items.innerHTML = `<div class="task-item" data-id="2">
          <input type="checkbox" class="task-checkbox" /><span class="task-text"
            >${TaskName}</span
          >
          <div class="task-actions">
            <button class="btn-edit">✏️ Sửa</button
            ><button class="btn-delete">🗑️ Xóa</button>
          </div>
        </div>`
    let li = document.createElement("li")
    li.textContent = TaskName;
    TaskList.appendChild(items)
    TaskInput.value="";
    TaskInput.focus();
}
    AddBtn.addEventListener("click",addTask)
    TaskInput.addEventListener("keydown",function(event){
        if(event.key==="Enter"){
            addTask();
        }
    })
    TaskList.addEventListener("click", function(event){

    if(event.target.classList.contains("btn-delete")){
        const taskItem = event.target.closest(".task-item")
        taskItem.remove()
    }

})
TaskList.addEventListener("change", function(event){

    if(event.target.classList.contains("task-checkbox")){

        const taskItem = event.target.closest(".task-item")
        const text = taskItem.querySelector(".task-text")

        if(event.target.checked){
            text.style.textDecoration = "line-through"
            text.style.opacity = "0.6"
        }else{
            text.style.textDecoration = "none"
            text.style.opacity = "1"
        }

    }

})
// BẤM SỬA
TaskList.addEventListener("click", function(e){

    if(e.target.classList.contains("btn-save")){

        const taskItem = e.target.closest(".task-item")
        const input = taskItem.querySelector(".edit-input")
        const actions = taskItem.querySelector(".task-actions")

        const newValue = input.value.trim()

        if(newValue === ""){
            alert("Không được để trống")
            return
        }

        const span = document.createElement("span")
        span.className = "task-text"
        span.textContent = newValue

        input.replaceWith(span)

        actions.innerHTML = `
        <button class="btn-edit">✏️ Sửa</button>
        <button class="btn-delete">🗑️ Xóa</button>
        `
    }

})
TaskList.addEventListener("click", function(e){

    if(e.target.classList.contains("btn-cancel")){

        const taskItem = e.target.closest(".task-item")
        const input = taskItem.querySelector(".edit-input")
        const actions = taskItem.querySelector(".task-actions")

        const span = document.createElement("span")
        span.className = "task-text"
        span.textContent = input.value

        input.replaceWith(span)

        actions.innerHTML = `
        <button class="btn-edit">✏️ Sửa</button>
        <button class="btn-delete">🗑️ Xóa</button>
        `
    }

})
}
addjob();