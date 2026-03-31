let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function renderTasks() {
  const list = document.getElementById("taskList");
  const empty = document.getElementById("emptyState");

  list.innerHTML = "";

  const filtered = tasks
    .map((task, index) => ({
      text: task.text,
      completed: task.completed,
      date: task.date,
      originalIndex: index
    }))
    .filter(task => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    });

  if (filtered.length === 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }

  filtered.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    let buttons = "";

    if (filter === "completed") {
      buttons = `
        <button class="delete-btn" onclick="deleteTask(${task.originalIndex})">X</button>
      `;
    } else {
      buttons = `
        <button class="complete-btn" onclick="toggleTask(${task.originalIndex})">✔</button>
        <button class="delete-btn" onclick="deleteTask(${task.originalIndex})">X</button>
      `;
    }

    li.innerHTML = `
      <div class="task-text">
        ${task.text}<br>
        <small>${task.date || ""}</small>
      </div>

      <div class="task-buttons">
        ${buttons}
      </div>
    `;

    list.appendChild(li);
  });

  updateActiveFilterUI();
}

function updateActiveFilterUI() {
  const buttons = document.querySelectorAll(".filters button");

  buttons.forEach(btn => {
    btn.classList.remove("active-filter");

    if (btn.innerText.toLowerCase() === filter) {
      btn.classList.add("active-filter");
    }
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const date = document.getElementById("dateInput").value;

  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value.trim(),
    completed: false,
    date: date
  });

  saveTasks();
  input.value = "";
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
}

function setFilter(type) {
  filter = type;
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();