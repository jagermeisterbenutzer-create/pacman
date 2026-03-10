const canvas = document.getElementById("pacman-canvas");
const ctx = canvas.getContext("2d");

const gridSize = 32;
const rows = canvas.height / gridSize;
const cols = canvas.width / gridSize;

const colors = {
  maze: "#00004d",
  wall: "#09357d",
  pellets: "#ffca28",
  pacman: "#ffde59",
  ghosts: ["#f43f5e", "#6366f1", "#38bdf8", "#22c55e"],
};

const dummyPellets = [];

for (let r = 1; r < rows - 1; r++) {
  for (let c = 1; c < cols - 1; c++) {
    if ((r + c) % 2 === 0) {
      dummyPellets.push({ r, c });
    }
  }
}

function drawMaze() {
  ctx.fillStyle = colors.maze;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = colors.wall;
  ctx.lineWidth = 6;

  for (let i = 0; i <= rows; i += 2) {
    ctx.beginPath();
    ctx.moveTo(0, i * gridSize);
    ctx.lineTo(canvas.width, i * gridSize);
    ctx.stroke();
  }

  for (let i = 0; i <= cols; i += 2) {
    ctx.beginPath();
    ctx.moveTo(i * gridSize, 0);
    ctx.lineTo(i * gridSize, canvas.height);
    ctx.stroke();
  }
}

function drawPellets() {
  ctx.fillStyle = colors.pellets;
  dummyPellets.forEach(({ r, c }) => {
    ctx.beginPath();
    ctx.arc(c * gridSize + gridSize / 2, r * gridSize + gridSize / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawPacman(angleOffset = 0) {
  ctx.fillStyle = colors.pacman;
  ctx.beginPath();
  const radius = gridSize * 0.4;
  const centerX = gridSize * 4 + gridSize / 2;
  const centerY = gridSize * 8 + gridSize / 2;
  const startAngle = angleOffset;
  const endAngle = Math.PI * 2 - angleOffset;
  ctx.moveTo(centerX, centerY);
  ctx.arc(centerX, centerY, radius, startAngle, endAngle);
  ctx.lineTo(centerX, centerY);
  ctx.fill();
}

function drawGhosts() {
  colors.ghosts.forEach((color, idx) => {
    ctx.fillStyle = color;
    const x = gridSize * (8 + idx * 2) + gridSize / 2;
    const y = gridSize * 2 + gridSize / 2;
    ctx.beginPath();
    ctx.arc(x, y, gridSize * 0.4, Math.PI, 0, false);
    ctx.lineTo(x + gridSize * 0.4, y + gridSize * 0.8);
    ctx.lineTo(x - gridSize * 0.4, y + gridSize * 0.8);
    ctx.closePath();
    ctx.fill();
  });
}

let animationFrame;
let tick = 0;

function loop() {
  drawMaze();
  drawPellets();
  drawPacman(Math.sin(tick / 15) * 0.25 + 0.05);
  drawGhosts();
  tick += 1;
  animationFrame = requestAnimationFrame(loop);
}

loop();

const placeholderAudio = () => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = "square";
  oscillator.frequency.value = 220;
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.value = 0.1;
  oscillator.start();
  setTimeout(() => {
    oscillator.stop();
    ctx.close();
  }, 300);
};

document.getElementById("play-theme").addEventListener("click", () => {
  placeholderAudio();
});

document.getElementById("play-chomp").addEventListener("click", () => {
  placeholderAudio();
});
