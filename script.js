



/*
   1. MOBILE NAVIGATION
 */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

document.querySelectorAll(".nav-link").forEach(function (link) {

    link.addEventListener("click", function () {

        closeMenu();

        document.querySelectorAll(".nav-link").forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* 
   2. TODO LIST ELEMENTS
 */

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");

const taskList = document.getElementById("task-list");

const taskSearch = document.getElementById("task-search");
const taskFilter = document.getElementById("task-filter");


/* 
   3. TASK DATA
 */

// Load saved tasks from browser Local Storage.
let tasks = JSON.parse(localStorage.getItem("taskflow-tasks")) || [];

let nextTaskId = tasks.length > 0
    ? Math.max(...tasks.map(task => task.id)) + 1
    : 1;

// Save tasks to browser Local Storage.
function saveTasks() {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
}

/* 
   4. ADD NEW TASK
 */

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {

        alert("Please enter a task!");

        taskInput.focus();

        return;

    }

    const newTask = {

        id: nextTaskId++,

        text: taskName,

        completed: false

    };

    tasks.push(newTask);
    saveTasks();

    taskInput.value = "";

    renderTasks();

    updateDashboard();

    taskInput.focus();

});


/* 
   5. DISPLAY TASKS
 */

function renderTasks() {

    taskList.innerHTML = "";

    const searchValue = taskSearch.value
        .trim()
        .toLowerCase();

    const filterValue = taskFilter.value;


    const filteredTasks = tasks.filter(function (task) {

        const matchesSearch = task.text
            .toLowerCase()
            .includes(searchValue);

        const matchesFilter =
            filterValue === "all" ||

            (filterValue === "pending" && !task.completed) ||

            (filterValue === "completed" && task.completed);

        return matchesSearch && matchesFilter;

    });


    /* EMPTY STATE */

    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("div");

        emptyMessage.className = "empty-message";

        const icon = document.createElement("span");

        const heading = document.createElement("h3");

        const description = document.createElement("p");

        if (tasks.length === 0) {

            icon.textContent = "📝";

            heading.textContent = "No Tasks Yet";

            description.textContent =
                "Add your first task and start being productive!";

        } else {

            icon.textContent = "🔍";

            heading.textContent = "No Matching Tasks";

            description.textContent =
                "Try changing your search or filter.";

        }

        emptyMessage.append(
            icon,
            heading,
            description
        );

        taskList.appendChild(emptyMessage);

        return;

    }


    /* CREATE TASK CARDS */

    filteredTasks.forEach(function (task) {

        const taskItem = document.createElement("div");

        taskItem.className = "task-item";

        if (task.completed) {

            taskItem.classList.add("completed");

        }


        /* TASK DETAILS */

        const taskDetails = document.createElement("div");

        taskDetails.className = "task-details";


        /* CHECKBOX */

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "task-checkbox";

        checkbox.checked = task.completed;

        checkbox.setAttribute(
            "aria-label",
            "Mark " + task.text + " as completed"
        );


        /* TASK TEXT */

        const taskText = document.createElement("span");

        taskText.className = "task-text";

        taskText.textContent = task.text;


        taskDetails.append(
            checkbox,
            taskText
        );


        /* TASK ACTIONS */

        const taskActions = document.createElement("div");

        taskActions.className = "task-actions";


        /* STATUS */

        const taskStatus = document.createElement("span");

        taskStatus.className = "task-status";

        taskStatus.textContent = task.completed
            ? "Completed"
            : "Pending";

           


        /* DELETE BUTTON */

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.setAttribute(
            "aria-label",
            "Delete task " + task.text
        );



        /* ADD ELEMENTS */

        taskActions.append(
            taskStatus,
            deleteButton
        );

        taskItem.append(
            taskDetails,
            taskActions
        );

        taskList.appendChild(taskItem);
      


        /* 
           6. MARK TASK AS COMPLETED
        */

       checkbox.addEventListener("change", function () {

    task.completed = checkbox.checked;

    saveTasks();

    renderTasks();

    updateDashboard();

});


        /* 
           7. DELETE TASK
         */

        deleteButton.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (!confirmDelete) {

                return;

            }

            tasks = tasks.filter(function (item) {

                return item.id !== task.id;

            });

            renderTasks();

            updateDashboard();
            saveTasks();

        });

    });

}



  // 8. SEARCH TASKS


taskSearch.addEventListener("input", function () {

    renderTasks();

});



   //9. FILTER TASKS


taskFilter.addEventListener("change", function () {

    renderTasks();

});



   //10. UPDATE DASHBOARD STATISTICS


function updateDashboard() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function (task) {

        return task.completed;

    }).length;

    const pendingTasks = totalTasks - completedTasks;


    /* UPDATE COUNTERS */

    document.getElementById("total-tasks").textContent =
        totalTasks;

    document.getElementById("completed-tasks").textContent =
        completedTasks;

    document.getElementById("pending-tasks").textContent =
        pendingTasks;


    /* CALCULATE PROGRESS */

    let progressPercentage = 0;

    if (totalTasks > 0) {

        progressPercentage = Math.round(
            (completedTasks / totalTasks) * 100
        );

    }


    /* UPDATE PROGRESS BAR */

    const progressFill =
        document.getElementById("progress-fill");

    const progressPercentageText =
        document.getElementById("progress-percentage");

    const progressTrack =
        document.getElementById("progress-track");


    progressFill.style.width =
        progressPercentage + "%";

    progressPercentageText.textContent =
        progressPercentage + "%";

    progressTrack.setAttribute(
        "aria-valuenow",
        progressPercentage
    );

}


/* =========================================
   11. CONTACT FORM ELEMENTS
========================================= */

const contactForm =
    document.getElementById("contact-form");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const subjectInput =
    document.getElementById("subject");

const messageInput =
    document.getElementById("message");

const formSuccess =
    document.getElementById("form-success");


/* =========================================
   12. EMAIL VALIDATION FUNCTION
========================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


/* =========================================
   13. DISPLAY FORM ERRORS
========================================= */

function showError(input, errorId, message) {

    const errorElement =
        document.getElementById(errorId);

    errorElement.textContent = message;

    input.setAttribute("aria-invalid", "true");

}


/* =========================================
   14. CLEAR FORM ERRORS
========================================= */

function clearError(input, errorId) {

    const errorElement =
        document.getElementById(errorId);

    errorElement.textContent = "";

    input.setAttribute("aria-invalid", "false");

}


/* =========================================
   15. CONTACT FORM VALIDATION
========================================= */

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    /* GET FORM VALUES */

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const subject = subjectInput.value.trim();

    const message = messageInput.value.trim();


    /* CLEAR PREVIOUS ERRORS */

    formSuccess.textContent = "";

    clearError(nameInput, "name-error");

    clearError(emailInput, "email-error");

    clearError(subjectInput, "subject-error");

    clearError(messageInput, "message-error");


    let isFormValid = true;


    /* VALIDATE NAME */

    if (name === "") {

        showError(
            nameInput,
            "name-error",
            "Please enter your full name."
        );

        isFormValid = false;

    } else if (name.length < 3) {

        showError(
            nameInput,
            "name-error",
            "Name must contain at least 3 characters."
        );

        isFormValid = false;

    }


    /* VALIDATE EMAIL */

    if (email === "") {

        showError(
            emailInput,
            "email-error",
            "Please enter your email address."
        );

        isFormValid = false;

    } else if (!isValidEmail(email)) {

        showError(
            emailInput,
            "email-error",
            "Please enter a valid email address."
        );

        isFormValid = false;

    }


    /* VALIDATE SUBJECT */

    if (subject === "") {

        showError(
            subjectInput,
            "subject-error",
            "Please enter a subject."
        );

        isFormValid = false;

    }


    /* VALIDATE MESSAGE */

    if (message === "") {

        showError(
            messageInput,
            "message-error",
            "Please enter your message."
        );

        isFormValid = false;

    } else if (message.length < 10) {

        showError(
            messageInput,
            "message-error",
            "Message must contain at least 10 characters."
        );

        isFormValid = false;

    }


    /* STOP IF INVALID */

    if (!isFormValid) {

        const firstInvalidField =
            contactForm.querySelector('[aria-invalid="true"]');

        if (firstInvalidField) {

            firstInvalidField.focus();

        }

        return;

    }


    /* =========================================
       16. SUCCESS MESSAGE
    ========================================= */

    formSuccess.textContent =
        "✓ Your form has been validated successfully!";

    contactForm.reset();

    console.log("Validated Contact Form Details:", {

        name: name,

        email: email,

        subject: subject,

        message: message

    });

});


/* =========================================
   17. CLEAR ERRORS WHILE TYPING
========================================= */

nameInput.addEventListener("input", function () {

    clearError(nameInput, "name-error");

});

emailInput.addEventListener("input", function () {

    clearError(emailInput, "email-error");

});

subjectInput.addEventListener("input", function () {

    clearError(subjectInput, "subject-error");

});

messageInput.addEventListener("input", function () {

    clearError(messageInput, "message-error");

});


/* =========================================
   18. INITIALIZE APPLICATION
========================================= */

renderTasks();

updateDashboard();

console.log("TaskFlow application initialized successfully!");
