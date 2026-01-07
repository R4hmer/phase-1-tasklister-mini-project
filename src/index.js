const form = document.getElementById("create-task-form");
const taskList = document.getElementById("tasks");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskInput = document.getElementById("new-task-description");
  const taskDescription = taskInput.value;

  const li = document.createElement("li");
  li.textContent = taskDescription;
  taskList.appendChild(li);

  taskInput.value = "";
});
