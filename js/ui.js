function renderTasks(tasks, filter) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "active") {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (filter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span ondblclick="editTask(${task.id})">${task.text}</span>
            <div>
                <button onclick="toggleTask(${task.id})">✔</button>
                <button onclick="deleteTask(${task.id})">❌</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats(tasks);
}

function updateStats(tasks) {
    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent =
        tasks.filter(t => t.completed).length;
    document.getElementById("activeTasks").textContent =
        tasks.filter(t => !t.completed).length;
}