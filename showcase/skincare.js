const mukuReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mukuG = window.gsap;
const mukuST = window.ScrollTrigger;

if (!mukuReducedMotion && mukuG && mukuST) {
  mukuG.registerPlugin(mukuST);
  document.documentElement.dataset.mukuMotion = 'gsap';

  const heroIntro = mukuG.timeline({ defaults: { ease: 'power3.out' } });
  heroIntro
    .from('.m-hero__visual', { clipPath: 'inset(0 0 100% 0)', duration: 1.25 })
    .from('.m-hero__word span', { yPercent: 115, opacity: 0, stagger: .08, duration: .9 }, '-=.72')
    .from('.m-hero__copy, .m-hero__batch, .m-hero__note', { opacity: 0, y: 24, stagger: .12, duration: .7 }, '-=.45');

  mukuG.to('.m-hero__visual img', {
    yPercent: 10,
    scale: 1.09,
    ease: 'none',
    scrollTrigger: { trigger: '.m-hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  mukuG.to('.m-thesis__lead', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: { trigger: '.m-thesis', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  mukuG.utils.toArray('.m-product figure img').forEach((image) => {
    mukuG.fromTo(image, { scale: 1.08 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: image.closest('.m-product'), start: 'top bottom', end: 'bottom top', scrub: .7 },
    });
  });

  mukuG.to('.m-texture > figure img', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: { trigger: '.m-texture', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  const ritualSection = document.querySelector('.m-ritual');
  const ritualTrack = document.querySelector('.m-ritual__track');
  const horizontalRitual = () => innerWidth > 600;
  if (ritualSection && ritualTrack && horizontalRitual()) {
    const distance = () => Math.max(0, ritualTrack.scrollWidth - innerWidth);
    mukuG.to(ritualTrack, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: ritualSection,
        start: 'top top',
        end: 'bottom bottom',
        scrub: .6,
        invalidateOnRefresh: true,
      },
    });
  }

  if (window.Rellax && innerWidth > 900) {
    new window.Rellax('.rellax', { center: true, round: true });
  }
} else {
  document.documentElement.dataset.mukuMotion = mukuReducedMotion ? 'reduced' : 'fallback';
}

let mukuFrame = 0;
const updateMukuProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const progress = max > 0 ? scrollY / max : 0;
  document.documentElement.style.setProperty('--m-progress', progress.toFixed(4));
  mukuFrame = 0;
};

addEventListener('scroll', () => {
  if (mukuFrame) return;
  mukuFrame = requestAnimationFrame(updateMukuProgress);
}, { passive: true });
addEventListener('load', updateMukuProgress, { once: true });

const cart = document.querySelector('.m-cart');
const bag = document.querySelector('.m-bag');
const products = new Map();
const yen = value => '¥' + value.toLocaleString('ja-JP');
function renderCart() {
  const list = cart.querySelector('ul');
  list.replaceChildren();
  let total = 0, count = 0;
  products.forEach(({qty, price}, name) => {
    total += price * qty;
    count += qty;
    const li = document.createElement('li');
    li.textContent = name + ' × ' + qty + '　' + yen(price * qty);
    const remove = document.createElement('button');
    remove.textContent = '1点削除';
    remove.onclick = () => {
      if (qty === 1) products.delete(name);
      else products.get(name).qty--;
      renderCart();
      cart.querySelector('button').focus();
    };
    li.append(remove);
    list.append(li);
  });
  cart.querySelector('p').textContent = count ? '商品合計（税込）　' + yen(total) : 'バッグは空です。';
  bag.querySelector('span').textContent = '(' + count + ')';
}
bag.onclick = e => {
  e.preventDefault();
  renderCart();
  cart.showModal();
};
const subscription = document.querySelectorAll('[name=purchase]')[1];
const setPrice = document.querySelector('.m-set__buy>strong');
document.querySelector('.m-set__buy').addEventListener('change', () => {
  setPrice.firstChild.textContent = yen(subscription.checked ? 4455 : 4950) + ' ';
});
for (const item of document.querySelectorAll('.m-product__info, .m-set__buy')) {
  item.querySelector('button').onclick = () => {
    const name = item.querySelector('h3').innerText.replaceAll('\n',' ') +
      (item.contains(subscription) && subscription.checked ? '（定期便）' : '');
    const price = Number(item.querySelector('strong').textContent.replace(/\D/g,''));
    products.set(name,{qty:(products.get(name)?.qty || 0)+1,price});
    renderCart();
    cart.showModal();
  };
}
