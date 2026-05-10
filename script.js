// This array stores all of our tasks
let tasks = [];

// Get elements from the page
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// This function creates a new task object
function createTask(text) {
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    text: text,
    completed: false,
    subtasks: []
  };
}

// This function adds a main task
function addTask() {
  try {
    const taskText = taskInput.value.trim();

    // Throw an error if the input is empty
    if (taskText === "") {
      throw new Error("Please enter a task before clicking Add Task.");
    }

    // Clear old message
    message.textContent = "";

    // Create a new task and add it to the array
    const newTask = createTask(taskText);
    tasks.push(newTask);

    // Clear the input
    taskInput.value = "";

    // Show tasks again
    renderTasks();
  } catch (error) {
    message.textContent = error.message;
  }
}

// This function adds a subtask to a specific task
function addSubtask(taskId) {
  try {
    const subtaskText = prompt("Enter a subtask:");

    // If user pressed cancel, stop here
    if (subtaskText === null) {
      return;
    }

    const cleanedText = subtaskText.trim();

    // Throw an error if empty
    if (cleanedText === "") {
      throw new Error("Subtask cannot be empty.");
    }

    const newSubtask = createTask(cleanedText);

    // Find the correct task using recursion
    addSubtaskRecursive(tasks, taskId, newSubtask);

    message.textContent = "";
    renderTasks();
  } catch (error) {
    message.textContent = error.message;
  }
}

// This recursive function looks through tasks and subtasks
// until it finds the correct parent task
function addSubtaskRecursive(taskArray, taskId, newSubtask) {
  taskArray.forEach(function (task) {
    if (task.id === taskId) {
      task.subtasks.push(newSubtask);
    } else if (task.subtasks.length > 0) {
      addSubtaskRecursive(task.subtasks, taskId, newSubtask);
    }
  });
}

// This function renders all tasks on the screen
function renderTasks() {
  taskList.innerHTML = "";
  renderTaskList(tasks, taskList);
}

// This recursive function displays tasks and subtasks
function renderTaskList(taskArray, parentElement) {
  taskArray.forEach(function (task) {
    const li = document.createElement("li");
    li.className = "list-group-item";

    const topRow = document.createElement("div");
    topRow.className = "d-flex justify-content-between align-items-center";

    const taskSpan = document.createElement("span");
    taskSpan.textContent = task.text;

    if (task.completed) {
      taskSpan.classList.add("completed");
    }

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "task-buttons";

    // Complete button
    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";
    completeButton.className = "btn btn-success btn-sm";
    completeButton.addEventListener("click", function () {
      toggleTask(task.id);
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "btn btn-danger btn-sm";
    deleteButton.addEventListener("click", function () {
      deleteTask(task.id);
    });

    // Add subtask button
    const subtaskButton = document.createElement("button");
    subtaskButton.textContent = "Add Subtask";
    subtaskButton.className = "btn btn-secondary btn-sm";
    subtaskButton.addEventListener("click", function () {
      addSubtask(task.id);
    });

    buttonGroup.appendChild(completeButton);
    buttonGroup.appendChild(deleteButton);
    buttonGroup.appendChild(subtaskButton);

    topRow.appendChild(taskSpan);
    topRow.appendChild(buttonGroup);

    li.appendChild(topRow);

    // If this task has subtasks, render them too
    if (task.subtasks.length > 0) {
      const subtaskList = document.createElement("ul");
      subtaskList.className = "list-group mt-2 ms-4";

      // Recursion happens here
      renderTaskList(task.subtasks, subtaskList);

      li.appendChild(subtaskList);
    }

    parentElement.appendChild(li);
  });
}

// This function toggles completion for a task or subtask
function toggleTask(taskId) {
  toggleTaskRecursive(tasks, taskId);
  renderTasks();
}

// This recursive function searches through all tasks and subtasks
function toggleTaskRecursive(taskArray, taskId) {
  taskArray.forEach(function (task) {
    if (task.id === taskId) {
      task.completed = !task.completed;
    } else if (task.subtasks.length > 0) {
      toggleTaskRecursive(task.subtasks, taskId);
    }
  });
}

// This function deletes a task or subtask
function deleteTask(taskId) {
  tasks = deleteTaskRecursive(tasks, taskId);
  renderTasks();
}

// This recursive function removes a task from the array
function deleteTaskRecursive(taskArray, taskId) {
  return taskArray
    .filter(function (task) {
      return task.id !== taskId;
    })
    .map(function (task) {
      return {
        id: task.id,
        text: task.text,
        completed: task.completed,
        subtasks: deleteTaskRecursive(task.subtasks, taskId)
      };
    });
}

// Add task when the button is clicked
addTaskButton.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});