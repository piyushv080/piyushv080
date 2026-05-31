/* ============================================================
   PORTFOLIO — SCRIPT
   ============================================================ */

/* ── SPLASH ─────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('splash').classList.add('hidden');
    runCounters();
  }, 1900);
});

/* ── CANVAS BACKGROUND ──────────────────────────────────── */
const canvas = document.getElementById('bg');
const ctx    = canvas.getContext('2d');
const mobile = window.innerWidth < 768;
const COUNT  = mobile ? 35 : 90;
const DIST   = mobile ? 90 : 140;

let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initParts(); });

function initParts() {
  particles = Array.from({ length: COUNT }, () => ({
    x:  Math.random() * W,
    y:  Math.random() * H,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r:  Math.random() * 1.8 + 0.4,
    a:  Math.random() * 0.35 + 0.08,
  }));
}
initParts();

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let hue = 240; // drift hue over time

function drawFrame() {
  ctx.clearRect(0, 0, W, H);

  // Soft radial mesh gradient
  const g1 = ctx.createRadialGradient(W * 0.25, H * 0.15, 0, W * 0.5, H * 0.5, W * 0.75);
  g1.addColorStop(0,   `hsla(${hue}, 60%, 60%, 0.05)`);
  g1.addColorStop(0.5, `hsla(${hue + 40}, 55%, 55%, 0.03)`);
  g1.addColorStop(1,   'transparent');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  if (reduced) return;

  hue = (hue + 0.04) % 360;

  // Update + draw particles
  for (const p of particles) {
    p.x = (p.x + p.vx + W) % W;
    p.y = (p.y + p.vy + H) % H;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(129,140,248,${p.a})`;
    ctx.fill();
  }

  // Connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < DIST) {
        const alpha = 0.07 * (1 - d / DIST);
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(129,140,248,${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

(function loop() { drawFrame(); requestAnimationFrame(loop); })();

/* ── SCROLL PROGRESS ────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  document.getElementById('scrollProgress').style.width = pct + '%';

  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── REVEAL ON SCROLL ───────────────────────────────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ── MOBILE MENU ────────────────────────────────────────── */
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ── SMOOTH ANCHOR SCROLL ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 68, behavior: 'smooth' });
    closeMobile();
  });
});

/* ── EXPERIENCE ACCORDION ───────────────────────────────── */
function toggleExp(header) {
  const body    = header.nextElementSibling;
  const chevron = header.querySelector('.tl-chevron');
  const isOpen  = body.classList.contains('open');

  // Close all
  document.querySelectorAll('.tl-body.open').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.tl-chevron.open').forEach(c => c.classList.remove('open'));

  if (!isOpen) {
    body.classList.add('open');
    chevron.classList.add('open');
  }
}

// Open first by default after splash
setTimeout(() => {
  const first = document.querySelector('.tl-header');
  if (first) toggleExp(first);
}, 2200);

/* ── COUNTER ANIMATION ──────────────────────────────────── */
function runCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    const dur    = 1600;
    const step   = 16;
    const inc    = target / (dur / step);
    let current  = 0;

    const t = setInterval(() => {
      current += inc;
      if (current >= target) { el.textContent = target; clearInterval(t); }
      else el.textContent = Math.floor(current);
    }, step);
  });
}
