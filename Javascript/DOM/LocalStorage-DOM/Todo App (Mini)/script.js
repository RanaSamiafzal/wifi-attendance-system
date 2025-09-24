let taskList = document.getElementById('taskList');
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTask();

function renderTask() {
  taskList.innerHTML = "";

  tasks.forEach(function(task) {
    let li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.textContent = task.text;

    // checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    li.prepend(checkbox);

    // delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    li.appendChild(delBtn);

    taskList.appendChild(li);

    if (task.done) {
      li.classList.add("done");
    } else {
      li.classList.remove("done");
    }
  });
}

document.getElementById("taskForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text) {
    let newTask = {
      id: Date.now(),
      text: text,
      done: false
    };

    tasks.push(newTask);
    input.value = "";
    renderTask();
    saveTasks();
  }
});

// Event delegation
taskList.addEventListener("click", function(e) {
  let li = e.target.closest("li");
  if (!li) return;

  let id = Number(li.getAttribute("data-id"));

  // toggle done
  if (e.target.type === "checkbox") {
    let task = tasks.find(t => t.id === id);
    if (task) {
      task.done = !task.done;
      renderTask();
      saveTasks();
    }
  }

  // delete with confirm
  if (e.target.tagName === "BUTTON") {
    if (confirm("Are you sure you want to delete this task?")) {
      tasks = tasks.filter(t => t.id !== id);
      renderTask();
      saveTasks();
    }
  }
});

// Enter key
document.getElementById("taskInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    document.getElementById("btn").click(); // fixed id
  }
});

// Debounced save
let saveTimeout;
function saveTasks() {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, 500);
}
