let tasks = [];
let currentDate = new Date();

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const prioritySelect = document.getElementById("prioritySelect");

load();
renderCalendar();

/* ADD */
function addTask() {
  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (!text || !date) return;

  tasks.push({
    id: Date.now(),
    text,
    date,
    priority: prioritySelect.value,
    done: false
  });

  taskInput.value = "";

  save();
  renderCalendar();
}

/* DELETE */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  renderCalendar();
}

/* EDIT */
function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const newText = prompt("Editar tarefa:", task.text);

  if (!newText || !newText.trim()) return;

  task.text = newText.trim();

  save();
  renderCalendar();
}

/* TOGGLE CONCLUIR */
function toggleDone(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  task.done = !task.done;

  save();
  renderCalendar();
}

/* MUDAR MÊS */
function changeMonth(step) {
  currentDate.setMonth(currentDate.getMonth() + step);
  renderCalendar();
}

/* RENDER */
function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  const title = document.getElementById("monthTitle");

  grid.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startDay = firstDay.getDay();
  const totalDays = lastDay.getDate();

  title.textContent = firstDay.toLocaleString("pt-BR", {
    month: "long",
    year: "numeric"
  }).toUpperCase();

  for (let i = 0; i < startDay; i++) {
    const empty = document.createElement("div");
    empty.classList.add("day", "empty");
    grid.appendChild(empty);
  }

  for (let day = 1; day <= totalDays; day++) {

    const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const dayBox = document.createElement("div");
    dayBox.classList.add("day");

    const dayTasks = tasks.filter(t => t.date === fullDate);

    dayBox.innerHTML = `<div class="day-number">${day}</div>`;

    dayTasks.forEach(task => {
      const div = document.createElement("div");

      div.classList.add("task", task.priority);

      if (task.done) div.classList.add("done");

      div.innerHTML = `
        <div>${task.text}</div>

        <div class="actions">
          <button onclick="toggleDone(${task.id})">✔</button>
          <button onclick="editTask(${task.id})">✏</button>
          <button onclick="deleteTask(${task.id})">🗑</button>
        </div>
      `;

      dayBox.appendChild(div);
    });

    grid.appendChild(dayBox);
  }
}

/* STORAGE */
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function load() {
  const data = localStorage.getItem("tasks");
  if (data) tasks = JSON.parse(data);
}