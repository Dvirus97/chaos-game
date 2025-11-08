
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const speedInput = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const randomNumber = document.querySelector(".random-number");

const width = canvas.width;
const height = canvas.height;
const center = { x: width / 2, y: height / 2 };
const radius = 200;
const steps = 3; // hexagon
const ratio = 0.5;
// const steps = 6; // hexagon
// const ratio = 2/3;


const originalPointsConfig = {
    color: "white",
    font: "16px monospace",
    textAlign: "center",
    textBaseline: "middle",
};

const gamePointsConfig = {
    color: "lime",
    size: 3,
}

// Precompute hexagon vertices
const points = Array.from({ length: steps }, (_, i) => {
  const angle = (Math.PI * 2 * i) / steps - Math.PI / 2;
  return {
    x: center.x + radius * Math.cos(angle),
    y: center.y + radius * Math.sin(angle),
  };
});

/**
 * Generate a random integer between min and max (inclusive)
 * @param {number} min - The minimum value (inclusive)
 * @param {number} max - The maximum value (inclusive)
 * @returns {number} - A random integer between min and max (inclusive)
 */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


// Draw hexagon vertices and labels
function drawVertices() {
  ctx.fillStyle = originalPointsConfig.color;
  ctx.font = originalPointsConfig.font;
  ctx.textAlign = originalPointsConfig.textAlign;
  ctx.textBaseline = originalPointsConfig.textBaseline;

  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(i + 1, p.x, p.y - 15);
  });
}

// Draw initial layout
ctx.clearRect(0, 0, width, height);
drawVertices();

// Starting point at vertex 1
let current = { ...points[0] };
// const ratio = 2 / 3;

function step() {
  // pick random target
  const random = randInt(0, points.length - 1);
  const target = points[random];
  randomNumber.textContent = `Random number: ${random + 1}`;

  // move 2/3 toward target
  current.x += (target.x - current.x) * ratio;
  current.y += (target.y - current.y) * ratio;

  // draw new point
  ctx.fillStyle = gamePointsConfig.color;
  ctx.fillRect(current.x, current.y, gamePointsConfig.size, gamePointsConfig.size);
}

// Animation loop controlled by interval
let interval = null;
function startLoop() {
  if (interval) clearInterval(interval);
  const speed = parseInt(speedInput.value);
  speedValue.textContent = speed;
  interval = setInterval(step, speed);
}

// React to speed changes
speedInput.addEventListener("input", startLoop);

// // start initially
// startLoop();
