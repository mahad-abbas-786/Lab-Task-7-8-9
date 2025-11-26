const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

// Load saved todos on page start
let todos = JSON.parse(localStorage.getItem("todos")) || [];
render();

function save() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text === "") return;

    todos.push({
        text,
        completed: false
    });

    todoInput.value = "";
    save();
    render();
}

// Render list
function render() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        // Toggle complete
        li.addEventListener("click", () => toggleComplete(index));

        if (todo.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${todo.text}</span>
            <div class="btns">
                <button class="small-btn" onclick="editTodo(${index})">Edit</button>
                <button class="small-btn" onclick="deleteTodo(${index})">Delete</button>
            </div>
        `;

        todoList.appendChild(li);
    });
}

function toggleComplete(i) {
    todos[i].completed = !todos[i].completed;
    save();
    render();
}

function editTodo(i) {
    const newText = prompt("Edit task:", todos[i].text);
    if (newText !== null && newText.trim() !== "") {
        todos[i].text = newText.trim();
        save();
        render();
    }
}

function deleteTodo(i) {
    todos.splice(i, 1);
    save();
    render();
}

addBtn.addEventListener("click", addTodo);

// Press Enter to add
todoInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTodo();
});
