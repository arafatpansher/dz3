const inputElem = document.querySelector("#taskInput");
const createElem = document.querySelector("#addBtn");
const tasklistElem = document.querySelector("#list");

createElem.addEventListener("click", addTask);
inputElem.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const value = inputElem.value.trim();
  if (!value) return alert("Значение не может быть пустым");

  const task = document.createElement("div");
  task.classList.add("task");
  tasklistElem.append(task);

  const button = document.createElement("button");
  button.classList.add("checkbox");
  task.append(button);

  const taskStatus = document.createElement("div");
  taskStatus.classList.add("task-status");
  button.append(taskStatus);

  const taskName = document.createElement("div");
  taskName.classList.add("text");
  taskName.innerText = value;
  task.append(taskName);

  const actions = document.createElement("div");
  actions.classList.add("actions");
  task.append(actions);

  const editBtn = document.createElement("button");
  editBtn.classList.add("icon-btn", "edit");
  editBtn.innerHTML = "✏️";
  actions.append(editBtn);

  editBtn.addEventListener("click", () => {
    const newName = prompt("Введите новое название задачи:", taskName.innerText);
    if (newName !== null && newName.trim() !== "") {
      taskName.innerText = newName.trim();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("icon-btn", "delete");
  deleteBtn.innerHTML = "🗑️";
  actions.append(deleteBtn);

  deleteBtn.addEventListener("click", () => {
    task.remove();
  });

  button.addEventListener("click", () => {
    const done = task.classList.toggle("done");
    if (done) {
      taskStatus.style.backgroundColor = "green";
      taskName.style.textDecoration = "line-through";
      taskName.style.opacity = "0.6";
    } else {
      taskStatus.style.backgroundColor = "";
      taskName.style.textDecoration = "none";
      taskName.style.opacity = "1";
    }
  });

  inputElem.value = "";
}