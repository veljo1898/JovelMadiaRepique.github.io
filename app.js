/* =====================================================
   Productivity Dashboard PWA
   Part 1 - Utilities + DOM + Dashboard
===================================================== */

"use strict";

/* =====================================================
   Local Storage Helpers
===================================================== */

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function loadData(key, defaultValue) {
    try {
        const data = localStorage.getItem(key);
        return data !== null
            ? JSON.parse(data)
            : defaultValue;
    } catch (err) {
        console.error("Storage Error:", err);
        return defaultValue;
    }
}

/* =====================================================
   DOM Helper
===================================================== */

const $ = (id) => document.getElementById(id);

/* =====================================================
   Dashboard Elements
===================================================== */

const taskCountEl = $("taskCount");
const taskSearch = $("taskSearch");
const noteCountEl = $("noteCount");
const goalCountEl = $("goalCount");
const goalSearch = $("goalSearch");
const expenseTotalEl = $("expenseTotal");
const waterCountEl = $("waterCount");
const learningCountEl = $("learningCount");
const learningSearch = $("learningSearch");
const jobCountEl = $("jobCount");
const jobSearch = $("jobSearch");

/* =====================================================
   Clock Elements
===================================================== */

const clock = $("clock");
const date = $("date");
const greeting = $("greeting");
const themeToggle = $("themeToggle");


/* =====================================================
   Task Elements
===================================================== */

const taskInput = $("taskInput");
const addTaskBtn = $("addTaskBtn");
const taskList = $("taskList");

/* =====================================================
   Notes Elements
===================================================== */

const notesInput = $("notesInput");
const saveNotesBtn = $("saveNotesBtn");
const clearNotesBtn = $("clearNotesBtn");

/* =====================================================
   Goal Elements
===================================================== */

const goalInput = $("goalInput");
const addGoalBtn = $("addGoalBtn");
const goalList = $("goalList");

/* =====================================================
   Expense Elements
===================================================== */

const expenseName = $("expenseName");
const expenseAmount = $("expenseAmount");
const addExpenseBtn = $("addExpenseBtn");
const expenseList = $("expenseList");
const expenseTotalDisplay = $("expenseTotalDisplay");

/* =====================================================
   Water Elements
===================================================== */

const waterGoalInput = $("waterGoal");
const waterGoalDisplay = $("waterGoalDisplay");
const waterGlasses = $("waterGlasses");
const waterProgress = $("waterProgress");

const addWaterBtn = $("addWaterBtn");
const removeWaterBtn = $("removeWaterBtn");
const resetWaterBtn = $("resetWaterBtn");
const saveWaterGoalBtn = $("saveWaterGoalBtn");

/* =====================================================
   Learning Elements
===================================================== */

const learningInput = $("learningInput");
const addLearningBtn = $("addLearningBtn");
const learningList = $("learningList");

/* =====================================================
   Job Elements
===================================================== */

const companyInput = $("companyInput");
const positionInput = $("positionInput");
const statusInput = $("statusInput");
const addJobBtn = $("addJobBtn");
const jobTableBody =
    document.querySelector("#jobTable tbody");

/* =====================================================
   Backup Elements
===================================================== */

const backupBtn = $("backupBtn");
const restoreInput = $("restoreInput");

/* =====================================================
   Profile Elements
===================================================== */

const profileImage = $("profileImage");
const profileUpload = $("profileUpload");
const changePhotoBtn = $("changePhotoBtn");

const profileName = $("profileName");
const profileOccupation = $("profileOccupation");
const profileEmail = $("profileEmail");
const profileLocation = $("profileLocation");
const profileGoal = $("profileGoal");
const profileBio = $("profileBio");

const saveProfileBtn = $("saveProfileBtn");

const profileProgress = $("profileProgress");
const profilePercent = $("profilePercent");

/* =====================================================
   Achievement Elements
===================================================== */

const achievementList = $("achievementList");
/* =====================================================
   Application Data
===================================================== */

let tasks = loadData("tasks", []);
let goals = loadData("goals", []);
let expenses = loadData("expenses", []);
let learningItems = loadData("learningItems", []);
let jobs = loadData("jobs", []);

let waterGoal = loadData("waterGoal", 8);
let waterCount = loadData("waterCount", 0);

let darkMode = loadData("darkMode", false);
/* =====================================================
   Profile Data
===================================================== */

let profile = loadData("profile", {
    name: "",
    occupation: "",
    email: "",
    location: "",
    goal: "",
    bio: "",
    photo: ""
});
/* =====================================================
   Achievement Data
===================================================== */

let achievements = loadData("achievements", {
    firstTask: false,
    tenTasks: false,
    firstGoal: false,
    waterMaster: false,
    firstJob: false
});
/* =====================================================
   Dashboard Update
===================================================== */

function updateDashboard() {

    /* Tasks */

    if (taskCountEl) {

        const completed =
            tasks.filter(task => task.completed).length;

        taskCountEl.textContent =
            `${completed}/${tasks.length}`;

    }

    /* Notes */

    if (noteCountEl) {

        noteCountEl.textContent =
            notesInput && notesInput.value.trim()
                ? "1"
                : "0";

    }

    /* Goals */

    if (goalCountEl) {

        const completed =
            goals.filter(goal => goal.completed).length;

        goalCountEl.textContent =
            `${completed}/${goals.length}`;

    }

    /* Expenses */

    if (expenseTotalEl) {

        const total = expenses.reduce(
            (sum, expense) =>
                sum + Number(expense.amount || 0),
            0
        );

        expenseTotalEl.textContent =
            total.toFixed(2);

    }

    /* Water */

    if (waterCountEl) {

        const percent =
            waterGoal
                ? Math.round(
                    waterCount / waterGoal * 100
                )
                : 0;

        waterCountEl.textContent =
            `${waterCount}/${waterGoal} (${percent}%)`;

    }

    /* Learning */

    if (learningCountEl) {

        learningCountEl.textContent =
            learningItems.length;

    }

    /* Jobs */

    if (jobCountEl) {

        jobCountEl.textContent =
            jobs.length;

    }

}
/* =====================================================
   Profile
===================================================== */

function saveProfile() {

    profile.name = profileName.value;
    profile.occupation = profileOccupation.value;
    profile.email = profileEmail.value;
    profile.location = profileLocation.value;
    profile.goal = profileGoal.value;
    profile.bio = profileBio.value;

    saveData("profile", profile);

    updateProfileProgress();

     alert("Profile saved!");

}

function loadProfile() {

    if (!profileName) return;

    profileName.value = profile.name || "";
    profileOccupation.value = profile.occupation || "";
    profileEmail.value = profile.email || "";
    profileLocation.value = profile.location || "";
    profileGoal.value = profile.goal || "";
    profileBio.value = profile.bio || "";

    if (profile.photo) {

        profileImage.src = profile.photo;

    } else {

        profileImage.src = "icons/my-photo.png";

    }
updateProfileProgress();
}
/* =====================================================
   Profile Progress
===================================================== */

function updateProfileProgress() {

    const fields = [
        profileName.value.trim(),
        profileOccupation.value.trim(),
        profileEmail.value.trim(),
        profileLocation.value.trim(),
        profileGoal.value.trim(),
        profileBio.value.trim(),
        profile.photo
    ];

    const completed =
        fields.filter(field => field !== "").length;

    const percent = Math.round(
        (completed / fields.length) * 100
    );

    if (profileProgress) {
        profileProgress.value = percent;
    }

    if (profilePercent) {
        profilePercent.textContent = percent + "%";
    }

}
/* =====================================================
   Profile Events
===================================================== */

if (changePhotoBtn) {

    changePhotoBtn.addEventListener("click", () => {

        profileUpload.click();

    });

}

if (profileUpload) {

    profileUpload.addEventListener("change", (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function(event) {

            profile.photo = event.target.result;

            profileImage.src = profile.photo;

            saveData("profile", profile);

        };

        reader.readAsDataURL(file);

    });

}

if (saveProfileBtn) {

    saveProfileBtn.addEventListener(
        "click",
        saveProfile
    );

}

/* =====================================================
   Live Profile Progress
===================================================== */

[
    profileName,
    profileOccupation,
    profileEmail,
    profileLocation,
    profileGoal,
    profileBio
].forEach(input => {

    if (!input) return;

    input.addEventListener("input", () => {

        profile.name = profileName.value;
        profile.occupation = profileOccupation.value;
        profile.email = profileEmail.value;
        profile.location = profileLocation.value;
        profile.goal = profileGoal.value;
        profile.bio = profileBio.value;

        updateProfileProgress();

    });

});
/* =====================================================
   Achievements
===================================================== */

function renderAchievements() {

    if (!achievementList) return;

    achievementList.innerHTML = "";

    const list = [

        {
            unlocked: achievements.firstTask,
            title: "✅ First Task Completed"
        },

        {
            unlocked: achievements.tenTasks,
            title: "🏆 Complete 10 Tasks"
        },

        {
            unlocked: achievements.firstGoal,
            title: "🎯 First Goal Completed"
        },

        {
            unlocked: achievements.waterMaster,
            title: "💧 Drink Your Water Goal"
        },

        {
            unlocked: achievements.firstJob,
            title: "💼 First Job Added"
        }

    ];

    list.forEach(item => {

        const li = document.createElement("li");

        li.textContent =
            (item.unlocked ? "🟢 " : "🔒 ") +
            item.title;

        achievementList.appendChild(li);

    });

}
/* =====================================================
   Part 2 - Clock & Theme
===================================================== */

/* ---------- Clock ---------- */

function updateClock() {

    if (!clock || !date) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString();

    date.textContent = now.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

}

/* ---------- Greeting ---------- */

function updateGreeting() {

    if (!greeting) return;

    const hour = new Date().getHours();

    let message = "Welcome!";

    if (hour < 12) {
        message = "🌅 Good Morning!";
    }
    else if (hour < 18) {
        message = "☀️ Good Afternoon!";
    }
    else {
        message = "🌙 Good Evening!";
    }

    greeting.textContent = message;

}

/* ---------- Theme ---------- */

function applyTheme() {

    document.body.classList.toggle("dark", darkMode);

    if (themeToggle) {

        themeToggle.textContent = darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

    }

}

/* ---------- Toggle Theme ---------- */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        darkMode = !darkMode;

        saveData("darkMode", darkMode);

        applyTheme();

    });

}
/* =====================================================
   Part 3 - Task Manager
===================================================== */

/* ---------- Save ---------- */

function saveTasks() {
    saveData("tasks", tasks);
}

/* ---------- Render ---------- */

function renderTasks() {

    if (!taskList) return;

    taskList.innerHTML = "";

    const keyword = taskSearch
        ? taskSearch.value.toLowerCase()
        : "";

    tasks
        .filter(task =>
            task.text.toLowerCase().includes(keyword)
        )
        .forEach((task) => {

            const index = tasks.indexOf(task);

            const li = document.createElement("li");

            if (task.completed) {
                li.classList.add("completed");
            }

            const text = document.createElement("span");
            text.textContent = task.text;

            const actions = document.createElement("div");
            actions.className = "actions";

            const doneBtn = document.createElement("button");
            doneBtn.textContent =
                task.completed ? "Undo" : "Done";

            doneBtn.addEventListener("click", () => {
                tasks[index].completed = !tasks[index].completed;
                saveTasks();
                renderTasks();
                updateDashboard();
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
                updateDashboard();
            });

            actions.append(doneBtn, deleteBtn);
            li.append(text, actions);
            taskList.appendChild(li);
        });

}

/* ---------- Add ---------- */

function addTask() {

    if (!taskInput) return;

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({

        text: text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    renderTasks();

    updateDashboard();

}

/* ---------- Events ---------- */

if (addTaskBtn) {

    addTaskBtn.addEventListener(
        "click",
        addTask
    );

}

if (taskInput) {

    taskInput.addEventListener(
        "keydown",
        (e) => {

            if (e.key === "Enter") {

                addTask();

            }

        }
    );

}
if (taskSearch) {

    taskSearch.addEventListener(
        "input",
        renderTasks
    );

}
/* =====================================================
   Part 4 - Notes
===================================================== */

/* ---------- Load Notes ---------- */

function loadNotes() {

    if (!notesInput) return;

    notesInput.value = loadData("notes", "");

}

/* ---------- Save Notes ---------- */

function saveNotes() {

    if (!notesInput) return;

    saveData("notes", notesInput.value);

    updateDashboard();

}

/* ---------- Clear Notes ---------- */

function clearNotes() {

    if (!notesInput) return;

    if (!confirm("Clear all notes?")) return;

    notesInput.value = "";

    saveNotes();

}

/* ---------- Events ---------- */

if (notesInput) {

    notesInput.addEventListener("input", () => {

        saveNotes();

    });

}

if (saveNotesBtn) {

    saveNotesBtn.addEventListener("click", () => {

        saveNotes();

        alert("Notes saved!");

    });

}

if (clearNotesBtn) {

    clearNotesBtn.addEventListener("click", clearNotes);

}
/* =====================================================
   Part 5 - Goals
===================================================== */

/* ---------- Save Goals ---------- */

function saveGoals() {

    saveData("goals", goals);

}

/* ---------- Render Goals ---------- */

function renderGoals() {

    if (!goalList) return;

    goalList.innerHTML = "";

    const keyword = goalSearch
        ? goalSearch.value.toLowerCase()
        : "";

    goals
        .filter(goal =>
            goal.text.toLowerCase().includes(keyword)
        )
        .forEach((goal) => {

            const index = goals.indexOf(goal);

            const li = document.createElement("li");

            if (goal.completed) {
                li.classList.add("completed");
            }

            const text = document.createElement("span");
            text.textContent = goal.text;

            const actions = document.createElement("div");
            actions.className = "actions";

            // Done button
            const doneBtn = document.createElement("button");
            doneBtn.textContent =
                goal.completed ? "Undo" : "Done";

            doneBtn.addEventListener("click", () => {

                goals[index].completed =
                    !goals[index].completed;

                saveGoals();
                renderGoals();
                updateDashboard();

            });

            // Delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {

                goals.splice(index, 1);

                saveGoals();
                renderGoals();
                updateDashboard();

            });

            actions.append(doneBtn, deleteBtn);

            li.append(text, actions);

            goalList.appendChild(li);

        });

}
if (goalSearch) {
    goalSearch.addEventListener("input", renderGoals);
}
/* =====================================================
   Part 6 - Expense Tracker
===================================================== */

/* ---------- Save Expenses ---------- */

function saveExpenses() {

    saveData("expenses", expenses);

}

/* ---------- Get Total ---------- */

function getExpenseTotal() {

    return expenses.reduce((total, expense) => {

        return total + Number(expense.amount);

    }, 0);

}

/* ---------- Render Expenses ---------- */

function renderExpenses() {

    if (!expenseList) return;

    expenseList.innerHTML = "";

    expenses.forEach((expense, index) => {

        const li = document.createElement("li");

        const text = document.createElement("span");

        text.textContent =
            `${expense.name} - ₱${Number(expense.amount).toFixed(2)}`;

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {

            expenses.splice(index, 1);

            saveExpenses();

            renderExpenses();

            updateDashboard();

        });

        li.append(text, deleteBtn);

        expenseList.appendChild(li);

    });

    if (expenseTotalDisplay) {

        expenseTotalDisplay.textContent =
            getExpenseTotal().toFixed(2);

    }

}

/* ---------- Add Expense ---------- */

function addExpense() {

    if (!expenseName || !expenseAmount) return;

    const name = expenseName.value.trim();

    const amount = parseFloat(expenseAmount.value);

    if (name === "" || isNaN(amount) || amount <= 0) {

        alert("Please enter a valid expense.");

        return;

    }

    expenses.push({

        name,

        amount

    });

    expenseName.value = "";
    expenseAmount.value = "";

    saveExpenses();

    renderExpenses();

    updateDashboard();

}

/* ---------- Expense Events ---------- */

if (addExpenseBtn) {

    addExpenseBtn.addEventListener(
        "click",
        addExpense
    );

}

if (expenseAmount) {

    expenseAmount.addEventListener(
        "keydown",
        (e) => {

            if (e.key === "Enter") {

                addExpense();

            }

        }
    );

}
/* =====================================================
   Part 7 - Water Tracker
===================================================== */

/* ---------- Save Water ---------- */

function saveWater() {

    saveData("waterGoal", waterGoal);
    saveData("waterCount", waterCount);

}

/* ---------- Render Water ---------- */

function renderWater() {

    if (!waterGoalInput) return;

    waterGoalInput.value = waterGoal;

    if (waterGoalDisplay)
        waterGoalDisplay.textContent = waterGoal;

    if (waterGlasses)
        waterGlasses.textContent = waterCount;

    if (waterProgress) {

        waterProgress.max = waterGoal;
        waterProgress.value = waterCount;

    }

    updateDashboard();

}

/* ---------- Save Goal ---------- */

function saveWaterGoal() {

    const value = parseInt(waterGoalInput.value);

    if (isNaN(value) || value < 1) {

        alert("Goal must be at least 1.");

        return;

    }

    waterGoal = value;

    if (waterCount > waterGoal) {
        waterCount = waterGoal;
    }

    saveWater();

    renderWater();

}

/* ---------- Add Water ---------- */

function addWater() {

    if (waterCount < waterGoal) {

        waterCount++;

        saveWater();

        renderWater();

    }

}

/* ---------- Remove Water ---------- */

function removeWater() {

    if (waterCount > 0) {

        waterCount--;

        saveWater();

        renderWater();

    }

}

/* ---------- Reset Water ---------- */

function resetWater() {

    waterCount = 0;

    saveWater();

    renderWater();

}

/* ---------- Events ---------- */

if (saveWaterGoalBtn) {

    saveWaterGoalBtn.addEventListener(
        "click",
        saveWaterGoal
    );

}

if (addWaterBtn) {

    addWaterBtn.addEventListener(
        "click",
        addWater
    );

}

if (removeWaterBtn) {

    removeWaterBtn.addEventListener(
        "click",
        removeWater
    );

}

if (resetWaterBtn) {

    resetWaterBtn.addEventListener(
        "click",
        resetWater
    );

}
/* =====================================================
   Part 8 - Learning Tracker
===================================================== */

/* ---------- Save Learning ---------- */

function saveLearning() {

    saveData("learningItems", learningItems);

}

/* ---------- Render Learning ---------- */
function renderLearning() {

    if (!learningList) return;

    learningList.innerHTML = "";

    const keyword = learningSearch
        ? learningSearch.value.toLowerCase()
        : "";

    learningItems
        .filter(item =>
            item.toLowerCase().includes(keyword)
        )
        .forEach((item) => {

            const index = learningItems.indexOf(item);

            const li = document.createElement("li");

            const text = document.createElement("span");
            text.textContent = item;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {

                learningItems.splice(index, 1);

                saveLearning();

                renderLearning();

                updateDashboard();

            });

            li.append(text, deleteBtn);

            learningList.appendChild(li);

        });

}

/* ---------- Add Learning ---------- */

function addLearning() {

    if (!learningInput) return;

    const text = learningInput.value.trim();

    if (text === "") return;

    learningItems.push(text);

    learningInput.value = "";

    saveLearning();

    renderLearning();

    updateDashboard();

}

/* ---------- Events ---------- */

if (addLearningBtn) {

    addLearningBtn.addEventListener(
        "click",
        addLearning
    );

}

if (learningInput) {

    learningInput.addEventListener(
        "keydown",
        (e) => {

            if (e.key === "Enter") {

                addLearning();

            }

        }
    );

}
if (learningSearch) {
    learningSearch.addEventListener("input", renderLearning);
}
/* =====================================================
   Part 9 - Job Tracker
===================================================== */

/* ---------- Save Jobs ---------- */

function saveJobs() {

    saveData("jobs", jobs);

}

/* ---------- Render Jobs ---------- */

function renderJobs() {

    if (!jobTableBody) return;

    jobTableBody.innerHTML = "";

    const keyword = jobSearch
        ? jobSearch.value.toLowerCase()
        : "";

    jobs
        .filter(job =>
            job.company.toLowerCase().includes(keyword) ||
            job.position.toLowerCase().includes(keyword)
        )
        .forEach((job) => {

            const index = jobs.indexOf(job);

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${job.company}</td>
                <td>${job.position}</td>
                <td>
                    <span class="status ${job.status.toLowerCase()}">
                        ${job.status}
                    </span>
                </td>
                <td></td>
            `;

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", () => {

                jobs.splice(index, 1);

                saveJobs();

                renderJobs();

                updateDashboard();

            });

            row.cells[3].appendChild(deleteBtn);

            jobTableBody.appendChild(row);

        });

}
/* ---------- Add Job ---------- */

function addJob() {

    if (
        !companyInput ||
        !positionInput ||
        !statusInput
    ) return;

    const company = companyInput.value.trim();
    const position = positionInput.value.trim();
    const status = statusInput.value;

    if (company === "" || position === "") {

        alert("Please complete all fields.");

        return;

    }

    jobs.push({

        company,
        position,
        status

    });

    companyInput.value = "";
    positionInput.value = "";
    statusInput.value = "Applied";

    saveJobs();

    renderJobs();

    updateDashboard();

}

/* ---------- Events ---------- */

if (addJobBtn) {

    addJobBtn.addEventListener(
        "click",
        addJob
    );

}

if (positionInput) {

    positionInput.addEventListener(
        "keydown",
        (e) => {

            if (e.key === "Enter") {

                addJob();

            }

        }
    );

}
if (jobSearch) {
    jobSearch.addEventListener("input", renderJobs);
}
/* =====================================================
   Part 10 - Backup & Restore
===================================================== */

/* ---------- Backup ---------- */

function backupData() {

    const data = {

        tasks,
        goals,
        expenses,
        learningItems,
        jobs,

        notes: notesInput ? notesInput.value : "",

        waterGoal,
        waterCount,

        darkMode

    };

    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "productivity-dashboard-backup.json";

    a.click();

    URL.revokeObjectURL(url);

}

/* ---------- Restore ---------- */

function restoreData(event) {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {

        try {

            const data = JSON.parse(e.target.result);

            tasks = data.tasks || [];
            goals = data.goals || [];
            expenses = data.expenses || [];
            learningItems = data.learningItems || [];
            jobs = data.jobs || [];

            waterGoal = data.waterGoal || 8;
            waterCount = data.waterCount || 0;

            darkMode = data.darkMode || false;

            if (notesInput) {
                notesInput.value = data.notes || "";
            }

            saveData("tasks", tasks);
            saveData("goals", goals);
            saveData("expenses", expenses);
            saveData("learningItems", learningItems);
            saveData("jobs", jobs);
            saveData("notes", notesInput.value);
            saveData("waterGoal", waterGoal);
            saveData("waterCount", waterCount);
            saveData("darkMode", darkMode);

            renderTasks();
            renderGoals();
            renderExpenses();
            renderWater();
            renderLearning();
            renderJobs();

            applyTheme();
            updateDashboard();

            alert("Backup restored successfully!");

        }

        catch {
            alert("Invalid backup file.");

        }

    };

    reader.readAsText(file);

}

/* ---------- Events ---------- */

if (backupBtn) {

    backupBtn.addEventListener(
        "click",
        backupData
    );

}

if (restoreInput) {

    restoreInput.addEventListener(
        "change",
        restoreData
    );

}

document.addEventListener("DOMContentLoaded", () => {

    loadNotes();
    loadProfile();

    renderTasks();
    renderGoals();
    renderExpenses();
    renderWater();
    renderLearning();
    renderJobs();

    updateClock();
    updateGreeting();
    applyTheme();
    updateDashboard();

    setInterval(updateClock, 1000);

});