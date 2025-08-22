// script.js

let timer;
let timeLeft = 25 * 60; // 25 minutes in seconds

function startTimer() {
  document.getElementById("timer-section").style.display = "block";
  updateDisplay();
  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("Time's up! Take a break.");
    } else {
      timeLeft--;
      updateDisplay();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timeLeft = 25 * 60;
  updateDisplay();
  document.getElementById("timer-section").style.display = "none";
}

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  document.getElementById("timer-display").textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector('a[href="#start"]').addEventListener("click", function (e) {
    e.preventDefault();
    startTimer();
  });
});
