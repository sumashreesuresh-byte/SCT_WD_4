const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const dateInput = document.getElementById("dateInput");

/* ADD TASK */
function addTask() {
  const text = taskInput.value.trim();
  const category = categoryInput.value;
  const date = dateInput.value;

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.dataset.category = category;
  li.dataset.status = "Pending";

  li.innerHTML = `
    <div class="task-top">
      <span class="task-text">${text}</span>
      <span class="badge">${category}</span>
    </div>

    <small>${date ? "🕒 " + date.replace("T", " ") : ""}</small>

    <select class="status-select">
      <option value="Pending">⏳ Pending</option>
      <option value="On Hold">🟡 On Hold</option>
      <option value="Completed">✅ Completed</option>
    </select>

    <span class="status pending">Pending</span>

    <div class="actions">
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </div>
  `;

  const statusSelect = li.querySelector(".status-select");
  const statusBadge = li.querySelector(".status");

  /* STATUS CHANGE */
  statusSelect.onchange = () => {
    const value = statusSelect.value;
    li.dataset.status = value;

    statusBadge.textContent = value;
    statusBadge.className = "status";

    if (value === "Pending") statusBadge.classList.add("pending");
    if (value === "On Hold") statusBadge.classList.add("hold");
    if (value === "Completed") statusBadge.classList.add("done");
  };

  /* EDIT TASK */
  li.querySelector(".edit").onclick = (e) => {
    e.stopPropagation();
    const newText = prompt("Edit task:", text);
    if (newText && newText.trim() !== "") {
      li.querySelector(".task-text").textContent = newText;
    }
  };

  /* DELETE TASK */
  li.querySelector(".delete").onclick = (e) => {
    e.stopPropagation();
    li.remove();
  };

  taskList.appendChild(li);

  taskInput.value = "";
  dateInput.value = "";
}

/* FILTER BY CATEGORY */
function filterTasks(category) {
  document.querySelectorAll("#taskList li").forEach(task => {
    if (category === "All" || task.dataset.category === category) {
      task.style.display = "block";
    } else {
      task.style.display = "none";
    }
  });
}

/* FILTER BY STATUS */
function filterStatus(status) {
  // Glow handling
  document.querySelectorAll(".filter button").forEach(btn => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  // Filter logic
  document.querySelectorAll("#taskList li").forEach(task => {
    if (status === "All" || task.dataset.status === status) {
      task.style.display = "block";
    } else {
      task.style.display = "none";
    }
  });
}

