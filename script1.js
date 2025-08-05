const addBtn = document.querySelector("#add-btn");
const newTaskInput = document.querySelector("#wrapper input");
const tasksContainer = document.querySelector("#tasks");
const error = document.getElementById("error");
const countValue = document.querySelector(".count-value");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const displayCount = (taskCount) => {
  countValue.innerText = taskCount;
};


const updateLocalStorage = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};


const renderTasks = () => {
  tasksContainer.innerHTML = "";
  let taskCount = 0;
  tasks.forEach((task, index) => {
    const taskHTML = `
      <div class="task">
        <input type="checkbox" class="task-check" ${task.completed ? "checked" : ""} data-index="${index}">
        <span class="taskname ${task.completed ? "completed" : ""}">${task.name}</span>
        <button class="edit" data-index="${index}"><i class="fas fa-edit"></i></button>
        <button class="delete" data-index="${index}"><i class="far fa-trash-alt"></i></button>
      </div>
    `;
    tasksContainer.insertAdjacentHTML("beforeend", taskHTML);
    if (!task.completed) taskCount++;
  });
  displayCount(taskCount);
  attachEventListeners(); 
};


const attachEventListeners = () => {
  document.querySelectorAll(".delete").forEach((button) => {
    button.onclick = () => {
      const index = button.dataset.index;
      tasks.splice(index, 1);
      updateLocalStorage();
      renderTasks();
    };
  });

  document.querySelectorAll(".edit").forEach((editBtn) => {
    editBtn.onclick = (e) => {
      const index = e.currentTarget.dataset.index;
      newTaskInput.value = tasks[index].name;
      tasks.splice(index, 1); 
      updateLocalStorage();
      renderTasks();
    };
  });

  document.querySelectorAll(".task-check").forEach((checkbox) => {
    checkbox.onchange = () => {
      const index = checkbox.dataset.index;
      tasks[index].completed = checkbox.checked;
      updateLocalStorage();
      renderTasks();
    };
  });
};


const addTask = () => {
  const taskName = newTaskInput.value.trim();
  error.style.display = "none";

  if (!taskName) {
    setTimeout(() => {
      error.style.display = "block";
    }, 200);
    return;
  }

  tasks.push({ name: taskName, completed: false });
  updateLocalStorage();
  renderTasks();
  newTaskInput.value = "";
};

addBtn.addEventListener("click", addTask);


window.onload = () => {
  renderTasks();
  newTaskInput.value = "";
};
