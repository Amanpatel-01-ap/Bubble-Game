let hitnum = 0;
let score = 0;
let timer = 60;
let timeint = null;

document.querySelector("#startBtn").addEventListener("click", restartGame);

// Create bubbles
function makebubble() {
  let clutter = "";
  for (let i = 0; i <= 132; i++) {
    let rn = Math.floor(Math.random() * 10) + 1;
    clutter += `<div class="bubble">${rn}</div>`;
  }
  document.querySelector("#pbtm").innerHTML = clutter;
}

// Pick a new target number
function getnewhit() {
  hitnum = Math.floor(Math.random() * 10) + 1;
  document.querySelector(".hitval").textContent = hitnum;
}

// Increase score
function increaseScore() {
  score += 10;
  document.querySelector("#scoreval").textContent = score;
}

// Countdown timer
function countdown() {
  clearInterval(timeint); // stop multiple timers
  timeint = setInterval(() => {
    if (timer > 0) {
      timer--;
      document.querySelector("#timevalue").textContent = timer;
    } else {
      clearInterval(timeint);
      gameOver();
    }
  }, 1000);
}

// Game over screen
function gameOver() {
  document.querySelector(
    "#pbtm"
  ).innerHTML = `<h1>Game Over</h1><h2>Your Score: ${score}</h2>
  <button onclick="restartGame()">Restart Game</button>`;
  document.querySelector("#startBtn").style.display = "block";
}

// Restart game
function restartGame() {
  score = 0;
  timer = 60;
  document.querySelector("#scoreval").textContent = score;
  document.querySelector("#timevalue").textContent = timer;

  document.querySelector("#startBtn").style.display = "none"; // hide start button when game runs

  getnewhit();
  makebubble();
  countdown();
}

// When a bubble is clicked
document.querySelector("#pbtm").addEventListener("click", function (dets) {
  let clickednumber = Number(dets.target.textContent);
  if (!isNaN(clickednumber) && clickednumber === hitnum) {
    increaseScore();
    getnewhit();
    makebubble();
  }
});

