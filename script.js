/* ==========================================
   PERSONAL HUB
   APP.JS
   PART 1 - CORE SYSTEM
========================================== */

/* ==========================
   APP DATA
========================== */

let tasks = [];
let expenses = [];
let goals = [];

let water = 0;

let darkMode = false;


/* ==========================
   LIVE CLOCK
========================== */

function updateClock(){

    const now = new Date();

    const clock = document.getElementById("clock");

    if(!clock) return;

    clock.textContent =
        now.toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit",
            second:"2-digit"
        });

}


/* ==========================
   LIVE DATE
========================== */

function updateDate(){

    const now = new Date();

    const date = document.getElementById("date");

    if(!date) return;

    date.textContent =
        now.toLocaleDateString("en-US",{

            weekday:"long",

            year:"numeric",

            month:"long",

            day:"numeric"

        });

}


/* ==========================
   GREETING
========================== */

function updateGreeting(){

    const hour = new Date().getHours();

    const greeting =
        document.getElementById("greeting");

    if(!greeting) return;

    let message = "";

    if(hour < 12){

        message = "Good Morning";

    }

    else if(hour < 18){

        message = "Good Afternoon";

    }

    else{

        message = "Good Evening";

    }

    greeting.textContent =
        `${message}, Jovel 👋`;

}


/* ==========================
   DARK MODE
========================== */

function toggleDarkMode(){

    document.body.classList.toggle("dark");

    darkMode =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "darkMode",
        darkMode
    );

}


function loadDarkMode(){

    const saved =
        localStorage.getItem("darkMode");

    if(saved === "true"){

        document.body.classList.add("dark");

        darkMode = true;

    }

}


/* ==========================
   SMOOTH SCROLL
========================== */

function scrollToSection(id){

    const section =
        document.getElementById(id);

    if(section){

        section.scrollIntoView({

            behavior:"smooth"

        });

    }

}
/* ==========================================
   PART 2 - TO-DO LIST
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

    updateTaskCount();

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

function updateTaskCount(){

    const count =
        tasks.filter(task=>!task.completed)
        .length;

    document.getElementById("taskCount")
        .textContent = count;

}
/* ==========================================
   PART 3 - NOTES & HEALTH
========================================== */

/* ==========================
   NOTES
========================== */

function loadNotes(){

    const notes =
        localStorage.getItem("notes");

    if(notes){

        document.getElementById("notesArea").value =
            notes;

    }

}

function saveNotes(){

    localStorage.setItem(

        "notes",

        document.getElementById(
            "notesArea"
        ).value

    );

}


/* ==========================
   WATER TRACKER
========================== */

function loadWater(){

    const saved =
        localStorage.getItem("water");

    water = saved ? Number(saved) : 0;

    updateWater();

}

function addWater(){

    if(water < 8){

        water++;

        localStorage.setItem(
            "water",
            water
        );

        updateWater();

    }

}

function updateWater(){

    document.getElementById(
        "waterGlass"
    ).textContent =
        water + " / 8";

    document.getElementById(
        "waterCount"
    ).textContent =
        water + "/8";

}


/* ==========================
   MEDICINE
========================== */

function loadMedicine(){

    const taken =
        localStorage.getItem("medicine")
        === "true";

    const check =
        document.getElementById(
            "medicineCheck"
        );

    check.checked = taken;

    updateMedicine();

}

function updateMedicine(){

    const taken =
        document.getElementById(
            "medicineCheck"
        ).checked;

    localStorage.setItem(
        "medicine",
        taken
    );

    document.getElementById(
        "medicineStatus"
    ).textContent =
        taken ? "✅" : "❌";

}


/* ==========================
   HABITS
========================== */

function loadHabits(){

    const habits =
        document.querySelectorAll(
            ".habit"
        );

    habits.forEach((habit,index)=>{

        const saved =
            localStorage.getItem(
                "habit"+index
            )==="true";

        habit.checked = saved;

        habit.addEventListener(

            "change",

            ()=>{

                localStorage.setItem(

                    "habit"+index,

                    habit.checked

                );

            }

        );

    });

}
/* ==========================================
   PART 4 - EXPENSE TRACKER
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

    const expenseName =
        name.value.trim();

    const expenseAmount =
        parseFloat(amount.value);

    if(expenseName === "" || isNaN(expenseAmount)){

        alert("Please enter a valid expense.");

        return;

    }

    expenses.push({

        name:expenseName,

        amount:expenseAmount

    });

    name.value = "";

    amount.value = "";

    saveExpenses();

    renderExpenses();

}

function renderExpenses(){

    const list =
        document.getElementById("expenseList");

    const total =
        document.getElementById("expenseTotal");

    list.innerHTML = "";

    let sum = 0;

    expenses.forEach((expense,index)=>{

        sum += expense.amount;

        const li =
            document.createElement("li");

        li.innerHTML = `

            <span>
                ${expense.name}
                - ₱${expense.amount.toFixed(2)}
            </span>

            <button
                class="delete-btn"
                onclick="deleteExpense(${index})">
                🗑
            </button>

        `;

        list.appendChild(li);

    });

    total.textContent =
        sum.toFixed(2);

}

function deleteExpense(index){

    expenses.splice(index,1);

    saveExpenses();

    renderExpenses();

}
/* ==========================================
   PART 5 - POMODORO TIMER
========================================== */

let timer;
let timeLeft = 25 * 60;
let timerRunning = false;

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

            alert("🎉 Pomodoro Completed!");

        }

    },1000);

}

function pauseTimer(){

    clearInterval(timer);

    timerRunning = false;

}

function resetTimer(){

    clearInterval(timer);

    timerRunning = false;

    timeLeft = 25 * 60;

    updateTimerDisplay();

}
/* ==========================================
   PART 6 - GOAL TRACKER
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

    input.value = "";

    saveGoals();

    renderGoals();

}

function renderGoals(){

    const list =
        document.getElementById("goalList");

    list.innerHTML = "";

    let completed = 0;

    goals.forEach((goal,index)=>{

        if(goal.completed){

            completed++;

        }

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

    const stats =
        document.getElementById("goalStats");

    if(stats){

        stats.textContent =
            `${completed}/${goals.length} Goals Completed`;

    }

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
/* ==========================================
   PART 7 - CALENDAR
========================================== */

let currentDate = new Date();

function loadCalendar(){

    const calendar =
        document.getElementById("calendarContainer");

    if(!calendar) return;

    calendar.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay =
        new Date(year, month, 1).getDay();

    const totalDays =
        new Date(year, month + 1, 0).getDate();

    const monthNames = [

        "January","February","March",
        "April","May","June",
        "July","August","September",
        "October","November","December"

    ];

    const title =
        document.getElementById("monthYear");

    if(title){

        title.textContent =
            `${monthNames[month]} ${year}`;

    }

    for(let i = 0; i < firstDay; i++){

        const empty =
            document.createElement("div");

        calendar.appendChild(empty);

    }

    for(let day = 1; day <= totalDays; day++){

        const cell =
            document.createElement("div");

        cell.className = "calendar-day";

        cell.textContent = day;

        cell.onclick = () => {

            const dateKey =
                `${year}-${month + 1}-${day}`;

            const event =
                localStorage.getItem(dateKey);

            const text =
                prompt(
                    "Event for " + dateKey,
                    event || ""
                );

            if(text !== null){

                localStorage.setItem(
                    dateKey,
                    text
                );

            }

        };

        calendar.appendChild(cell);

    }

}
/* ==========================================
   PART 8 - DASHBOARD & FINAL FUNCTIONS
========================================== */

function updateDashboard(){

    // Tasks
    const taskCount = document.getElementById("taskCount");
    if(taskCount){
        taskCount.textContent =
            tasks.filter(task => !task.completed).length;
    }

    // Water
    const waterSummary = document.getElementById("waterSummary");
    if(waterSummary){
        waterSummary.textContent = water + " 🥛";
    }

    // Medicine
    const medicineSummary = document.getElementById("medicineSummary");
    if(medicineSummary){
        medicineSummary.textContent =
            document.getElementById("medicineCheck").checked
            ? "✅"
            : "❌";
    }

    // Habits
    const habits =
        document.querySelectorAll(".habit");

    let completed = 0;

    habits.forEach(habit=>{
        if(habit.checked){
            completed++;
        }
    });

    const habitSummary =
        document.getElementById("habitSummary");

    if(habitSummary){
        habitSummary.textContent =
            `${completed}/${habits.length}`;
    }

}

/* ==========================================
   AUTO UPDATE DASHBOARD
========================================== */

setInterval(updateDashboard,1000);
/* ==========================
   START APP
========================== */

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
    loadGoals();
    loadCalendar();

    updateTimerDisplay();
    updateDashboard();

    setInterval(updateClock,1000);

    document
        .getElementById("themeBtn")
        ?.addEventListener(
            "click",
            toggleDarkMode
        );

    document
        .getElementById("notesArea")
        ?.addEventListener(
            "input",
            saveNotes
        );

    document
        .getElementById("medicineCheck")
        ?.addEventListener(
            "change",
            ()=>{
                updateMedicine();
                updateDashboard();
            }
        );

    document
        .querySelectorAll(".habit")
        .forEach(habit=>{

            habit.addEventListener(
                "change",
                updateDashboard
            );

        });

});
