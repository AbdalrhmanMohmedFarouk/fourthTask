var tasks = [];

document.getElementById("addBtn").onclick = function () {
  var name = document.getElementById("taskName").value;
  var type = document.getElementById("taskType").value;

  if (name == "") {
    alert("Enter task name");
    return;
  }

  var t = {
    taskName: name,
    taskType: type,
    dateAdded: new Date(),
  };

  tasks.push(t);
  showTasks();
};

function showTasks() {
  var list = document.getElementById("taskList");
  list.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    var li = document.createElement("li");
    var color = "";

    if (tasks[i].taskType == "In Progress") {
      color = "orange";
    } else if (tasks[i].taskType == "Done") {
      color = "green";
    } else {
      color = "red";
    }

    li.style.color = color;
    li.innerHTML =
      tasks[i].taskName +
      " - " +
      tasks[i].taskType +
      " - " +
      tasks[i].dateAdded.toLocaleString() +
      ' <button onclick="editTask(' +
      i +
      ')">Edit</button> <button onclick="deleteTask(' +
      i +
      ')">Delete</button>';

    list.appendChild(li);
  }

  var allTasks = tasks
    .map(function (task, idx) {
      return idx + 1 + ". " + task.taskName + " - " + task.taskType;
    })
    .join("\n");

  if (allTasks) {
    alert("Current Tasks:\n" + allTasks);
    console.log("Current Tasks:\n" + allTasks);
  }
}

function editTask(index) {
  var newName = prompt("Edit name:", tasks[index].taskName);
  var newType = prompt(
    "Edit type (Task, In Progress, Done):",
    tasks[index].taskType
  );

  if (newName) tasks[index].taskName = newName;
  if (newType) tasks[index].taskType = newType;

  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}
