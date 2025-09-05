// app.js - Rock Paper Scissors Game

const app = document.getElementById('app');

// --- State ---
let state = {
  page: 'rules', // 'rules' | 'game' | 'celebration'
  humanScore: 0,
  computerScore: 0,
  roundResult: '', // 'win' | 'lose' | 'draw' | ''
  roundMessage: '',
  humanChoice: '',
  computerChoice: '',
  winner: '', // 'human' | 'computer' | ''
};

const CHOICES = [
  { name: 'rock', icon: '🪨' },
  { name: 'paper', icon: '📄' },
  { name: 'scissors', icon: '✂️' },
];

// --- UI Rendering ---
function render() {
  app.innerHTML = '';
  if (state.page === 'rules') renderRules();
  else if (state.page === 'game') renderGame();
  else if (state.page === 'celebration') renderCelebration();
}

function renderRules() {
  const container = document.createElement('div');
  container.className = 'rules-container';
  container.innerHTML = `
    <h1>Rock Paper Scissors</h1>
    <ul class="rules-list">
      <li><span class="icon">🧑</span> Human vs <span class="icon">💻</span> Computer</li>
      <li><span class="icon">🪨</span> Rock beats <span class="icon">✂️</span> Scissors</li>
      <li><span class="icon">✂️</span> Scissors beats <span class="icon">📄</span> Paper</li>
      <li><span class="icon">📄</span> Paper beats <span class="icon">🪨</span> Rock</li>
      <li>If both choose the same, it’s a <b>draw</b></li>
      <li>First to reach <b>5 points</b> wins</li>
    </ul>
    <button class="start-btn">Start Game</button>
  `;
  container.querySelector('.start-btn').onclick = () => {
    animatePageTransition(() => {
      state.page = 'game';
      state.humanScore = 0;
      state.computerScore = 0;
      state.roundResult = '';
      state.roundMessage = '';
      state.humanChoice = '';
      state.computerChoice = '';
      state.winner = '';
      render();
    });
  };
  app.appendChild(container);
}

function renderGame() {
  const container = document.createElement('div');
  container.className = 'game-container';
  // Scoreboard
  const scoreboard = document.createElement('div');
  scoreboard.className = 'scoreboard';
  scoreboard.innerHTML = `
    <span>🧑 ${state.humanScore}</span>
    <span>vs</span>
    <span>💻 ${state.computerScore}</span>
  `;
  container.appendChild(scoreboard);

  // Choices
  const choicesDiv = document.createElement('div');
  choicesDiv.className = 'choices';
  CHOICES.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = choice.icon;
    btn.title = choice.name.charAt(0).toUpperCase() + choice.name.slice(1);
    if (state.humanChoice === choice.name) btn.classList.add('selected');
    btn.onclick = () => handleHumanChoice(choice.name);
    choicesDiv.appendChild(btn);
  });
  container.appendChild(choicesDiv);

  // Computer choice
  const computerDiv = document.createElement('div');
  computerDiv.className = 'computer-choice';
  if (state.computerChoice) {
    const icon = CHOICES.find(c => c.name === state.computerChoice).icon;
    computerDiv.innerHTML = `💻 chose <span>${icon}</span>`;
  } else {
    computerDiv.innerHTML = '&nbsp;';
  }
  container.appendChild(computerDiv);

  // Round result with animation
  const resultDiv = document.createElement('div');
  resultDiv.className = 'round-result';
  if (state.roundResult) {
    resultDiv.classList.add(state.roundResult);
    if (state.roundResult === 'win') {
      resultDiv.innerHTML = '🎉 You win this round!';
      resultDiv.classList.add('animate-win');
    } else if (state.roundResult === 'lose') {
      resultDiv.innerHTML = '💻 Computer wins this round!';
      resultDiv.classList.add('animate-lose');
    } else if (state.roundResult === 'draw') {
      resultDiv.innerHTML = '🤝 Draw';
      resultDiv.classList.add('animate-draw');
    }
    setTimeout(() => {
      resultDiv.classList.remove('animate-win', 'animate-lose', 'animate-draw');
    }, 900);
  } else {
    resultDiv.innerHTML = '&nbsp;';
  }
  container.appendChild(resultDiv);

  // Add emoji burst for win/lose/draw
  if (state.roundResult === 'win') {
    const burst = document.createElement('div');
    burst.className = 'burst-emoji';
    burst.innerText = '🎉';
    container.appendChild(burst);
    setTimeout(() => burst.remove(), 900);
  } else if (state.roundResult === 'lose') {
    const burst = document.createElement('div');
    burst.className = 'burst-emoji';
    burst.innerText = '💻';
    container.appendChild(burst);
    setTimeout(() => burst.remove(), 900);
  } else if (state.roundResult === 'draw') {
    const burst = document.createElement('div');
    burst.className = 'burst-emoji';
    burst.innerText = '🤝';
    container.appendChild(burst);
    setTimeout(() => burst.remove(), 900);
  }

  app.appendChild(container);
}

function renderCelebration() {
  // Remove any previous celebration containers
  document.querySelectorAll('.celebration-container').forEach(e => e.remove());
  const container = document.createElement('div');
  container.className = 'celebration-container';
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100vw';
  container.style.height = '100vh';
  container.style.zIndex = '1000';
  let message = '';
  let effect = '';
  if (state.winner === 'human') {
    message = '🎉 You Win!';
    effect = `<canvas class=\"fireworks\"></canvas><div class=\"confetti\"></div>`;
    document.body.style.background = '#fff';
    // Play firework sound
    const fw = document.getElementById('firework-sound');
    if (fw) { fw.currentTime = 0; fw.play(); }
  } else if (state.winner === 'computer') {
    message = '💻 Computer Wins!';
    effect = `<canvas class=\"fireworks\"></canvas><div class=\"sad-emojis\">😢 😭 😔 😞</div><div class=\"dark-clouds\"></div>`;
    document.body.style.background = '#1e293b';
    // Play crying sound
    const cry = document.getElementById('crying-sound');
    if (cry) { cry.currentTime = 0; cry.play(); }
  }
  container.innerHTML = `
    <div class=\"celebration-message\">${message}</div>
    ${effect}
    <button class=\"reset-btn\">Play Again</button>
  `;
  container.querySelector('.reset-btn').onclick = () => {
    document.body.style.background = '';
    animatePageTransition(() => {
      state.page = 'rules';
      render();
    });
  };
  document.body.appendChild(container);
  // Always show fireworks (crackers) for both win and loss
  triggerFireworks(true);
  if (state.winner === 'human') {
    triggerConfetti();
  }
  if (state.winner === 'computer') {
    triggerSadEmojis(true);
    triggerDarkClouds();
  }
}

// Confetti animation for win
function triggerConfetti() {
  const confettiDiv = document.querySelector('.confetti');
  if (!confettiDiv) return;
  confettiDiv.innerHTML = '';
  for (let i = 0; i < 80; i++) {
    const conf = document.createElement('div');
    conf.className = 'confetti-piece';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.background = `hsl(${Math.random()*360},90%,60%)`;
    conf.style.animationDelay = (Math.random()*0.7) + 's';
    confettiDiv.appendChild(conf);
  }
}

// Dark clouds for loss
function triggerDarkClouds() {
  const cloudsDiv = document.querySelector('.dark-clouds');
  if (!cloudsDiv) return;
  cloudsDiv.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const cloud = document.createElement('div');
    cloud.className = 'cloud';
    cloud.style.left = (i*12 + Math.random()*5) + 'vw';
    cloud.style.top = (Math.random()*30+10) + 'vh';
    cloud.style.animationDelay = (Math.random()*0.7) + 's';
    cloudsDiv.appendChild(cloud);
  }
}

// --- Game Logic ---
function handleHumanChoice(choice) {
  if (state.humanScore >= 5 || state.computerScore >= 5) return;
  state.humanChoice = choice;
  state.computerChoice = '';
  state.roundResult = '';
  render();
  setTimeout(() => {
    const computerChoice = CHOOSE_RANDOM();
    state.computerChoice = computerChoice;
    const result = getRoundResult(choice, computerChoice);
    state.roundResult = result;
    if (result === 'win') state.humanScore++;
    else if (result === 'lose') state.computerScore++;
    if (state.humanScore === 5 || state.computerScore === 5) {
      setTimeout(() => {
        state.page = 'celebration';
        state.winner = state.humanScore === 5 ? 'human' : 'computer';
        render();
      }, 900);
    } else {
      render();
    }
  }, 600);
}

function CHOOSE_RANDOM() {
  const idx = Math.floor(Math.random() * 3);
  return CHOICES[idx].name;
}

function getRoundResult(human, computer) {
  if (human === computer) return 'draw';
  if (
    (human === 'rock' && computer === 'scissors') ||
    (human === 'scissors' && computer === 'paper') ||
    (human === 'paper' && computer === 'rock')
  ) return 'win';
  return 'lose';
}

// --- Animations & Effects ---
function animatePageTransition(cb) {
  app.style.opacity = 1;
  app.style.transition = 'opacity 0.4s';
  app.style.opacity = 0;
  setTimeout(() => {
    cb();
    app.style.opacity = 1;
  }, 400);
}

function triggerFireworks(fullscreen) {
  const canvas = document.querySelector('.fireworks');
  if (!canvas) return;
  // Fullscreen fireworks animation
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let particles = [];
  function randomColor() {
    const colors = ['#4f8cff', '#10b981', '#f59e42', '#f43f5e', '#fbbf24', '#a21caf', '#f472b6'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  function createParticle(x, y) {
    const angle = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 7 + 3;
    return {
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: randomColor(),
      radius: Math.random() * 3 + 2
    };
  }
  function burst(x, y) {
    for (let i = 0; i < 50; i++) particles.push(createParticle(x, y));
  }
  // Launch several bursts at random positions
  for (let i = 0; i < 6; i++) {
    setTimeout(() => burst(Math.random()*W*0.8+W*0.1, Math.random()*H*0.7+H*0.15), i*350);
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, 2*Math.PI);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
  }
  function update() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.alpha -= 0.012;
    });
    particles = particles.filter(p => p.alpha > 0);
    draw();
    if (particles.length > 0) {
      requestAnimationFrame(update);
    } else {
      ctx.clearRect(0,0,W,H);
    }
  }
  draw();
  update();
}

function triggerSadEmojis(fullscreen) {
  // Negative flash animation
  const sad = document.querySelector('.sad-emojis');
  if (sad) {
    sad.style.animation = 'negativeFlash 1.2s cubic-bezier(.4,0,.2,1)';
    setTimeout(() => {
      sad.style.animation = '';
    }, 1200);
  }
  document.body.style.transition = 'background 0.5s';
  setTimeout(() => {
    document.body.style.background = '#1e293b';
  }, 100);
}

// --- Initial Render ---
render();
