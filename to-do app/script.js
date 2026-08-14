//Required elements 
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const addBtn = document.querySelector(".add-btn");
const filterBtn = document.querySelectorAll(".filter-btn");
const todoList = document.querySelector(".todo-list");
const taskCountText = document.querySelector("#remaining-count");


//Independent elements 
let tasks = [];
let currentFilter = "all";

//For page prevention
todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask();
});

//Add task
function addTask() {
    const taskText = todoInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();
    updateCounter();

    todoInput.value = "";

}

//Render task
function renderTasks() {
    todoList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(
            (item) => !item.completed
        );

    } else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(
            (item) => item.completed
        );
    }

    filteredTasks.forEach((item) => {
        const li = document.createElement("li");
        const checkBtn = document.createElement("button");
        const span = document.createElement("span");
        const deleteBtn = document.createElement("button");

        // Classes
        li.classList.add("todo-item");
        if (item.completed) {
            li.classList.add("completed");
        }
        
        checkBtn.classList.add("check-circle");
        if (item.completed) {
            checkBtn.classList.add("checked");
        }
        
        span.classList.add("todo-text");
        deleteBtn.classList.add("delete-btn");

        // Task text
        span.textContent = item.text;

        // Accessibility
        checkBtn.setAttribute(
            "aria-label",
            "Mark task complete"
        );

        checkBtn.addEventListener("click", () => {
            toggleTask(item.id);
        });

        deleteBtn.setAttribute(
            "aria-label",
            "Delete task"
        );

        deleteBtn.addEventListener("click", () => {
            deleteTask(item.id);
        });

        // Delete icon
        deleteBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round">

                <polyline points="3 6 5 6 21 6"></polyline>

                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>

            </svg>
        `;

        // Build structure
        li.appendChild(checkBtn);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        // Add to ul
        todoList.appendChild(li);

    })
}

//Toggle task 
function toggleTask(id) {

    const task = tasks.find((item) => item.id === id);

    if (!task) {
        return;
    }

    task.completed = !task.completed;

    saveTasks();
    renderTasks();
    updateCounter();
}

//Delete task 
function deleteTask(id) {
    tasks = tasks.filter((item) => item.id !== id);

    saveTasks();
    renderTasks();
    updateCounter();
}

//Update counter
function updateCounter() {
    const activeTask = tasks.filter((item) => !item.completed);
    taskCountText.textContent = `${activeTask.length} tasks remaining`;
}

//Save task
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

//Load task
function loadTasks() {

    const storedTasks = localStorage.getItem("tasks");

    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }

    renderTasks();
    updateCounter();
}

//Set Filter
function setFilter(filter) {

    currentFilter = filter;

    renderTasks();
}

filterBtn.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterBtn.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Apply filter
        setFilter(button.dataset.filter);

    });

});

loadTasks();