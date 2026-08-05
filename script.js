let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];
let dragElement = null;

function addTask(title, desc, column) {
  const div = document.createElement("div");

  div.classList.add("Task");
  div.setAttribute("draggable", "true");

  div.innerHTML = `
  <h2>${title}</h2>
  <p>${desc}</p>
  <button> 🗑 Delete</button>
  `;
  column.appendChild(div);

  div.addEventListener("drag", (e) => {
    dragElement = div;
  });

  const deleteButton = div.querySelector("button");
  deleteButton.addEventListener("click", () => {
    div.remove();
    updateTaskCount();
  });

  return div;
}

function updateTaskCount() {
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".Task");
    const count = col.querySelector(".Right");

    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));
    count.innerText = tasks.length;
  });
}

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));
  console.log(data);

  for (const col in data) {
    const column = document.querySelector(`#${col}`);

    data[col].forEach((Task) => {
      addTask(Task.title, Task.desc, column);
    });
  }
  updateTaskCount();
}

const tasks = document.querySelectorAll(".Task");

tasks.forEach((Task) => {
  Task.addEventListener("drag", (e) => {
    dragElement = Task;
  });
});

function addDragEventsOnColumn(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragElement);
    column.classList.remove("hover-over");

    updateTaskCount();
  });
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggeleModalButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskButton = document.querySelector("#add-new-task");

toggeleModalButton.addEventListener("click", () => {
  modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
  modal.classList.remove("active");
});

addTaskButton.addEventListener("click", () => {
  const taskTitle = document.querySelector("#task-title-input").value;
  const taskDesc = document.querySelector("#task-desc-input").value;

  addTask(taskTitle, taskDesc, todo);
  updateTaskCount();
  modal.classList.remove("active");

  document.querySelector("#task-title-input").value = "";
  document.querySelector("#task-desc-input").value = "";
});

const searchInput = document.querySelector("#search-task");

searchInput.addEventListener("keyup", () => {
  const searchText = searchInput.value.toLowerCase();

  const allTasks = document.querySelectorAll(".Task");

  allTasks.forEach((task) => {
    const title = task.querySelector("h2").innerText.toLowerCase();
    const desc = task.querySelector("p").innerText.toLowerCase();

    if (title.includes(searchText) || desc.includes(searchText)) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
});
