here/* ==========================================
   PERSONAL HUB V4
   APP.JS
========================================== */

/* ==========================
   APP DATA
========================== */

let tasks = [];
let expenses = [];
let goals = [];

let water = 0;

let timer;
let timerRunning = false;
let timeLeft = 25 * 60;

/* ==========================
   LIVE DATE
========================== */

function updateDate(){

    const today = new Date();

    document.getElementById("date").textContent =
        today.toLocaleDateString("en-US",{

            weekday:"long",

            year:"numeric",

            month:"long",

            day:"numeric"

        });

}

/* ==========================
   LIVE CLOCK
========================== */

function updateClock(){

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

}

/* ==========================
   GREETING
========================== */

function updateGreeting(){

    const hour = new Date().getHours();

    let greeting = "";

    if(hour < 12){

        greeting = "Good Morning";

    }else if(hour < 18){

        greeting = "Good Afternoon";

    }else{

        greeting = "Good Evening";

    }

    document.getElementById("welcomeTitle").textContent =
        `${greeting}, Jhovel 👋`;

}

/* ==========================
   DARK MODE
========================== */

function toggleDarkMode(){

    document.body.classList.toggle("dark");

    localStorage.setItem(

        "darkMode",

        document.body.classList.contains("dark")

    );

}

function loadDarkMode(){

    if(localStorage.getItem("darkMode")==="true"){

        document.body.classList.add("dark");

    }

}

/* ==========================
   SMOOTH SCROLL
========================== */

function scrollToSection(id){

    document
        .getElementById(id)
        .scrollIntoView({

            behavior:"smooth"

        });

}
/* ==========================================
   TO-DO LIST
========================================== */

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function loadTasks(){

    const saved =
        localStorage.getItem("tasks");

    if(saved){

        tasks = JSON.parse(saved);

    }

    renderTasks();

}

function addTask(){

    const input =
        document.getElementById("taskInput");

    const text =
        input.value.trim();

    if(text === "") return;

    tasks.push({

        text:text,

        completed:false

    });

    input.value="";

    saveTasks();

    renderTasks();

}

function renderTasks(){

    const list =
        document.getElementById("taskList");

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        const li =
            document.createElement("li");

        if(task.completed){

            li.classList.add("completed");

        }

        li.innerHTML=`

            <span>${task.text}</span>

            <div>

                <button
                    class="complete-btn"
                    onclick="toggleTask(${index})">

                    ✅

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${index})">

                    🗑

                </button>

            </div>

        `;

        list.appendChild(li);

    });

    updateTaskSummary();

}

function toggleTask(index){

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    renderTasks();

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();

}

function searchTask(){

    const keyword =
        document.getElementById("searchTask")
        .value
        .toLowerCase();

    const items =
        document.querySelectorAll("#taskList li");

    items.forEach(item=>{

        item.style.display =
            item.textContent
                .toLowerCase()
                .includes(keyword)

            ? "flex"

            : "none";

    });

}

function updateTaskSummary(){

    const count =
        tasks.filter(task=>!task.completed)
        .length;

    document.getElementById("taskCount")
        .textContent = count;

}
/* ==========================================
   NOTES
========================================== */

function saveNotes(){

    const notes =
        document.getElementById("notesArea").value;

    localStorage.setItem("notes", notes);

}

function loadNotes(){

    const notes =
        localStorage.getItem("notes");

    if(notes){

        document.getElementById("notesArea").value = notes;

    }

}

/* ==========================================
   WATER TRACKER
========================================== */

function addWater(){

    if(water < 8){

        water++;

        updateWater();

    }

}

function resetWater(){

    water = 0;

    updateWater();

}

function updateWater(){

    document.getElementById("waterCount").textContent =
        `${water} / 8 Glasses`;

    document.getElementById("waterSummary").textContent =
        `${water} 🥛`;

    localStorage.setItem("water", water);

}

function loadWater(){

    const saved =
        localStorage.getItem("water");

    water = saved ? Number(saved) : 0;

    updateWater();

}

/* ==========================================
   MEDICINE TRACKER
========================================== */

function updateMedicine(){

    const taken =
        document.getElementById("medicineCheck").checked;

    document.getElementById("medicineStatus").textContent =
        taken ? "✅ Taken Today" : "❌ Not Taken Yet";

    document.getElementById("medicineSummary").textContent =
        taken ? "✅" : "❌";

    localStorage.setItem("medicine", taken);

}

function loadMedicine(){

    const taken =
        localStorage.getItem("medicine") === "true";

    document.getElementById("medicineCheck").checked = taken;

    updateMedicine();

}

/* ==========================================
   HABIT TRACKER
========================================== */

function updateHabits(){

    const habits =
        document.querySelectorAll(".habit");

    let completed = 0;

    habits.forEach((habit,index)=>{

        if(habit.checked){

            completed++;

        }

        localStorage.setItem(
            "habit"+index,
            habit.checked
        );

    });

    document.getElementById("habitSummary").textContent =
        `${completed}/${habits.length}`;

}

function loadHabits(){

    const habits =
        document.querySelectorAll(".habit");

    habits.forEach((habit,index)=>{

        habit.checked =
            localStorage.getItem("habit"+index) === "true";

        habit.addEventListener(
            "change",
            updateHabits
        );

    });

    updateHabits();

}
/* ==========================================
   EXPENSE TRACKER
========================================== */

function saveExpenses(){

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}

function loadExpenses(){

    const saved =
        localStorage.getItem("expenses");

    if(saved){

        expenses = JSON.parse(saved);

    }

    renderExpenses();

}

function addExpense(){

    const name =
        document.getElementById("expenseName");

    const amount =
        document.getElementById("expenseAmount");

    if(
        name.value.trim()==="" ||
        amount.value===""
    ) return;

    expenses.push({

        name:name.value,

        amount:Number(amount.value)

    });

    name.value="";

    amount.value="";

    saveExpenses();

    renderExpenses();

}

function renderExpenses(){

    const list =
        document.getElementById("expenseList");

    list.innerHTML="";

    let total = 0;

    expenses.forEach((expense,index)=>{

        total += expense.amount;

        const li =
            document.createElement("li");

        li.innerHTML = `
            <span>
                ${expense.name}
            </span>

            <span>
                ₱${expense.amount.toFixed(2)}

                <button
                onclick="deleteExpense(${index})">

                🗑

                </button>

            </span>
        `;

        list.appendChild(li);

    });

    document.getElementById(
        "expenseTotal"
    ).textContent =
        "₱" + total.toFixed(2);

}

function deleteExpense(index){

    expenses.splice(index,1);

    saveExpenses();

    renderExpenses();

}
/* ==========================================
   POMODORO TIMER
========================================== */

function updateTimerDisplay(){

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;

    document.getElementById("timer").textContent =

        `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

}

function startTimer(){

    if(timerRunning) return;

    timerRunning = true;

    timer = setInterval(()=>{

        if(timeLeft > 0){

            timeLeft--;

            updateTimerDisplay();

        }else{

            clearInterval(timer);

            timerRunning = false;

            alert("🎉 Pomodoro completed
            /* ==========================================
   GOAL TRACKER
========================================== */

function saveGoals(){

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

}

function loadGoals(){

    const saved =
        localStorage.getItem("goals");

    if(saved){

        goals = JSON.parse(saved);

    }

    renderGoals();

}

function addGoal(){

    const input =
        document.getElementById("goalInput");

    const text =
        input.value.trim();

    if(text === "") return;

    goals.push({

        text:text,

        completed:false

    });

    input.value="";

    saveGoals();

    renderGoals();

}

function renderGoals(){

    const list =
        document.getElementById("goalList");

    list.innerHTML="";

    goals.forEach((goal,index)=>{

        const li =
            document.createElement("li");

        if(goal.completed){

            li.classList.add("completed");

        }

        li.innerHTML = `

            <span>${goal.text}</span>

            <div>

                <button
                    class="complete-btn"
                    onclick="toggleGoal(${index})">

                    ✅

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteGoal(${index})">

                    🗑

                </button>

            </div>

        `;

        list.appendChild(li);

    });

    updateGoalStats();

}

function toggleGoal(index){

    goals[index].completed =
        !goals[index].completed;

    saveGoals();

    renderGoals();

}

function deleteGoal(index){

    goals.splice(index,1);

    saveGoals();

    renderGoals();

}

function updateGoalStats(){

    const completed =
        goals.filter(goal=>goal.completed).length;

    document.getElementById(
        "goalStats"
    ).textContent =

        `${completed}/${goals.length} Goals Completed`;

}
/* ==========================================
   CALENDAR
========================================== */

function loadCalendar(){

    const container =
        document.getElementById("calendarContainer");

    const title =
        document.getElementById("monthYear");

    if(!container || !title) return;

    container.innerHTML = "";

    const today = new Date();

    const year = today.getFullYear();

    const month = today.getMonth();

    title.textContent =
        today.toLocaleString("default",{
            month:"long",
            year:"numeric"
        });

    const days =
        new Date(year, month + 1, 0).getDate();

    for(let i = 1; i <= days; i++){

        const day =
            document.createElement("div");

        day.className = "calendar-day";

        day.textContent = i;

        if(i === today.getDate()){

            day.style.background = "#2563eb";

            day.style.color = "#fff";

        }

        container.appendChild(day);

    }

}

/* ==========================================
   WEATHER (Demo)
========================================== */

function getWeather(){

    const temp =
        document.getElementById("temperature");

    const status =
        document.getElementById("weatherStatus");

    temp.textContent = "30°C";

    status.textContent =
        "Sunny ☀️";

}
/* ==========================================
   SETTINGS
========================================== */

function saveSettings(){

    const userName =
        document.getElementById("userName").value.trim();

    const themeColor =
        document.getElementById("themeColor").value;

    if(userName !== ""){

        localStorage.setItem("userName", userName);

        const hour = new Date().getHours();

        let greeting = "Good Evening";

        if(hour < 12){
            greeting = "Good Morning";
        }else if(hour < 18){
            greeting = "Good Afternoon";
        }

        document.getElementById("welcomeTitle").textContent =
            `${greeting}, ${userName} 👋`;

    }

    localStorage.setItem(
        "themeColor",
        themeColor
    );

    document.documentElement.style.setProperty(
        "--primary-color",
        themeColor
    );

    alert("✅ Settings Saved!");

}

function loadSettings(){

    const savedName =
        localStorage.getItem("userName");

    const savedColor =
        localStorage.getItem("themeColor");

    if(savedName){

        document.getElementById("userName").value =
           
/* ==========================
   START APP
========================== */

document.addEventListener("DOMContentLoaded",()=>{

    updateDate();

    updateClock();

    updateGreeting();

    loadDarkMode();

loadTasks();

loadNotes();

loadWater();

loadMedicine();

loadHabits();

loadExpenses();

updateTimerDisplay();

loadDarkMode();

loadTasks();

loadNotes();

loadWater();

loadMedicine();

loadHabits();

loadExpenses();

loadGoals();

loadCalendar();

getWeather();

loadSettings();

updateDashboard();

updateTimerDisplay();
    document
        .getElementById("themeBtn")
        .addEventListener(
            "click",
            toggleDarkMode
        );

document
    .getElementById("notesArea")
    .addEventListener(
        "input",
        saveNotes
    );

document
    .getElementById("medicineCheck")
    .addEventListener(
        "change",
        updateMedicine
    );
});
