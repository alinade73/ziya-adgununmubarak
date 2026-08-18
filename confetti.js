const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ['#c9a24b', '#e6b800', '#2b2a27', '#ffffff', '#f6f5f2'];
const confettiCount = 150;
let confetti = [];

function createConfetti() {
  for (let i = 0; i < confettiCount; i++) {
    const isNumber = Math.random() < 0.15; // environ 15% seront des "18"

    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: isNumber ? Math.random() * 10 + 18 : Math.random() * 8 + 4,
      color: isNumber ? '#c9a24b' : colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 6 - 3,
      isNumber: isNumber
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((c) => {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate((c.rotation * Math.PI) / 180);
    ctx.fillStyle = c.color;

    if (c.isNumber) {
      ctx.font = `bold ${c.size}px 'Playfair Display', serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('18', 0, 0);
    } else {
      ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
    }

    ctx.restore();

    c.y += c.speedY;
    c.x += c.speedX;
    c.rotation += c.rotationSpeed;

    if (c.y > canvas.height) {
      c.y = -20;
      c.x = Math.random() * canvas.width;
    }
  });
}

let animationTime = 0;
const maxDuration = 16000; // durée en millisecondes (4 secondes)
window.confettiDuration = maxDuration;

function animate(timestamp) {
  if (!animationTime) animationTime = timestamp;
  const elapsed = timestamp - animationTime;

  drawConfetti();

  if (elapsed < maxDuration) {
    requestAnimationFrame(animate);
  } else {
    // Fondu en sortie
    canvas.style.transition = 'opacity 1s ease';
    canvas.style.opacity = '0';
  }
}

function startConfetti() {
  animationTime = 0;
  canvas.style.opacity = '1';
  createConfetti();
  requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});