const GRID_SIZE = 4;
const START_TILES = 2;
const BEST_SCORE_KEY = "best-score-2048-black-pink";

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("bestScore");
const overlayEl = document.getElementById("overlay");
const overlayTextEl = document.getElementById("overlayText");
const newGameBtn = document.getElementById("newGameBtn");
const retryBtn = document.getElementById("retryBtn");
const soundBtn = document.getElementById("soundBtn");

let grid = [];
let score = 0;
let bestScore = Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
let gameOver = false;
let hasWon = false;
let soundEnabled = true;

bestScoreEl.textContent = String(bestScore);

function createEmptyGrid() {
  return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0));
}

function randomEmptyCell() {
  const empty = [];
  for (let r = 0; r < GRID_SIZE; r += 1) {
    for (let c = 0; c < GRID_SIZE; c += 1) {
      if (grid[r][c] === 0) empty.push([r, c]);
    }
  }
  if (!empty.length) return null;
  const index = Math.floor(Math.random() * empty.length);
  return empty[index];
}

function addRandomTile() {
  const spot = randomEmptyCell();
  if (!spot) return false;
  const [r, c] = spot;
  grid[r][c] = Math.random() < 0.9 ? 2 : 4;
  return true;
}

function updateBestScore() {
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
    bestScoreEl.textContent = String(bestScore);
  }
}

function drawBoard() {
  boardEl.innerHTML = "";
  for (let r = 0; r < GRID_SIZE; r += 1) {
    for (let c = 0; c < GRID_SIZE; c += 1) {
      const val = grid[r][c];
      const cell = document.createElement("div");
      cell.className = "cell";
      if (val > 2048) {
        cell.classList.add("n-big");
      } else {
        cell.classList.add(`n-${val}`);
      }
      cell.textContent = val === 0 ? "" : String(val);
      boardEl.appendChild(cell);
    }
  }
  scoreEl.textContent = String(score);
  bestScoreEl.textContent = String(bestScore);
}

function compress(line) {
  return line.filter((n) => n !== 0);
}

function mergeLine(line) {
  const arr = compress(line);
  let gained = 0;
  for (let i = 0; i < arr.length - 1; i += 1) {
    if (arr[i] === arr[i + 1]) {
      arr[i] *= 2;
      gained += arr[i];
      if (arr[i] === 2048) hasWon = true;
      arr.splice(i + 1, 1);
    }
  }
  while (arr.length < GRID_SIZE) arr.push(0);
  return { row: arr, gained };
}

function reverseCopy(row) {
  return [...row].reverse();
}

function moveLeft() {
  let moved = false;
  let gainedScore = 0;
  const next = createEmptyGrid();
  for (let r = 0; r < GRID_SIZE; r += 1) {
    const original = [...grid[r]];
    const { row, gained } = mergeLine(original);
    next[r] = row;
    gainedScore += gained;
    if (row.some((n, i) => n !== original[i])) moved = true;
  }
  grid = next;
  return { moved, gainedScore };
}

function moveRight() {
  let moved = false;
  let gainedScore = 0;
  const next = createEmptyGrid();
  for (let r = 0; r < GRID_SIZE; r += 1) {
    const original = [...grid[r]];
    const rev = reverseCopy(original);
    const { row, gained } = mergeLine(rev);
    const newRow = reverseCopy(row);
    next[r] = newRow;
    gainedScore += gained;
    if (newRow.some((n, i) => n !== original[i])) moved = true;
  }
  grid = next;
  return { moved, gainedScore };
}

function getCol(colIndex) {
  return grid.map((row) => row[colIndex]);
}

function setCol(colIndex, colData, target) {
  for (let r = 0; r < GRID_SIZE; r += 1) {
    target[r][colIndex] = colData[r];
  }
}

function moveUp() {
  let moved = false;
  let gainedScore = 0;
  const next = createEmptyGrid();
  for (let c = 0; c < GRID_SIZE; c += 1) {
    const original = getCol(c);
    const { row, gained } = mergeLine(original);
    setCol(c, row, next);
    gainedScore += gained;
    if (row.some((n, i) => n !== original[i])) moved = true;
  }
  grid = next;
  return { moved, gainedScore };
}

function moveDown() {
  let moved = false;
  let gainedScore = 0;
  const next = createEmptyGrid();
  for (let c = 0; c < GRID_SIZE; c += 1) {
    const original = getCol(c);
    const rev = reverseCopy(original);
    const { row, gained } = mergeLine(rev);
    const newCol = reverseCopy(row);
    setCol(c, newCol, next);
    gainedScore += gained;
    if (newCol.some((n, i) => n !== original[i])) moved = true;
  }
  grid = next;
  return { moved, gainedScore };
}

function canMove() {
  for (let r = 0; r < GRID_SIZE; r += 1) {
    for (let c = 0; c < GRID_SIZE; c += 1) {
      const cur = grid[r][c];
      if (cur === 0) return true;
      if (c + 1 < GRID_SIZE && grid[r][c + 1] === cur) return true;
      if (r + 1 < GRID_SIZE && grid[r + 1][c] === cur) return true;
    }
  }
  return false;
}

let audioCtx = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function beep(freq, duration, type = "sine", volume = 0.04) {
  if (!soundEnabled) return;
  ensureAudioCtx();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function playMoveSound() {
  beep(420, 0.06, "triangle", 0.03);
}

function playMergeSound() {
  beep(620, 0.08, "sine", 0.045);
  setTimeout(() => beep(780, 0.07, "sine", 0.035), 30);
}

function playGameOverSound() {
  beep(280, 0.12, "sawtooth", 0.05);
  setTimeout(() => beep(220, 0.16, "sawtooth", 0.05), 80);
}

function showOverlay(text) {
  overlayTextEl.textContent = text;
  overlayEl.classList.remove("hidden");
}

function hideOverlay() {
  overlayEl.classList.add("hidden");
}

function applyMove(direction) {
  if (gameOver) return;
  let result = { moved: false, gainedScore: 0 };
  switch (direction) {
    case "left":
      result = moveLeft();
      break;
    case "right":
      result = moveRight();
      break;
    case "up":
      result = moveUp();
      break;
    case "down":
      result = moveDown();
      break;
    default:
      return;
  }

  if (!result.moved) return;

  score += result.gainedScore;
  updateBestScore();
  addRandomTile();
  drawBoard();

  if (result.gainedScore > 0) {
    playMergeSound();
  } else {
    playMoveSound();
  }

  if (hasWon) {
    hasWon = false;
    showOverlay("你达成了 2048！");
    setTimeout(() => hideOverlay(), 900);
  }

  if (!canMove()) {
    gameOver = true;
    playGameOverSound();
    showOverlay("游戏结束");
  }
}

function resetGame() {
  grid = createEmptyGrid();
  score = 0;
  gameOver = false;
  hasWon = false;
  hideOverlay();
  for (let i = 0; i < START_TILES; i += 1) addRandomTile();
  drawBoard();
}

function setupEvents() {
  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    const map = {
      arrowleft: "left",
      a: "left",
      arrowright: "right",
      d: "right",
      arrowup: "up",
      w: "up",
      arrowdown: "down",
      s: "down",
    };
    if (!map[key]) return;
    e.preventDefault();
    applyMove(map[key]);
  });

  newGameBtn.addEventListener("click", resetGame);
  retryBtn.addEventListener("click", resetGame);

  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? "音效：开" : "音效：关";
    if (soundEnabled) playMoveSound();
  });
}

setupEvents();
resetGame();

