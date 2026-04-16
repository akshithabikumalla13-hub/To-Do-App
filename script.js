let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = document.getElementById("taskInput").value;
  const date = document.getElementById("taskDate").value;

  if (!text.trim()) return;

  tasks.push({
    id: Date.now(),
    text,
    date,
    completed: false
  });

  document.getElementById("taskInput").value = "";
  document.getElementById("taskDate").value = "";

  saveTasks();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks;

  if (filter === "active") {
    filtered = tasks.filter(t => !t.completed);
  } else if (filter === "completed") {
    filtered = tasks.filter(t => t.completed);
  }

  filtered.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task-top">
        <span class="${task.completed ? "completed" : ""}">
          ${task.text}
        </span>

        <div class="actions">
          <button onclick="toggleTask(${task.id})">✔</button>
          <button onclick="editTask(${task.id})">✏</button>
          <button onclick="deleteTask(${task.id})">🗑</button>
        </div>
      </div>

      <small>${task.date ? task.date : "No date set"}</small>
    `;

    list.appendChild(li);
  });
}

function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function editTask(id) {
  const newText = prompt("Edit your task:");
  if (!newText) return;

  tasks = tasks.map(t =>
    t.id === id ? { ...t, text: newText } : t
  );

  saveTasks();
  renderTasks();
}

function setFilter(type) {
  filter = type;
  renderTasks();
}

renderTasks();