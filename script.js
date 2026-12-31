const tracks = [
  { title: "1. alyona alyona, KOLA, Jerry Heil — Щедра ніч", src: "Music/1.mp3" },
  { title: "2. MONATIK — Свято наближається", src: "Music/2.mp3" },
  { title: "3. KAZKA — Різдвяна", src: "Music/3.mp3" },
  { title: "4. DZIDZIO — Старий рік минає", src: "Music/4.mp3" },
  { title: "5. Скрябін — А під Новий рік", src: "Music/5.mp3" },
  { title: "6. Wellboy — Вишні (New Year Version)", src: "Music/6.mp3" },
  { title: "7. Wham! — Last Christmas", src: "Music/7.mp3" },
  { title: "8. Mariah Carey — All I Want for Christmas Is You", src: "Music/8.mp3" },
  { title: "9. Bobby Helms — Jingle Bell Rock", src: "Music/9.mp3" },
  { title: "10. Michael Bublé — It's Beginning to Look a Lot Like Christmas", src: "Music/10.mp3" },
  { title: "11. Sia — Snowman", src: "Music/11.mp3" }
];

let currentTrack = parseInt(localStorage.getItem("ny_track")) || 0;
if (currentTrack >= tracks.length) currentTrack = 0;
let savedTime = parseFloat(localStorage.getItem("ny_time")) || 0;

const audio = document.getElementById("audioPlayer");
const titleEl = document.getElementById("trackTitle");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function loadTrack(index, startTime = 0) {
  titleEl.textContent = tracks[index].title;
  audio.src = tracks[index].src;
  localStorage.setItem("ny_track", index);

  audio.addEventListener("loadedmetadata", function onLoaded() {
    if (startTime > 0 && startTime < audio.duration) {
      audio.currentTime = startTime;
    }
    audio.removeEventListener("loadedmetadata", onLoaded);
  });
}

audio.addEventListener("timeupdate", () => {
  if (!isDropStarted) {
    localStorage.setItem("ny_time", audio.currentTime);
  }
});

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
});

prevBtn.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  localStorage.setItem("ny_time", 0);
  loadTrack(currentTrack, 0);
  audio.play();
  playBtn.textContent = "⏸";
});

nextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  localStorage.setItem("ny_time", 0);
  loadTrack(currentTrack, 0);
  audio.play();
  playBtn.textContent = "⏸";
});

audio.addEventListener("ended", () => {
  nextBtn.click();
});

loadTrack(currentTrack, savedTime);

const newYear = new Date(new Date().getFullYear() + 1, 0, 1);

const daysEl = document.querySelector('#days .num');
const hoursEl = document.querySelector('#hours .num');
const minutesEl = document.querySelector('#minutes .num');
const secondsEl = document.querySelector('#seconds .num');
const nyBanner = document.getElementById('nyBanner');

let isCelebrated = false;
let isDropStarted = false;

function updateTimer() {
  const now = new Date();
  const diff = newYear - now;

  if (diff <= 60000 && diff > 0 && !isDropStarted) {
    isDropStarted = true;
    
    titleEl.textContent = "🔥 TheFatRat — Xenogenesis";
    audio.src = "Music/12.mp3";
    audio.currentTime = 0;
    
    audio.play().then(() => {
      audio.currentTime = 0;
      playBtn.textContent = "⏸";
    }).catch(() => {
      playBtn.textContent = "▶";
    });
  }

  if (diff <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';

    if (!isCelebrated) {
      isCelebrated = true;
      startCelebration();
    }
    return;
  }

  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  const hours = Math.floor(diff / 1000 / 60 / 60) % 24;
  const minutes = Math.floor(diff / 1000 / 60) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  daysEl.textContent = days.toString().padStart(2, '0');
  hoursEl.textContent = hours.toString().padStart(2, '0');
  minutesEl.textContent = minutes.toString().padStart(2, '0');
  secondsEl.textContent = seconds.toString().padStart(2, '0');
}

function startCelebration() {
  nyBanner.style.display = 'block';
  launchFireworks();
}

function launchFireworks() {
  const canvas = document.getElementById('fireworksCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight * 0.8;

  const particles = [];
  const colors = ['#ff0044', '#ffff00', '#00ff66', '#00ccff', '#ff9900', '#ffffff'];

  function createExplosion(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 45; i++) {
      const angle = (Math.PI * 2 * i) / 45;
      const speed = Math.random() * 4 + 1.5;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: color
      });
    }
  }

  setInterval(() => {
    const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
    const y = Math.random() * canvas.height * 0.5 + canvas.height * 0.1;
    createExplosion(x, y);
  }, 700);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.alpha -= 0.015;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
      } else {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

updateTimer();
setInterval(updateTimer, 1000);









const doorCells = document.querySelectorAll('.door-cell');
const santaPeek = document.getElementById('santaPeek');
const santaVoice = new Audio('Music/13.mp3');
let isKnocking = false;

function playKnockSound() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  
  [0, 0.22, 0.44].forEach((delay) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, audioCtx.currentTime + delay);
    osc.frequency.exponentialRampToValueAtTime(45, audioCtx.currentTime + delay + 0.08);
    
    gain.gain.setValueAtTime(0.8, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + delay + 0.09);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + 0.1);
  });
}

function sayHoHoHo() {
  santaVoice.currentTime = 0;
  santaVoice.play();
}

doorCells.forEach(cell => {
  cell.addEventListener('click', () => {
    if (isKnocking) return;
    isKnocking = true;

    playKnockSound();

    setTimeout(() => {
      doorCells.forEach(c => c.classList.add('door-open'));
      santaPeek.classList.add('show');
      sayHoHoHo();
    }, 800);

    setTimeout(() => {
      santaPeek.classList.remove('show');
      doorCells.forEach(c => c.classList.remove('door-open'));
      isKnocking = false;
    }, 7500);
  });
});