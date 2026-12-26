// ===== Config =====
const GAME_TIME = 30;        // seconds
const MOLE_SPEED = 900;      // ms — mole kitni der dikhega
const SPAWN_INTERVAL = 700;  // ms — naya mole kitni der mein aayega

// ===== State =====
let score = 0;
let timeLeft = GAME_TIME;
let best = parseInt(localStorage.getItem('bestScore') || '0');
let gameActive = false;
let moleTimer = null;
let countdownTimer = null;

// ===== DOM =====
const grid = document.getElementById('grid');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const bestEl = document.getElementById('best');
const overlay = document.getElementById('overlay');
const gameOver = document.getElementById('gameOver');
const finalScoreEl = document.getElementById('finalScore');
const finalBestEl = document.getElementById('finalBest');

const startBtn = document.getElementById('startBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const reviveBtn = document.getElementById('reviveBtn');

// ===== 9 Holes Banayein =====
const holes = [];
for (let i = 0; i < 9; i++) {
  const hole = document.createElement('div');
  hole.className = 'hole';
  hole.dataset.index = i;
  hole.addEventListener('click', () => onHoleClick(i));
  grid.appendChild(hole);
  holes.push(hole);
}

// ===== Best Score Update =====
bestEl.textContent = best;

// ===== Start Game =====
function startGame() {
  score = 0;
  timeLeft = GAME_TIME;
  gameActive = true;

  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;

  overlay.classList.add('hidden');
  gameOver.classList.add('hidden');

  clearAllHoles();

  moleTimer = setInterval(spawnMole, SPAWN_INTERVAL);
  countdownTimer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

// ===== Mole Spawn =====
function spawnMole() {
  if (!gameActive) return;

  clearAllHoles();

  const randomIndex = Math.floor(Math.random() * 9);
  const hole = holes[randomIndex];
  hole.classList.add('mole');
  hole.textContent = '🐹';

  // Mole khud gayab ho jaye
  setTimeout(() => {
    if (hole.classList.contains('mole')) {
      hole.classList.remove('mole');
      hole.textContent = '';
    }
  }, MOLE_SPEED);
}

// ===== Click Handling =====
function onHoleClick(index) {
  if (!gameActive) return;
  const hole = holes[index];
  if (!hole.classList.contains('mole')) return;

  // Hit!
  hole.classList.remove('mole');
  hole.classList.add('hit');
  hole.textContent = '💥';

  score++;
  scoreEl.textContent = score;

  setTimeout(() => {
    hole.classList.remove('hit');
    hole.textContent = '';
  }, 200);
}

// ===== Clear All Holes =====
function clearAllHoles() {
  holes.forEach(h => {
    h.classList.remove('mole', 'hit');
    h.textContent = '';
  });
}

// ===== End Game =====
function endGame() {
  gameActive = false;
  clearInterval(moleTimer);
  clearInterval(countdownTimer);
  clearAllHoles();

  if (score > best) {
    best = score;
    localStorage.setItem('bestScore', best);
    bestEl.textContent = best;
  }

  finalScoreEl.textContent = score;
  finalBestEl.textContent = best;
  gameOver.classList.remove('hidden');
}

// ===== Ad / Revive (Mock) =====
function watchAdForRevive() {
  // Mock ad — 3 second fake wait
  reviveBtn.textContent = 'Loading Ad...';
  reviveBtn.disabled = true;

  setTimeout(() => {
    reviveBtn.textContent = '📺 Watch Ad → +10s';
    reviveBtn.disabled = false;

    // +10 seconds
    timeLeft += 10;
    timeEl.textContent = timeLeft;
    gameActive = true;

    gameOver.classList.add('hidden');
    moleTimer = setInterval(spawnMole, SPAWN_INTERVAL);
    countdownTimer = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) endGame();
    }, 1000);
  }, 3000);
}

// ===== Event Listeners =====
startBtn.addEventListener('click', startGame);
playAgainBtn.addEventListener('click', startGame);
reviveBtn.addEventListener('click', watchAdForRevive);