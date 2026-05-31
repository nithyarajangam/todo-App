const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks when page opens
window.onload = function () {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.status);
    });
};

// Add button click
addBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText, "pending");

    saveTask(taskText, "pending");

    taskInput.value = "";
});

// Create task function
function createTask(taskText, status) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    if (status === "completed") {
        span.style.color = "green";
        span.style.fontWeight = "bold";
    }

    if (status === "failed") {
        span.style.color = "red";
        span.style.fontWeight = "bold";
    }

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✅";

    const failBtn = document.createElement("button");
    failBtn.textContent = "❌";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";

    completeBtn.addEventListener("click", function () {

        span.style.color = "green";
        span.style.fontWeight = "bold";

        updateTask(taskText, "completed");
    });

    failBtn.addEventListener("click", function () {

        span.style.color = "red";
        span.style.fontWeight = "bold";

        updateTask(taskText, "failed");
    });

    deleteBtn.addEventListener("click", function () {

        li.remove();

        deleteTask(taskText);
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(failBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Save task
function saveTask(text, status) {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: text,
        status: status
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task status
function updateTask(text, newStatus) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.map(task => {
        if (task.text === text) {
            task.status = newStatus;
        }
        return task;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete task
function deleteTask(text) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(task => task.text !== text);

    localStorage.setItem("tasks", JSON.stringify(tasks));
}