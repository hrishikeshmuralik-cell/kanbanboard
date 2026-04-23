let draggedTask = null;

function addTask(columnId) {
  const input = document.getElementById(columnId + "-input");
  const value = input.value.trim();

  if (!value) return;

  const task = document.createElement("div");
  task.className = "task";
  task.draggable = true;
  task.textContent = value;

  task.addEventListener("dragstart", dragStart);

  document.querySelector(`#${columnId} .task-list`).appendChild(task);
  input.value = "";
}

function dragStart(e) {
  draggedTask = e.target;
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  const list = e.target.closest(".task-list");
  if (list && draggedTask) {
    list.appendChild(draggedTask);
  }
}
