document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // LOCAL STORAGE KEY
  // ===============================
  const STORAGE_KEY = "kanban-tasks";

  function getTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function renderTasks() {
    const tasks = getTasks();

    document.querySelectorAll(".tasks-container").forEach(container => {
      container.innerHTML = "";
    });

    tasks.forEach(task => {
      const taskDiv = document.createElement("div");
      taskDiv.classList.add("task-div");
      taskDiv.textContent = task.title;

      const column = document.querySelector(
        `.column-div[data-status="${task.status}"] .tasks-container`
      );

      if (!column) {
        console.error("Column not found for status:", task.status);
        return;
      }

      column.appendChild(taskDiv);
    });
  }

  function addTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);
    renderTasks();
  }

  // ===============================
  // MODAL HANDLING (SAFE)
  // ===============================
  const addBtn = document.getElementById("add-new-task-btn");
  const modal = document.querySelector(".modal-overlay");
  const cancelBtn = document.getElementById("cancel-add-btn");
  const form = document.getElementById("new-task-modal-window");

  if (addBtn && modal) {
    addBtn.addEventListener("click", () => {
      modal.showModal();
    });
  }

  if (cancelBtn && modal) {
    cancelBtn.addEventListener("click", () => {
      modal.close();
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.getElementById("title-input").value;
      const description = document.getElementById("desc-input").value;

      const status = document
        .getElementById("select-status")
        .value.toLowerCase();

      const newTask = {
        id: Date.now(),
        title,
        description,
        status,
      };

      addTask(newTask);

      form.reset();
      modal.close();
    });
  }

  // ===============================
  // INITIAL LOAD
  // ===============================
  renderTasks();

});