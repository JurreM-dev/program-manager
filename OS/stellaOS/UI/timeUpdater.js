const timePlace = document.getElementById("timePlace");

function updateTime() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  timePlace.innerText = time;
}

setInterval(updateTime, 1000);