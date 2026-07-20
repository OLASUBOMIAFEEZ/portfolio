// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ===== Scene tracking (bottom bar label) =====
const scenes = document.querySelectorAll('.scene');
const sceneLabel = document.getElementById('sceneLabel');

const sceneObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sceneLabel.textContent = 'SCENE ' + entry.target.dataset.scene;
    }
  });
}, { threshold: 0.5 });

scenes.forEach(s => sceneObserver.observe(s));

// ===== Running timecode based on scroll position =====
const timecodeEl = document.getElementById('timecode');
const FPS = 24;
const TOTAL_SECONDS = 480; // fake "runtime" of 8 minutes for the whole page

function pad(num, len = 2) {
  return String(Math.floor(num)).padStart(len, '0');
}

let ticking = false;

function updateTimecode() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

  const totalSeconds = pct * TOTAL_SECONDS;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const frames = Math.floor((totalSeconds * FPS) % FPS);

  timecodeEl.textContent = `${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateTimecode);
    ticking = true;
  }
}, { passive: true });

updateTimecode();

// ===== Scene select overlay menu =====
const menuBtn = document.getElementById('menuBtn');
const sceneMenu = document.getElementById('sceneMenu');
const menuLinks = sceneMenu.querySelectorAll('a');

function openMenu() {
  sceneMenu.hidden = false;
  menuBtn.setAttribute('aria-expanded', 'true');
  menuLinks[0].focus();
}

function closeMenu() {
  sceneMenu.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.focus();
}

menuBtn.addEventListener('click', () => {
  const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  isOpen ? closeMenu() : openMenu();
});

menuLinks.forEach(link => {
  link.addEventListener('click', () => closeMenu());
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !sceneMenu.hidden) {
    closeMenu();
  }
});
