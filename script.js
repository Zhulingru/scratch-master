// ----- Basic setup -----
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

// Tile settings (grid-based world)
const TILE_SIZE = 32;
const COLS = canvas.width / TILE_SIZE;
const ROWS = canvas.height / TILE_SIZE;

// Player starts near top-left
const player = {
  x: 1,
  y: 1,
  color: "#2d5bff",
};

// One collectible item (slime gel)
const slimeGel = {
  x: 10,
  y: 6,
  color: "#7cff8f",
  collected: false,
};

let score = 0;

// ----- Drawing -----
function drawGrid() {
  // Checker pattern to make a simple tile map
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const isEven = (row + col) % 2 === 0;
      ctx.fillStyle = isEven ? "#70b570" : "#67aa67";
      ctx.fillRect(col * TILE_SIZE, row * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }
  }
}

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x * TILE_SIZE + 4, player.y * TILE_SIZE + 4, TILE_SIZE - 8, TILE_SIZE - 8);
}

function drawSlimeGel() {
  if (slimeGel.collected) return;
  ctx.fillStyle = slimeGel.color;
  ctx.fillRect(slimeGel.x * TILE_SIZE + 8, slimeGel.y * TILE_SIZE + 8, TILE_SIZE - 16, TILE_SIZE - 16);
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid();
  drawSlimeGel();
  drawPlayer();
}

// ----- Game logic -----
function tryCollectItem() {
  // If player reaches the same tile as slime gel, collect it
  if (!slimeGel.collected && player.x === slimeGel.x && player.y === slimeGel.y) {
    slimeGel.collected = true;
    score += 1;
    scoreEl.textContent = score;
  }
}

function movePlayer(dx, dy) {
  const nextX = player.x + dx;
  const nextY = player.y + dy;

  // Keep movement inside map boundaries
  if (nextX < 0 || nextX >= COLS || nextY < 0 || nextY >= ROWS) return;

  player.x = nextX;
  player.y = nextY;

  tryCollectItem();
  render();
}

// ----- Input -----
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") movePlayer(0, -1);
  if (event.key === "ArrowDown") movePlayer(0, 1);
  if (event.key === "ArrowLeft") movePlayer(-1, 0);
  if (event.key === "ArrowRight") movePlayer(1, 0);
});

// Initial draw
render();
