let addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function () {

    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = task;

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";

    completeBtn.addEventListener("click", function () {
        taskText.style.textDecoration = "line-through";
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(taskText);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

});