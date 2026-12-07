// Carrousels horizontaux (adresses, avis) : flèches, états désactivés, apparition des cartes.
//
//  [data-slider]          racine
//    [data-slider-list]   liste défilante (scroll-snap)
//    [data-card]          cartes
//    [data-prev]/[data-next] flèches
//    [data-lp]            éléments d'en-tête révélés en cascade

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const belowFold = (el: Element) => el.getBoundingClientRect().top > innerHeight;

function reveal(root: HTMLElement, sel: string, attr: string, margin = '0px 0px -12% 0px') {
  const target = root.querySelector<HTMLElement>(sel);
  if (!target || reduced() || !('IntersectionObserver' in window) || !belowFold(target)) return;
  root.dataset[attr] = 'prep';
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      requestAnimationFrame(() => (root.dataset[attr] = 'in'));
    },
    { rootMargin: margin },
  );
  io.observe(target);
}

export function initSliders() {
  document.querySelectorAll<HTMLElement>('[data-slider]').forEach((root) => {
    const list = root.querySelector<HTMLElement>('[data-slider-list]');
    const prev = root.querySelector<HTMLButtonElement>('[data-prev]');
    const next = root.querySelector<HTMLButtonElement>('[data-next]');
    if (!list) return;

    root.querySelectorAll<HTMLElement>('[data-card]').forEach((c, i) => c.style.setProperty('--ci', String(Math.min(i, 3))));
    root.querySelectorAll<HTMLElement>('[data-lp]').forEach((c, i) => c.style.setProperty('--li', String(i)));

    const step = () => {
      const card = list.querySelector<HTMLElement>('[data-card]');
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      return (card?.getBoundingClientRect().width || list.clientWidth) + gap;
    };
    const update = () => {
      const max = list.scrollWidth - list.clientWidth;
      prev?.toggleAttribute('data-off', list.scrollLeft <= 2);
      next?.toggleAttribute('data-off', list.scrollLeft >= max - 2);
      prev?.setAttribute('aria-disabled', String(list.scrollLeft <= 2));
      next?.setAttribute('aria-disabled', String(list.scrollLeft >= max - 2));
    };
    const go = (dir: number) => list.scrollBy({ left: dir * step(), behavior: reduced() ? 'auto' : 'smooth' });
    prev?.addEventListener('click', () => go(-1));
    next?.addEventListener('click', () => go(1));
    list.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(list);
    update();

    reveal(root, '[data-slider-list]', 'hpRv');
    reveal(root, '[data-lp]', 'hpLp', '0px 0px -8% 0px');
  });

  // Étoiles de la note : elles « poppent » l'une après l'autre à l'apparition.
  document.querySelectorAll<HTMLElement>('[data-stars]').forEach((el) => {
    if (reduced() || !('IntersectionObserver' in window)) return;
    el.dataset.s = 'prep';
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        el.dataset.s = 'in';
      },
      { threshold: 0.5 },
    );
    io.observe(el);
  });
}
