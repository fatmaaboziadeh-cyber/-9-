const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const activeCount = document.getElementById("activeCount");
const emptyState = document.getElementById("emptyState");

let currentFilter = "all";

function saveTasks() {

    const tasks = [];

    taskList.querySelectorAll(".task-item").forEach(function(task) {

        tasks.push({
            text: task.querySelector(".task-text").textContent,
            completed: task.classList.contains("completed")
        });

    });

    localStorage.setItem("todos", JSON.stringify(tasks));

}

function loadTasks() {

    const savedTasks = JSON.parse(localStorage.getItem("todos")) || [];

    savedTasks.forEach(function(task) {

        createTask(task.text, task.completed);

    });

    updateCounter();
    updateEmptyState();
    applyFilter();

}

function createTask(taskText, isCompleted = false) {

    const li = document.createElement("li");

    li.classList.add("task-item");

    li.innerHTML = `
        <input type="checkbox" class="task-checkbox">
        <span class="task-text"></span>
        <button class="delete-btn">حذف</button>
    `;

    li.querySelector(".task-text").textContent = taskText;

    if (isCompleted) {

        li.classList.add("completed");
        li.querySelector(".task-checkbox").checked = true;

    }

    taskList.appendChild(li);

    applyFilter();

}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    createTask(taskText);

    taskInput.value = "";

    taskInput.focus();

    updateCounter();
    updateEmptyState();

    saveTasks();

}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(e) {

    if (e.key === "Enter") {

        addTask();

    }

});
taskList.addEventListener("click", function(e) {

    if (e.target.classList.contains("task-checkbox")) {

        const li = e.target.closest(".task-item");

        li.classList.toggle("completed");

        updateCounter();

        saveTasks();

    }


    if (e.target.classList.contains("delete-btn")) {

        const li = e.target.closest(".task-item");

        li.classList.add("removing");

        const deleteButton = e.target;
        deleteButton.disabled = true;

        setTimeout(function() {

            li.remove();

            updateCounter();
            updateEmptyState();

            saveTasks();

        }, 300);

    }

});

filterButtons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        currentFilter = btn.dataset.filter;

        filterButtons.forEach(function(button) {

            button.classList.remove("active");

        });

        btn.classList.add("active");

        applyFilter();

    });

});

function applyFilter() {

    const tasks = taskList.querySelectorAll(".task-item");

    tasks.forEach(function(task) {

        const isCompleted = task.classList.contains("completed");

        if (currentFilter === "all") {

            task.style.display = "flex";

        }

        else if (currentFilter === "active") {

            task.style.display = isCompleted ? "none" : "flex";

        }

        else if (currentFilter === "completed") {

            task.style.display = isCompleted ? "flex" : "none";

        }

    });

}

taskList.addEventListener("dblclick", function(e) {

    if (e.target.classList.contains("task-text")) {

        const span = e.target;

        const oldText = span.textContent;

        const li = span.closest(".task-item");

        const input = document.createElement("input");

        input.type = "text";

        input.classList.add("task-text-input");

        input.value = oldText;

        span.replaceWith(input);

        input.focus();

        input.select();


        let isSaved = false;


        function saveEdit() {

            if (isSaved) {
                return;
            }

            isSaved = true;

            const newText = input.value.trim();

            if (newText === "") {

                li.remove();

                updateCounter();
                updateEmptyState();

                saveTasks();

                return;

            }

            const newSpan = document.createElement("span");

            newSpan.classList.add("task-text");

            newSpan.textContent = newText;

            input.replaceWith(newSpan);

            saveTasks();

        }


        input.addEventListener("keydown", function(event) {

            if (event.key === "Enter") {

                saveEdit();

            }

            if (event.key === "Escape") {

                isSaved = true;

                input.replaceWith(span);

            }

        });

        input.addEventListener("blur", function() {

            saveEdit();

        });

    }

});

function updateCounter() {

    const remainingTasks = taskList.querySelectorAll(
        ".task-item:not(.completed)"
    ).length;

    activeCount.textContent = remainingTasks;

}

clearCompletedBtn.addEventListener("click", function() {

    const completedTasks = taskList.querySelectorAll(
        ".task-item.completed"
    );

    completedTasks.forEach(function(task) {

        task.classList.add("removing");

    });


    setTimeout(function() {

        completedTasks.forEach(function(task) {

            task.remove();

        });

        updateCounter();
        updateEmptyState();

        saveTasks();

    }, 300);

});


function updateEmptyState() {

    const tasks = taskList.querySelectorAll(".task-item");

    if (tasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

}



loadTasks();

updateCounter();

updateEmptyState();
