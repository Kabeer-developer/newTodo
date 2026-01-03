const input = document.getElementById("input");
const add = document.getElementById("button");
const todoList = document.getElementById("todolist");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos",JSON.stringify(todos));
}

function renderTodos() {
    list.innerHTML = "";

    todos.forEach((todo,index)=> {
        const li = document.createElement("li");
        if(todo.completed)
            li.classList.add("completed");

         const span = document.createElement("span");
         span.textContent = todo.text;
         span.onclick=() => toggleComplete(index);

         const actions = document.createElement("div");
         actions.className = "actions";

         const editBtn = document.createElement("button");
         editBtn.textContent = "Edit";
         editBtn.onclick = () => editTodo(index);

         const deleteBtn = document.createElement("button");
         deleteBtn.textContent = "Delete";
         deleteBtn.onclick = () => deleteTodo(index);

         actions.append(editBtn,deleteBtn);
         li.append(span,actions);
         list.appendChild(li);


    })
}

function addTodo() {
    const text = input.value.trim();
    if(!text) return;

    todos.push({text,completed:false});
    input.value="";
    saveTodos();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index,1);
    saveTodos();
    renderTodos();
}

function editTodo(index) {
    const newText = prompt("edit task:",todos[index].text);
    if(newText !== null && newText.trim() !== "") {
        todos[index].text = newText.trim();
        saveTodos();
        renderTodos();
    }
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

add.addEventListener("click",addTodo);

input.addEventListener("keypress", (e)=> {
    if(e.key === "Enter")addTodo();
})

renderTodos();