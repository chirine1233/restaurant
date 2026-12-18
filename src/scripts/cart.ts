// Panier : stocké dans le navigateur (localStorage), aucune donnée envoyée à un serveur.
//
//  [data-add="slug"]           bouton « Ajouter » (ajoute 1, ou la quantité d'un [data-addbox] parent)
//  [data-addbox]               sélecteur de quantité : [data-qty-dec] [data-qty-val] [data-qty-inc]
//  [data-cart-open]            ouvre le tiroir du panier
//  [data-cart-count]           affiche le nombre d'articles
//  #cart-catalog (JSON)        catalogue { slug: { name, price, img, href, cat } }
//  [data-cart]                 tiroir (rendu par CartDrawer.astro)

type Item = { name: string; price: number; img: string; href: string; cat: string };
type Cart = Record<string, number>;

const KEY = 'le7eart-cart-v1';
const MAX = 20;

const euro = (n: number) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u202f/g, '\u00a0') + '\u00a0€';

let catalog: Record<string, Item> = {};

function read(): Cart {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    const out: Cart = {};
    for (const [k, v] of Object.entries(raw)) {
      const n = Math.floor(Number(v));
      if (catalog[k] && n > 0) out[k] = Math.min(n, MAX);
    }
    return out;
  } catch {
    return {};
  }
}

function write(c: Cart) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* stockage indisponible : panier de session */ }
  mem = c;
  render();
}

let mem: Cart = {};
const get = () => mem;
const count = (c: Cart) => Object.values(c).reduce((a, b) => a + b, 0);
const total = (c: Cart) => Object.entries(c).reduce((a, [k, n]) => a + (catalog[k]?.price ?? 0) * n, 0);

export function addToCart(slug: string, n = 1) {
  if (!catalog[slug]) return;
  const c = { ...get() };
  c[slug] = Math.min((c[slug] || 0) + n, MAX);
  write(c);
}
function setQty(slug: string, n: number) {
  const c = { ...get() };
  if (n <= 0) delete c[slug];
  else c[slug] = Math.min(n, MAX);
  write(c);
}

/* ---------- Rendu ---------- */

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function render() {
  const c = get();
  const n = count(c);
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((b) => {
    b.textContent = String(n);
    b.hidden = n === 0;
  });
  document.querySelectorAll<HTMLElement>('[data-cart-open]').forEach((b) => {
    b.setAttribute('aria-label', n ? `Panier : ${n} article${n > 1 ? 's' : ''}` : 'Panier vide');
  });

  const drawer = document.querySelector<HTMLElement>('[data-cart]');
  if (!drawer) return;
  const list = drawer.querySelector<HTMLElement>('[data-cart-list]')!;
  const empty = drawer.querySelector<HTMLElement>('[data-cart-empty]')!;
  const foot = drawer.querySelector<HTMLElement>('[data-cart-foot]')!;
  list.replaceChildren();
  const entries = Object.entries(c);
  empty.hidden = entries.length > 0;
  foot.hidden = entries.length === 0;
  list.hidden = entries.length === 0;

  for (const [slug, q] of entries) {
    const it = catalog[slug];
    const li = el('li', 'cart__item');
    const pic = el('a', 'cart__pic') as HTMLAnchorElement;
    pic.href = it.href;
    const img = el('img') as HTMLImageElement;
    img.src = it.img; img.alt = ''; img.loading = 'lazy';
    pic.append(img);
    const info = el('div', 'cart__info');
    const name = el('a', 'cart__name', it.name) as HTMLAnchorElement;
    name.href = it.href;
    info.append(name, el('span', 'cart__unit', euro(it.price)));
    const qty = el('div', 'cart__qty');
    const dec = el('button', 'cart__qb', '−'); dec.type = 'button';
    dec.setAttribute('aria-label', `Retirer un ${it.name}`);
    dec.addEventListener('click', () => setQty(slug, q - 1));
    const val = el('span', 'cart__qv', String(q));
    val.setAttribute('aria-label', `Quantité : ${q}`);
    const inc = el('button', 'cart__qb', '+'); inc.type = 'button';
    inc.setAttribute('aria-label', `Ajouter un ${it.name}`);
    inc.disabled = q >= MAX;
    inc.addEventListener('click', () => setQty(slug, q + 1));
    qty.append(dec, val, inc);
    info.append(qty);
    const right = el('div', 'cart__right');
    right.append(el('span', 'cart__line', euro(it.price * q)));
    const rm = el('button', 'cart__rm', 'Retirer'); rm.type = 'button';
    rm.addEventListener('click', () => setQty(slug, 0));
    right.append(rm);
    li.append(pic, info, right);
    list.append(li);
  }

  drawer.querySelectorAll<HTMLElement>('[data-cart-total]').forEach((t) => (t.textContent = euro(total(c))));
  drawer.querySelectorAll<HTMLElement>('[data-cart-n]').forEach((t) => (t.textContent = `${n} article${n > 1 ? 's' : ''}`));

  // Récapitulatif pour l'envoi par e-mail (si une adresse est configurée)
  const mail = drawer.querySelector<HTMLAnchorElement>('[data-cart-mail]');
  if (mail) {
    const lines = entries.map(([k, q]) => `- ${q} × ${catalog[k].name} (${euro(catalog[k].price * q)})`);
    const body = `Bonjour,\n\nJe souhaite commander :\n${lines.join('\n')}\n\nTotal indicatif : ${euro(total(c))}\n\nNom :\nHeure de retrait souhaitée :\n`;
    mail.href = `mailto:${mail.dataset.cartMail}?subject=${encodeURIComponent('Commande – Le 7e art')}&body=${encodeURIComponent(body)}`;
  }
}

/* ---------- Tiroir ---------- */

let lastFocus: HTMLElement | null = null;
function openDrawer() {
  const d = document.querySelector<HTMLElement>('[data-cart]');
  if (!d) return;
  lastFocus = document.activeElement as HTMLElement;
  d.hidden = false;
  requestAnimationFrame(() => {
    d.dataset.state = 'open';
    d.querySelector<HTMLElement>('[data-cart-close]')?.focus();
  });
  document.documentElement.style.overflow = 'hidden';
}
function closeDrawer() {
  const d = document.querySelector<HTMLElement>('[data-cart]');
  if (!d || d.hidden) return;
  d.dataset.state = 'closed';
  document.documentElement.style.overflow = '';
  setTimeout(() => { if (d.dataset.state === 'closed') d.hidden = true; }, 450);
  lastFocus?.focus();
}

/* ---------- Retour visuel à l'ajout ---------- */

let toastTimer = 0;
function toast(msg: string) {
  let t = document.querySelector<HTMLElement>('[data-cart-toast]');
  if (!t) return;
  t.querySelector('[data-cart-toast-msg]')!.textContent = msg;
  t.hidden = false;
  requestAnimationFrame(() => (t!.dataset.state = 'in'));
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    t!.dataset.state = 'out';
    setTimeout(() => { if (t!.dataset.state === 'out') t!.hidden = true; }, 400);
  }, 2600);
  document.querySelectorAll<HTMLElement>('[data-cart-open]').forEach((b) => {
    b.classList.remove('is-bump');
    void b.offsetWidth;
    b.classList.add('is-bump');
  });
}

export function initCart() {
  const data = document.getElementById('cart-catalog');
  if (data) {
    try { catalog = JSON.parse(data.textContent || '{}'); } catch { catalog = {}; }
  }
  mem = read();
  render();

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const add = target.closest<HTMLElement>('[data-add]');
    if (add) {
      e.preventDefault();
      e.stopPropagation();
      const slug = add.dataset.add!;
      const box = add.closest<HTMLElement>('[data-addbox]');
      const n = box ? Number(box.querySelector('[data-qty-val]')?.textContent || 1) : 1;
      addToCart(slug, n);
      const name = catalog[slug]?.name ?? 'Produit';
      toast(n > 1 ? `${n} × ${name} ajoutés au panier` : `${name} ajouté au panier`);
      return;
    }
    const step = target.closest<HTMLElement>('[data-qty-dec], [data-qty-inc]');
    if (step) {
      const box = step.closest<HTMLElement>('[data-addbox]')!;
      const v = box.querySelector<HTMLElement>('[data-qty-val]')!;
      const n = Math.max(1, Math.min(MAX, Number(v.textContent) + (step.hasAttribute('data-qty-inc') ? 1 : -1)));
      v.textContent = String(n);
      box.querySelector<HTMLButtonElement>('[data-qty-dec]')!.disabled = n <= 1;
      return;
    }
    if (target.closest('[data-cart-open]')) { e.preventDefault(); openDrawer(); return; }
    if (target.closest('[data-cart-close]')) { closeDrawer(); return; }
    if (target.closest('[data-cart-clear]')) { write({}); return; }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
  window.addEventListener('storage', (e) => { if (e.key === KEY) { mem = read(); render(); } });
  const fromHash = () => { if (location.hash === '#panier') { openDrawer(); history.replaceState(null, '', location.pathname + location.search); } };
  fromHash();
  window.addEventListener('hashchange', fromHash);
}
