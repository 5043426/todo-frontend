const API = "https://todo-backend-00mz.onrender.com/todos";

// LOAD TODOS
async function loadTodos() {
    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("list");
    const empty = document.getElementById("empty");

    list.innerHTML = "";

    if (data.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
    }

    data.forEach(todo => {
        list.innerHTML += `
        <li>
            <input type="checkbox" 
                ${todo.completed ? "checked" : ""} 
                onchange="toggleComplete(${todo.id}, this.checked)">
            
            ${todo.text}

            <button onclick="editTodo(${todo.id}, '${todo.text}')">Edit</button>
            <button onclick="deleteTodo(${todo.id})">Delete</button>
        </li>`;
    });
}

// ADD
async function addTodo() {
    const input = document.getElementById("task");
    const text = input.value.trim();

    if (!text) return alert("Enter task");

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });

    input.value = "";
    loadTodos();
}

// DELETE
async function deleteTodo(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTodos();
}

// EDIT
async function editTodo(id, oldText) {
    const newText = prompt("Edit:", oldText);
    if (!newText) return;

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newText })
    });

    loadTodos();
}

// TOGGLE
async function toggleComplete(id, completed) {
    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed })
    });

    loadTodos();
}

loadTodos();
