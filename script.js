 
let seconds = 0;
let isRunning = false;
let intervalId = null;

const stopwatchDisplay = document.getElementById("stopwatch");
const on = document.getElementById("on");
const reset = document.getElementById("reset");

function formatTime(sec) {
  const minutes = Math.floor(sec / 60);
  const seconds = sec % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

on.addEventListener("click", () => {
  if (!isRunning) {
    intervalId = setInterval(() => {
      seconds++;
      stopwatchDisplay.textContent = formatTime(seconds);
    }, 1000);
    on.textContent = "Stop";
    isRunning = true;
  } else {
    clearInterval(intervalId);
    on.textContent = "Start";
    isRunning = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  seconds = 0;
  stopwatchDisplay.textContent = "00:00";
  on.textContent = "Start";
  isRunning = false;
});