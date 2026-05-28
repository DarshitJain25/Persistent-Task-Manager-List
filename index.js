document.addEventListener("DOMContentLoaded", () => {
  let toDoInput = document.getElementById("todo-input");
  const addTaskbutton = document.getElementById("add-task-btn");
  const toDoTaskList = document.getElementById("todo-list");
  const toggleMode = document.getElementById("theme-btn");
  let themeIsDark = true;
  const body = document.body;
  // key used in getItem and setItem method of localstorage must be same
  let tasks = JSON.parse(localStorage.getItem("allTasks")) || []; // if local storage is empty then take an empty array

  tasks.forEach((task) => {
    renderTask(task);
  });
  addTaskbutton.addEventListener("click", () => {
    const taskText = toDoInput.value.trim();
    if (taskText === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
    //   const taskListItems = document.createElement("li");
    //   taskListItems.innerHTML = `${taskText} <button class = "del-btn">Delete</button>`;
    //   toDoTaskList.append(taskListItems);
    saveTasks();
    renderTask(newTask);
    toDoInput.value = ""; // clear input
    console.log(tasks);
  });

  // get task from local storage
  function renderTask(task) {
    // get data from the local storage when the browser  window loads
    // console.log(task);
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.classList.add(
      "list-group-item",
      "d-flex",
      "justify-content-between",
      "align-items-center",
      "bg-secondary",
      "text-white",
      "border-dark",
    );

    // When task is complete, task is shown with a strikeThrogugh on it and also the text is muted
    if (task.completed)
      li.classList.add("text-decoration-line-through", "text-muted");
    li.innerHTML = `<span style="flex-grow: 1; cursor: pointer;">${task.text}</span> 
    <div>
            <button class="edit-btn btn btn-warning btn-sm me-2">Edit</button>
            <button class="del-btn btn btn-danger btn-sm">Delete</button>
   </div>`;

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      // toggle() removes the class if already present / if not present then adds that class
      li.classList.toggle("text-decoration-line-through");
      li.classList.toggle("text-muted");
      // Since some properties are modified so we have to save them
      saveTasks();
    });

    // Selecting the delete button separately with querySelector

    li.querySelector(".del-btn").addEventListener("click", (e) => {
      e.stopPropagation(); // prevent toggle event from firing
      tasks = tasks.filter((ele) => ele.id !== task.id);
      li.remove();
      saveTasks();
    });

    // Selecting the edit button separately with querySelector
    li.querySelector(".edit-btn").addEventListener("click", (e) => {
      e.stopPropagation(); // prevent toggle event from firing

      //   const newInput = prompt("Edit text : ", task.text);
      //   if (newInput && newInput.trim() !== "") {
      //     task.text = newInput.trim();

      //     li.querySelector("span").textContent = newInput.trim();
      //     saveTasks();
      //   } else return;

      const span = li.querySelector("span");
      const newInput = document.createElement("input");
      newInput.type = "text";
      newInput.value = task.text;
      newInput.className = "form-control form-control-sm me-2";

      // hide the span element
      span.style.display = "none";

      // To place input where span is present we have to insert the input before the span element
      li.insertBefore(newInput, span);
      newInput.focus();

      newInput.addEventListener("blur", () => {
        if (newInput && newInput.value.trim() !== "") {
          const editedText = newInput.value.trim();
          task.text = editedText;
          span.textContent = editedText;
          saveTasks();
        }
        newInput.remove();
        span.style.display = "inline";
      });
    });
    toDoTaskList.append(li);
  }
  // LocalStorage
  // It gives an API
  // Browser has an api and js has an api to access this localal storage
  function saveTasks() {
    localStorage.setItem("allTasks", JSON.stringify(tasks));
  }

  toggleMode.addEventListener("click", (e) => {
    e.stopPropagation();
    if (themeIsDark) {
      // Switch to light mode
      body.classList.remove("bg-dark", "text-white");
      body.classList.add("bg-light", "text-dark");
      toggleMode.textContent = "Dark Mode";
      toggleMode.classList.remove("btn-light");
      toggleMode.classList.add("btn-dark");
    } else {
      // switch to dark mode
      body.classList.remove("bg-light", "text-dark");
      body.classList.add("bg-dark", "text-white");
      toggleMode.textContent = "Light Mode";
      toggleMode.classList.remove("btn-dark");
      toggleMode.classList.add("btn-light");
    }
    themeIsDark = !themeIsDark;
  });
});
