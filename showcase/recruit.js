const oddReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

if (!oddReducedMotion && gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.dataset.oddMotion = 'gsap';

  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  intro.from('.o-hero__photo', { clipPath: 'inset(0 0 0 100%)', duration: 1.15 })
    .from('.o-hero h1 span', { xPercent: -115, stagger: .14, duration: .95 }, '-=.72')
    .from('.o-hero__title h2', { opacity: 0, rotate: -3, y: 24, duration: .65 }, '-=.48')
    .from('.o-hero__note, .o-hero__handnote, .o-hero__scrap', { opacity: 0, y: 18, stagger: .09, duration: .55 }, '-=.38')
    .from('.o-section-tape', { xPercent: -105, rotate: -4, duration: .75 }, '-=.3');

  gsap.to('.o-hero__photo img', {
    yPercent: 9,
    scale: 1.055,
    ease: 'none',
    scrollTrigger: { trigger: '.o-hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  gsap.to('.o-section-tape p', {
    xPercent: -12,
    ease: 'none',
    scrollTrigger: { trigger: '.o-section-tape', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  gsap.utils.toArray('.o-process-strip article').forEach((card, index) => {
    gsap.from(card, {
      y: 45 + index * 15,
      rotate: index === 1 ? 1.5 : -1.5,
      opacity: 0,
      scrollTrigger: { trigger: card, start: 'top 88%', end: 'top 62%', scrub: 1 },
    });
  });

  gsap.to('.o-entry figure img', {
    xPercent: -12,
    ease: 'none',
    scrollTrigger: { trigger: '.o-entry', start: 'top bottom', end: 'bottom top', scrub: true },
  });
} else {
  document.documentElement.dataset.oddMotion = oddReducedMotion ? 'reduced' : 'fallback';
}

let oddFrame = 0;
const updateOddProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const progress = max > 0 ? scrollY / max : 0;
  document.documentElement.style.setProperty('--odd-progress', progress.toFixed(4));
  oddFrame = 0;
};

addEventListener('scroll', () => {
  if (oddFrame) return;
  oddFrame = requestAnimationFrame(updateOddProgress);
}, { passive: true });
addEventListener('load', updateOddProgress, { once: true });

for (const link of document.querySelectorAll('.o-role-table a')) {
  link.addEventListener('click', () => {
    const role = link.querySelector('b').textContent;
    document.querySelector('.o-choice').textContent = role;
    document.querySelector('.o-entry__kit a').href = 'mailto:jobs@example.com?subject=' + encodeURIComponent(role + ' 応募サンプル');
  });
}
