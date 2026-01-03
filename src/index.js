document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("create-task-form");
  const taskList = document.getElementById("tasks");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskInput = form.querySelector("#new-task-description");
    const taskDescription = taskInput.value;

    buildToDo(taskDescription);
    taskInput.value = "";
  });
});

function buildToDo(task) {
  const li = document.createElement("li");
  li.textContent = task;
  const taskList = document.getElementById("tasks");
  taskList.appendChild(li);
}
