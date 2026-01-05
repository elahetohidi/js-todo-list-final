let tasks = JSON.parse(localStorage.getItem("todos")) || [];

const addBtn = document.querySelector("#addBtn");
const tasknameInput = document.querySelector("#taskname");
const descInput = document.querySelector("#desc");
const tableBody = document.querySelector("#tableBody");
const filterSelect = document.querySelector("#filter");
const noTaskDiv = document.querySelector("#noTask");
const searchvalue = document.querySelector("#filter");
const sortinput = document.querySelector("#sort");
const dateInput = document.querySelector("#dueDate");

///-------------------------------------------

function saveToLocal() {
  localStorage.setItem("todos", JSON.stringify(tasks));
}

addBtn.addEventListener("click", () => {
  const task = {
    id: Date.now(),
    taskname: tasknameInput.value.trim(),
    desc: descInput.value.trim(),
    completed: false,
    duedate: dateInput.value,
  };
  console.log(task.duedate);
  if (!task.taskname) {
    alert("Please add task first! ⚠️");
    return;
  }

  tasks = [...tasks, task];
  saveToLocal();
  render();
  clearInputs();
});

function clearInputs() {
  dateInput.value = "";
  descInput.value = "";
  (tasknameInput.value = ""), tasknameInput.focus();
}

function render(filteredtasks = tasks) {
  tableBody.innerHTML = "";

  if (filteredtasks.length === 0) {
    noTaskDiv.style.display = "block";
  } else {
    noTaskDiv.style.display = "none";

    filteredtasks.forEach((tsk, index) => {
      const row = document.createElement("tr");
      if (tsk.completed) {
        row.classList.add("completed");
      }
      const checkboxTd = document.createElement("td");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "form-check-input m-2";
      checkbox.checked = tsk.completed;
      checkbox.onclick = () => {
        tasks = tasks.map((t) =>
          t.id === tsk.id ? { ...t, completed: !t.completed } : t
        );
        saveToLocal();
        render();
      };


      ///text of the rows
      const tasknametext = document.createElement("td");
      tasknametext.textContent = tsk.taskname;
      const taskdesctext = document.createElement("td");
      taskdesctext.textContent = tsk.desc;
      const dateObj = new Date(tsk.id);
      const startdateofthetask = document.createElement("td");
      startdateofthetask.textContent = dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      const dudateObj = new Date(tsk.duedate);
      const dudateofthetask = document.createElement("td");
      dudateofthetask.classList.add('due-date')

      if (tsk.duedate && !isNaN(dudateObj.getTime())) {
        dudateofthetask.textContent = dudateObj.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
        const today = new Date().setHours(0, 0, 0, 0);
        if (dudateObj < today && !tsk.completed) {
          row.classList.add("late");
        }
      } else {
        dudateofthetask.textContent = "No Date";
      }
      //buttons
      const delbtn = document.createElement("button");
      delbtn.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';
      delbtn.classList.add("btn", "btn-danger", "btn-sm");
      delbtn.onclick = () => {
        tasks = tasks.filter((t) => t.id !== tsk.id);
        saveToLocal();
        render();
      };

      const editbtn = document.createElement("button");
      editbtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit';
      editbtn.classList.add("btn", "btn-primary", "btn-sm");
      editbtn.onclick = () => {
        const newDesc = prompt("Enter new description:", tsk.desc);
        tasks = tasks.map((t) =>
          t.id === tsk.id ? { ...t, desc: newDesc } : t
        );

        saveToLocal();
        render();
      };
      ///appending all
      checkboxTd.appendChild(checkbox);
      const buttonsList = document.createElement("td");
      buttonsList.classList.add('actions')
      buttonsList.appendChild(delbtn);
      buttonsList.appendChild(editbtn);

      row.appendChild(checkboxTd);
      row.appendChild(tasknametext);
      row.appendChild(taskdesctext);
      row.appendChild(buttonsList);
      row.appendChild(startdateofthetask);
      row.appendChild(dudateofthetask);
      tableBody.appendChild(row);
    });
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && descInput.value.trim()) {
    addBtn.click();
  }
});
searchvalue.addEventListener("change", () => {
  const value = searchvalue.value;
  if (value === "1") filteredtasks = tasks;
  if (value === "2") filteredtasks = tasks.filter((t) => t.completed);
  if (value === "3") filteredtasks = tasks.filter((t) => !t.completed);
  render(filteredtasks);
});

sortinput.addEventListener("change", () => {
  const value = sortinput.value;
  if (value === "1") sortedTasks = tasks.sort((a, b) => a.id - b.id);
  if (value === "2")
    sortedTasks = tasks.sort((a, b) => {
      const dateA = new Date(a.duedate || "9999-12-31");
      const dateB = new Date(b.duedate || "9999-12-31");
      return dateA - dateB;
    });

  render(sortedTasks);
});

render();
