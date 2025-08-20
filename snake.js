const canvas = document.getElementById("spel");
const context = canvas.getContext("2d");

const scale = 20;
let snake = [{ x: 0, y: 0 }];
let direction = { x: 1, y: 0 };

let food = randomPosition();
let enemy = randomPosition();

let score = 0;
let highScore = 0;

// Rita ormen
function drawSnake() {
  context.fillStyle = "green";
  snake.forEach(part => {
    context.fillRect(part.x, part.y, scale, scale);
  });
}

// Rita mat
function drawFood() {
  context.fillStyle = "red";
  context.fillRect(food.x, food.y, scale, scale);
}

// Rita fiende
function drawEnemy() {
  context.fillStyle = "grey";
  context.fillRect(enemy.x, enemy.y, scale, scale);
}

// Slumpa position
function randomPosition() {
  return {
    x: Math.floor(Math.random() * (canvas.width / scale)) * scale,
    y: Math.floor(Math.random() * (canvas.height / scale)) * scale
  };
}

// Uppdatera ormen
function updateSnake() {
  const head = {
    x: snake[0].x + direction.x * scale,
    y: snake[0].y + direction.y * scale
  };

  // Game over om ormen träffar vägg
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    resetGame();
    return;
  }

  // Äta mat
  if (head.x === food.x && head.y === food.y) {
    snake.unshift(head); // ormen blir längre
    score++;
    if (score > highScore) highScore = score;
    document.getElementById("score").textContent =
      `Poäng: ${score} | Highscore: ${highScore}`;
    food = randomPosition();
    enemy = randomPosition();
  } else {
    snake.pop();
    snake.unshift(head);
  }

  // Krock med fiende
  if (head.x === enemy.x && head.y === enemy.y) {
    resetGame();
  }
}

// Starta om spelet
function resetGame() {
  alert("Spelet över! Din poäng: " + score);
  snake = [{ x: 0, y: 0 }];
  direction = { x: 1, y: 0 };
  score = 0;
  document.getElementById("score").textContent =
    `Poäng: ${score} | Highscore: ${highScore}`;
  food = randomPosition();
  enemy = randomPosition();
}

// Game loop
function gameLoop() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  updateSnake();
  drawSnake();
  drawFood();
  drawEnemy();
}

// Styrning
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction.y === 0) direction = { x: 0, y: -1 };
  if (e.key === "ArrowDown" && direction.y === 0) direction = { x: 0, y: 1 };
  if (e.key === "ArrowLeft" && direction.x === 0) direction = { x: -1, y: 0 };
  if (e.key === "ArrowRight" && direction.x === 0) direction = { x: 1, y: 0 };
});

setInterval(gameLoop, 200);
