// Moteur d'apparitions au scroll (remplace les « effets » Framer Motion).
//
//  [data-rv]  : fondu + translation. Options (attributs) :
//               data-rv-delay (s), data-rv-dur (s), data-rv-y (px), data-rv-s (échelle de départ),
//               data-rv-t (seuil d'intersection, défaut .5)
//  [data-wr]  : titre révélé mot par mot (les mots sont découpés au build par Heading.astro)
//  [data-count] : compteur animé de 0 à la valeur affichée (gère la virgule décimale)

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const observers = new Map<number, IntersectionObserver>();

function observe(el: Element, threshold: number, onIn: (el: Element) => void) {
  let io = observers.get(threshold);
  if (!io) {
    io = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          obs.unobserve(e.target);
          (e.target as any).__onIn?.(e.target);
        }
      },
      { threshold },
    );
    observers.set(threshold, io);
  }
  (el as any).__onIn = onIn;
  io.observe(el);
}

export function prepReveal(el: HTMLElement) {
  const d = el.dataset;
  if (d.rvDelay) el.style.setProperty('--rv-delay', d.rvDelay + 's');
  if (d.rvDur) el.style.setProperty('--rv-dur', d.rvDur + 's');
  if (d.rvY) el.style.setProperty('--rv-y', d.rvY + 'px');
  if (d.rvS) el.style.setProperty('--rv-s', d.rvS);
}

export function initReveals(root: ParentNode = document) {
  const els = root.querySelectorAll<HTMLElement>('[data-rv]:not(.is-in)');
  const words = root.querySelectorAll<HTMLElement>('[data-wr]:not(.is-in)');
  const counters = root.querySelectorAll<HTMLElement>('[data-count]');
  if (reduced() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    words.forEach((el) => el.classList.add('is-in'));
    return;
  }
  els.forEach((el) => {
    prepReveal(el);
    observe(el, parseFloat(el.dataset.rvT || '0.5'), (t) => t.classList.add('is-in'));
  });
  words.forEach((el) => observe(el, parseFloat(el.dataset.wrT || '0.2'), (t) => t.classList.add('is-in')));
  counters.forEach(initCounter);
}

function initCounter(el: HTMLElement) {
  const raw = (el.textContent || '').trim();
  if (!/^\d+([.,]\d+)?$/.test(raw)) return;
  // Comme l'original : ne compte que si le chiffre est encore sous la ligne de flottaison.
  if (el.getBoundingClientRect().top < innerHeight) return;
  const comma = raw.includes(',');
  const sep = raw.search(/[.,]/);
  const decimals = sep < 0 ? 0 : raw.length - sep - 1;
  const value = parseFloat(raw.replace(',', '.'));
  if (!(value > 0)) return;
  const fmt = (v: number) => {
    const s = v.toFixed(decimals);
    return comma ? s.replace('.', ',') : s;
  };
  if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
  // Largeur figée sur la valeur finale (mesurée une fois la police chargée) : pas de saut de mise en page.
  const lock = () => {
    const t = el.textContent;
    el.style.width = '';
    el.textContent = raw;
    el.style.width = el.getBoundingClientRect().width.toFixed(2) + 'px';
    el.textContent = t;
  };
  lock();
  document.fonts?.ready.then(lock);
  el.textContent = fmt(0);
  const dur = decimals > 0 ? 1300 : 1000;
  const target = el.closest('[data-count-root]') || el;
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => {
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - t0) / dur));
          if (p >= 1) { el.textContent = raw; el.style.width = ''; return; }
          el.textContent = fmt(value * (1 - (1 - p) ** 3));
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, 200);
    },
    { threshold: 0.5 },
  );
  io.observe(target);
}
