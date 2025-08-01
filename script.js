let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let lapCounter = 1;

function timeToString(time) {
  let diffInHrs = time / 3600000;
  let hh = Math.floor(diffInHrs);

  let diffInMin = (diffInHrs - hh) * 60;
  let mm = Math.floor(diffInMin);

  let diffInSec = (diffInMin - mm) * 60;
  let ss = Math.floor(diffInSec);

  let diffInMs = (diffInSec - ss) * 100;
  let ms = Math.floor(diffInMs);

  let formatted =
    `${hh.toString().padStart(2, "0")}:` +
    `${mm.toString().padStart(2, "0")}:` +
    `${ss.toString().padStart(2, "0")}.` +
    `${ms.toString().padStart(2, "0")}`;

  return formatted;
}

function print(txt) {
  document.getElementById("display").innerHTML = txt;
}

function startStopwatch() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    print(timeToString(elapsedTime));
  }, 10);
}

function pauseStopwatch() {
  clearInterval(timerInterval);
}

function resetStopwatch() {
  clearInterval(timerInterval);
  print("00:00:00.00");
  elapsedTime = 0;
  document.getElementById("laps").innerHTML = "";
  lapCounter = 1;
}

function recordLap() {
  if (elapsedTime === 0) return;
  const lapTime = timeToString(elapsedTime);
  const li = document.createElement("li");
  li.innerText = `Lap ${lapCounter++}: ${lapTime}`;
  document.getElementById("laps").appendChild(li);
}
