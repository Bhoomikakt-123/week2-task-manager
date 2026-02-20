let tasks = loadTasks();
let currentFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
    renderTasks(tasks, currentFilter);
});

document.getElementById("taskForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    const newTask = {
        id: generateID(),
        text: input.value.trim(),
        completed: false
    };

    tasks.push(newTask);
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);

    input.value = "";
});

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
}

function editTask(id) {
    const newText = prompt("Edit task:");
    if (newText !== null && newText.trim() !== "") {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, text: newText.trim() } : task
        );
        saveTasks(tasks);
        renderTasks(tasks, currentFilter);
    }
}

document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        renderTasks(tasks, currentFilter);
    });
});

document.getElementById("toggleTheme").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});