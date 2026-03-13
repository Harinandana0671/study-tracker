let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let weeklyTasks = JSON.parse(localStorage.getItem("weekly")) || [];
let timerInterval;
let time = 1500;

displayTasks();
displayWeekly();
updateProgress();

// ADD TASK
function addTask(){
let task=document.getElementById("taskInput").value.trim();
let date=document.getElementById("taskDate").value;
if(task==="") return;

tasks.push({name:task,done:false,date:date});
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
updateProgress();
renderCalendar();
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log("Service Worker Registered"));
}
// DISPLAY TASKS
function displayTasks(){
let list=document.getElementById("taskList");
list.innerHTML="";
let today=new Date().toISOString().split("T")[0];

tasks.forEach((t,i)=>{
let li=document.createElement("li");
if(t.date && t.date<today && !t.done) li.classList.add("overdue");

li.innerHTML=`
<input type="checkbox" ${t.done?"checked":""} onchange="toggleTask(${i})">
<span ondblclick="editTask(${i})">${t.name} (${t.date||"No Date"})</span>
<button onclick="deleteTask(${i})">❌</button>
`;

list.appendChild(li);
});
}

// TOGGLE
function toggleTask(i){
tasks[i].done=!tasks[i].done;
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
updateProgress();
}

// DELETE
function deleteTask(i){
tasks.splice(i,1);
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
updateProgress();
}

// EDIT
function editTask(i){
let newTask=prompt("Edit Task",tasks[i].name);
if(newTask){
tasks[i].name=newTask;
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks();
}
}

// PROGRESS
function updateProgress(){
let completed=tasks.filter(t=>t.done).length;
let percent=tasks.length?(completed/tasks.length)*100:0;
document.getElementById("progressFill").style.width=percent+"%";
document.getElementById("countText").innerText=`Completed ${completed}/${tasks.length}`;
}

// WEEKLY
function addWeekly(){
let task=document.getElementById("weeklyTask").value;
if(task==="") return;
weeklyTasks.push(task);
localStorage.setItem("weekly",JSON.stringify(weeklyTasks));
displayWeekly();
}

function displayWeekly(){
let list=document.getElementById("weeklyList");
list.innerHTML="";
weeklyTasks.forEach(t=>{
let li=document.createElement("li");
li.innerText=t;
list.appendChild(li);
});
}

// TIMER
function startTimer(){
clearInterval(timerInterval);
timerInterval=setInterval(()=>{
let min=Math.floor(time/60);
let sec=time%60;
document.getElementById("time").innerText=`${min}:${sec<10?"0"+sec:sec}`;
time--;
if(time<0){
clearInterval(timerInterval);
document.getElementById("alarm").play();
alert("Pomodoro Complete!");
}
},1000);
}

function stopTimer(){clearInterval(timerInterval);}
function resetTimer(){clearInterval(timerInterval);time=1500;}

// COUNTDOWN
document.getElementById("examDate").addEventListener("change",function(){
let exam=new Date(this.value);
let now=new Date();
let diff=Math.floor((exam-now)/(1000*60*60*24));
document.getElementById("countdown").innerText=diff+" days left";
});

// QUOTES
let quotes=["Stay focused","Work hard","Dream big","Consistency wins"];
document.getElementById("quoteText").innerText=
quotes[Math.floor(Math.random()*quotes.length)];

// DARK MODE
function toggleDark(){document.body.classList.toggle("dark");}

// POPUP
setInterval(()=>{
let today=new Date().toISOString().split("T")[0];
tasks.forEach(t=>{
if(t.date===today && !t.done){
document.getElementById("popup").style.display="block";
setTimeout(()=>document.getElementById("popup").style.display="none",4000);
}
});
},5000);

// CALENDAR
function renderCalendar(){
let calendarEl=document.getElementById("calendar");
let calendar=new FullCalendar.Calendar(calendarEl,{
initialView:'dayGridMonth',
events:tasks.map(t=>({title:t.name,date:t.date}))
});
calendar.render();
}
renderCalendar();