/* ---------- SLIDES ---------- */
let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide() {
  slides[current].classList.remove("active");
  current++;
  slides[current].classList.add("active");
}

/* ---------- MUSIC ---------- */
function startMusic() {
  document.getElementById("bgMusic").play();
}

/* ---------- BALLOONS ---------- */
const balloonBox = document.getElementById("balloons");

/* Background balloons (neeche se aate rahenge) */
function createBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.left = Math.random() * 100 + "vw";
  b.style.top = window.innerHeight + "px";
  b.style.animationDuration = (7 + Math.random() * 6) + "s";
  balloonBox.appendChild(b);

  setTimeout(() => b.remove(), 13000);
}
setInterval(createBalloon, 1200);

/* Photo change pe bohot saare balloons (neeche se) */
function burstBalloons() {
  const photo = document.querySelector(".slide.active .big-photo");
  if (!photo) return;

  const rect = photo.getBoundingClientRect();

  for (let i = 0; i < 30; i++) {
    const b = document.createElement("div");
    b.className = "balloon";

    const startX = rect.left + Math.random() * rect.width;
    const startY = window.innerHeight + Math.random() * 60;

    b.style.left = startX + "px";
    b.style.top = startY + "px";
    b.style.animationDuration = (4 + Math.random() * 3) + "s";

    balloonBox.appendChild(b);

    setTimeout(() => b.remove(), 10000);
  }
}

/* ---------- CONFETTI ---------- */
const c = document.getElementById("confetti");
const cx = c.getContext("2d");
c.width = innerWidth;
c.height = innerHeight;

let confetti = Array.from({ length: 220 }, () => ({
  x: Math.random() * c.width,
  y: Math.random() * c.height,
  r: Math.random() * 5 + 2,
  d: Math.random() * 4 + 2
}));

setInterval(() => {
  cx.clearRect(0, 0, c.width, c.height);
  cx.fillStyle = "#ff8fab";
  confetti.forEach(p => {
    cx.beginPath();
    cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    cx.fill();
    p.y += p.d;
    if (p.y > c.height) p.y = 0;
  });
}, 30);

/* ---------- FIREWORKS ---------- */
const f = document.getElementById("fireworks");
const fx = f.getContext("2d");
f.width = innerWidth;
f.height = innerHeight;

function firework() {
  const x = Math.random() * f.width;
  const y = Math.random() * f.height / 2;
  let parts = [];

  for (let i = 0; i < 45; i++) {
    parts.push({
      x, y,
      vx: Math.random() * 6 - 3,
      vy: Math.random() * 6 - 3,
      life: 60,
      color: `hsl(${Math.random() * 360},100%,70%)`
    });
  }

  function animate() {
    fx.clearRect(0, 0, f.width, f.height);
    parts.forEach((p, i) => {
      fx.fillStyle = p.color;
      fx.beginPath();
      fx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      fx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) parts.splice(i, 1);
    });
    if (parts.length) requestAnimationFrame(animate);
  }
  animate();
}
setInterval(firework, 2200);