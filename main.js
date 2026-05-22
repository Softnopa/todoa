let todos = [];

const todoList = document.querySelector(".todo-list");
const todoInput = document.querySelector(".todo-input");
const addBtn = document.querySelector(".add-btn");
const themeToggle = document.querySelector(".theme-toggle");
const madeByText = document.querySelector(".made-by");

function renderTodos() {
    todoList.innerHTML = "";
    
    for (let i = 0; i < todos.length; i++) {
        const li = document.createElement("li");
        li.innerHTML = "<span class='task-text'>" + todos[i] + "</span><button class='delete-btn' id='" + i + "'>Delete</button>";
        todoList.appendChild(li);
    }
}

todoInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

addBtn.addEventListener("click", function() {
    const text = todoInput.value.trim();
    
    if (text == "") {
        return;
    } else {
        todos.push(text);
        todoInput.value = "";
        renderTodos();
    }
});

todoList.addEventListener("click", function(e) {
    if (e.target.className == "delete-btn") {
        const index = Number(e.target.id);
        todos.splice(index, 1);
        renderTodos();
    }
});

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Light Mode";
        madeByText.textContent = "Aziz Rules the Dark";
    } else {
        themeToggle.textContent = "Dark Mode";
        madeByText.textContent = "Made By Aziz";
    }
});

renderTodos();