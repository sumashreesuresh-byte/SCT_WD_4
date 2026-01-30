const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = document.getElementById("taskInput").value;
  const taskDate = document.getElementById("dateInput").value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>
    <small>${taskDate ? "🕒 " + taskDate.replace("T", " ") : ""}</small>

    <div class="task-actions">
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </div>
  `;

  // Mark complete
  li.onclick = () => {
    li.classList.toggle("completed");
  };

  // Edit
  li.querySelector(".edit").onclick = (e) => {
    e.stopPropagation();
    const newTask = prompt("Edit your task:", taskText);
    if (newTask) li.querySelector("span").textContent = newTask;
  };

  // Delete
  li.querySelector(".delete").onclick = (e) => {
    e.stopPropagation();
    li.remove();
  };

  taskList.appendChild(li);

  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
}
