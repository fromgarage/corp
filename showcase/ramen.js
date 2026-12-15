const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ramenRellaxElements = document.querySelectorAll('.rellax');
let ramenRellax = null;

if (!reducedMotion && window.Rellax && ramenRellaxElements.length) {
  ramenRellax = new window.Rellax('.rellax', {
    center: true,
    vertical: true,
    horizontal: false,
    breakpoints: [390, 720, 1200],
  });
  document.documentElement.dataset.ramenRellax = 'ready';
} else {
  document.documentElement.dataset.ramenRellax = reducedMotion ? 'reduced' : 'fallback';
}

let frame = 0;
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const progress = max > 0 ? scrollY / max : 0;
  document.documentElement.style.setProperty('--ramen-progress', progress.toFixed(4));
  document.body.classList.toggle('is-scrolled', scrollY > 80);
  frame = 0;
};

addEventListener('scroll', () => {
  if (frame || reducedMotion) return;
  frame = requestAnimationFrame(updateProgress);
}, { passive: true });

addEventListener('load', () => {
  updateProgress();
  ramenRellax?.refresh();
}, { once: true });

addEventListener('pagehide', () => ramenRellax?.destroy(), { once: true });
