console.log("NEXORA AI Loaded");

/* STOPWATCH */

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateDisplay(){

let h =
hours < 10 ? "0" + hours : hours;

let m =
minutes < 10 ? "0" + minutes : minutes;

let s =
seconds < 10 ? "0" + seconds : seconds;

const display =
document.getElementById("display");

if(display){

display.innerText =
`${h}:${m}:${s}`;

}

}

function stopwatch(){

seconds++;

if(seconds == 60){

seconds = 0;
minutes++;
}

if(minutes == 60){

minutes = 0;
hours++;
}

updateDisplay();
}

function startTimer(){

if(timer !== null){
return;
}

timer = setInterval(stopwatch,1000);
}

function pauseTimer(){

clearInterval(timer);
timer = null;
}

function resetTimer(){

clearInterval(timer);

timer = null;

seconds = 0;
minutes = 0;
hours = 0;

updateDisplay();
}

/* POMODORO */

let pomodoroTime = 1500;

let pomodoroInterval;

function startPomodoro(){

pomodoroInterval = setInterval(()=>{

if(pomodoroTime > 0){

pomodoroTime--;

let minutes =
Math.floor(pomodoroTime / 60);

let seconds =
pomodoroTime % 60;

document.getElementById("pomodoroDisplay")
.innerText =
`${minutes}:${seconds < 10 ? "0"+seconds : seconds}`;

}

},1000);

}

function resetPomodoro(){

clearInterval(pomodoroInterval);

pomodoroTime = 1500;

document.getElementById("pomodoroDisplay")
.innerText = "25:00";

}

/* FEATURE CARD EFFECT */

document.querySelectorAll(".feature-card")
.forEach((card)=>{

card.addEventListener("mousemove",(e)=>{

const x = e.offsetX;
const y = e.offsetY;

card.style.background =
`radial-gradient(circle at ${x}px ${y}px,
rgba(0,255,255,0.2),
rgba(255,255,255,0.05))`;

});

card.addEventListener("mouseleave",()=>{

card.style.background =
"rgba(255,255,255,0.05)";

});

});