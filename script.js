/* ===== CONFIG ===== */
const PASSWORD = 'radheradhe';
const TITLE_WORDS = ['Confession', 'of', 'Love'];
const WORD_DELAY = 1000; /* 1 second per word */
const HEART_EMOJIS = ['❤️', '🌹', '💕', '✨', '💗', '💖', '🌸'];
const PETAL_EMOJIS = ['🌸', '🌹', '❤️', '💕', '✨'];

/* ===== DOM ELEMENTS ===== */
const loginPage = document.getElementById('login-page');
const mainPage = document.getElementById('main-page');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('login-btn');
const errorMsg = document.getElementById('error-msg');
const confTitle = document.getElementById('confession-text');
const divider = document.getElementById('divider');
const messageBox = document.getElementById('message-box');
const clickPrompt = document.getElementById('click-prompt');
const innerMessage = document.getElementById('inner-message');
const heartsContainer = document.getElementById('hearts-container');
const music = document.getElementById('background-music');
// Auto‑play background music when the password (login) page loads
window.addEventListener('DOMContentLoaded', () => {
  playMusic();
});

/* ===== PASSWORD LOGIN ===== */
function checkPassword() {
  const val = passwordInput.value.trim().toLowerCase();
  if (val === PASSWORD) {
    /* Fade out login */
    loginPage.style.opacity = '0';
    loginPage.style.pointerEvents = 'none';

    setTimeout(() => {
      loginPage.classList.add('hidden');
      mainPage.classList.remove('hidden');

      /* Start everything on the main page */
      startMainPage();
    }, 1000);
  } else {
    /* Shake + error */
    const box = document.querySelector('.login-container');
    box.classList.remove('shake');
    void box.offsetWidth; /* trigger reflow */
    box.classList.add('shake');

    errorMsg.classList.add('show');
    setTimeout(() => errorMsg.classList.remove('show'), 2500);
    passwordInput.value = '';
    passwordInput.focus();
  }
}

loginBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') checkPassword();
});

/* ===== MUSIC ===== */
function playMusic() {
  music.volume = 0.7;
  const p = music.play();
  if (p !== undefined) p.catch(() => {
    /* If autoplay blocked, try on next click */
    document.addEventListener('click', function retry() {
      music.play().catch(() => { });
      document.removeEventListener('click', retry);
    });
  });
}

/* ===== WORD-BY-WORD TITLE RENDER (1 second each) ===== */
function renderTitle(callback) {
  confTitle.innerHTML = '';

  TITLE_WORDS.forEach(function (word, index) {
    const span = document.createElement('span');
    span.className = 'word';
    span.textContent = word;
    confTitle.appendChild(span);

    setTimeout(function () {
      span.classList.add('show');
    }, index * WORD_DELAY);
  });

  /* After all words are done, call callback */
  const totalTime = TITLE_WORDS.length * WORD_DELAY + 800;
  setTimeout(callback, totalTime);
}

/* ===== FLOATING HEARTS ===== */
function spawnHearts() {
  function addHeart() {
    const span = document.createElement('span');
    span.className = 'heart-particle';
    span.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
    span.style.left = Math.random() * 100 + 'vw';
    span.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    const dur = 6 + Math.random() * 8;
    span.style.animationDuration = dur + 's';
    heartsContainer.appendChild(span);
    setTimeout(() => span.remove(), dur * 1000);
  }

  /* Initial burst */
  for (let i = 0; i < 8; i++) setTimeout(addHeart, i * 300);
  /* Continuous */
  setInterval(addHeart, 1000);
}

/* ===== PETAL BURST EFFECT ===== */
function burstPetals(x, y) {
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'petal-burst';
    p.textContent = PETAL_EMOJIS[Math.floor(Math.random() * PETAL_EMOJIS.length)];
    const angle = (Math.PI * 2 / 14) * i;
    const dist = 50 + Math.random() * 90;
    p.style.left = (x + Math.cos(angle) * dist) + 'px';
    p.style.top = (y + Math.sin(angle) * dist) + 'px';
    p.style.animationDelay = (Math.random() * 0.3) + 's';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 2000);
  }
}

/* ===== MESSAGE BOX CLICK ===== */
let letterOpened = false;

messageBox.addEventListener('click', function () {
  if (letterOpened) return;
  letterOpened = true;

  /* Hide the prompt, show the letter */
  clickPrompt.style.display = 'none';
  innerMessage.classList.add('open');

  /* Petal burst from center of the box */
  const rect = messageBox.getBoundingClientRect();
  burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2);

  /* Make sure music is playing */
  music.play().catch(() => { });
});

/* ===== START MAIN PAGE ===== */
function startMainPage() {
  /* Switch to second page music */
  music.src = 'Naina_Bawre(256k).mp3';
  music.load();
  playMusic();

  /* Start floating hearts */
  spawnHearts();

  /* Render title word by word (1s each) */
  renderTitle(function () {
    /* After title is done, show divider */
    divider.classList.add('show');

    /* Then show the message box */
    setTimeout(function () {
      messageBox.classList.add('show');
    }, 500);
  });
}
