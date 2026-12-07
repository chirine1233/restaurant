"""Génère les illustrations provisoires (pizzas, boissons, desserts) en SVG dans public/img/.

Usage : python3 tools/illustrations.py
Ces visuels détourés servent en attendant de vraies photos : remplacez simplement les fichiers
(même nom, ou changez le champ `img` dans src/data/site.ts).
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'public' / 'img'

TEXTURE = '''<filter id="tx" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="{f}" numOctaves="3" seed="{s}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 {a} 0" result="m"/>
  <feComposite in="m" in2="SourceGraphic" operator="in" result="t"/>
  <feBlend in="t" in2="SourceGraphic" mode="multiply"/>
</filter>'''


def svg(w, h, defs, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'<defs>{defs}</defs>{body}</svg>')


def blob(cx, cy, r, rnd, n=9, jitter=.28, sy=1.0):
    """Forme organique fermée (courbes de Bézier lissées)."""
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n + rnd.uniform(-.15, .15)
        rr = r * (1 + rnd.uniform(-jitter, jitter))
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a) * sy))
    d = ''
    for i in range(n):
        p0, p1, p2 = pts[i - 1], pts[i], pts[(i + 1) % n]
        m1 = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
        m2 = ((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2)
        d += (f'M{m1[0]:.1f},{m1[1]:.1f}' if i == 0 else '') + f' Q{p1[0]:.1f},{p1[1]:.1f} {m2[0]:.1f},{m2[1]:.1f}'
    return d + 'Z'


# ----------------------------------------------------------------------------- Pizzas
PCX, PCY, PRX, PRY = 500, 330, 455, 262   # pizza vue de trois quarts
SY = PRY / PRX


def inside(rnd, k=.8):
    while True:
        x, y = rnd.uniform(-1, 1), rnd.uniform(-1, 1)
        if x * x + y * y < k * k:
            return PCX + x * PRX, PCY + y * PRY


def scatter(rnd, n, k=.78, min_d=.13):
    pts = []
    tries = 0
    while len(pts) < n and tries < 4000:
        tries += 1
        p = inside(rnd, k)
        if all(math.hypot((p[0] - q[0]) / PRX, (p[1] - q[1]) / PRY) > min_d for q in pts):
            pts.append(p)
    return pts


def pizza(name, base='tomato', cheese='mozza', toppings=(), seed=1):
    rnd = random.Random(seed)
    defs = TEXTURE.format(f='.9', s=seed, a='.35')
    defs += '''
<radialGradient id="crust" cx="50%" cy="45%" r="55%"><stop offset="78%" stop-color="#e9b26a"/><stop offset="90%" stop-color="#c9843d"/><stop offset="100%" stop-color="#9c5a22"/></radialGradient>
<linearGradient id="side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a45"/><stop offset="1" stop-color="#7d4418"/></linearGradient>
<radialGradient id="tomato" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#d8442a"/><stop offset="1" stop-color="#9e2316"/></radialGradient>
<radialGradient id="bbq" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#8a3a1c"/><stop offset="1" stop-color="#4f1a0b"/></radialGradient>
<radialGradient id="mozza" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6dc"/><stop offset=".6" stop-color="#f6dfa4"/><stop offset="1" stop-color="#e2b866"/></radialGradient>
<radialGradient id="gold" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffe7a6"/><stop offset=".7" stop-color="#f0bf55"/><stop offset="1" stop-color="#cf8f2c"/></radialGradient>
<radialGradient id="shine" cx="40%" cy="30%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
'''
    b = []
    # épaisseur de la pâte (côté visible)
    b.append(f'<ellipse cx="{PCX}" cy="{PCY + 34}" rx="{PRX}" ry="{PRY}" fill="url(#side)"/>')
    # bord + taches de cuisson
    b.append(f'<g filter="url(#tx)"><ellipse cx="{PCX}" cy="{PCY}" rx="{PRX}" ry="{PRY}" fill="url(#crust)"/>')
    for _ in range(46):
        a = rnd.uniform(0, 2 * math.pi)
        k = rnd.uniform(.9, .985)
        x, y = PCX + k * PRX * math.cos(a), PCY + k * PRY * math.sin(a)
        b.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(6, 16):.0f}" ry="{rnd.uniform(3, 7):.0f}" '
                 f'fill="#5a2d0e" opacity="{rnd.uniform(.25, .6):.2f}" transform="rotate({math.degrees(a) + 90:.0f} {x:.0f} {y:.0f})"/>')
    b.append('</g>')
    # sauce
    b.append(f'<path d="{blob(PCX, PCY, PRX * .86, rnd, 22, .03, SY)}" fill="url(#{base})"/>')
    # fromage fondu
    cheese_cols = {'mozza': ['url(#mozza)'], 'gold': ['url(#gold)'],
                   'quattro': ['url(#mozza)', 'url(#gold)', '#fbf3e6', '#f3d27a']}[cheese]
    g = ['<g filter="url(#tx)">']
    g.append(f'<path d="{blob(PCX, PCY, PRX * .6, rnd, 18, .1, SY)}" fill="{cheese_cols[0]}"/>')
    for (x, y) in scatter(rnd, 20, .78, .12):
        g.append(f'<path d="{blob(x, y, rnd.uniform(32, 62), rnd, 8, .3, SY)}" fill="{rnd.choice(cheese_cols)}"/>')
    # petites bulles grillées
    for (x, y) in scatter(rnd, 30, .78, .06):
        g.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(7, 16):.0f}" ry="{rnd.uniform(4, 8):.0f}" fill="#c47a2c" opacity="{rnd.uniform(.25, .55):.2f}"/>')
    g.append('</g>')
    b += g
    # garnitures
    for t in toppings:
        b.append(TOPPINGS[t](rnd))
    # reflet
    b.append(f'<ellipse cx="{PCX - 90}" cy="{PCY - 70}" rx="{PRX * .6}" ry="{PRY * .45}" fill="url(#shine)"/>')
    (OUT / f'pizza-{name}.svg').write_text(svg(1000, 640, defs, ''.join(b)))


def t_basil(rnd):
    s = ''
    for (x, y) in scatter(rnd, 7, .62, .2):
        a = rnd.uniform(0, 360)
        s += (f'<g transform="translate({x:.0f} {y:.0f}) scale(1 {SY:.2f}) rotate({a:.0f})">'
              f'<path d="M0,-46 C30,-30 30,24 0,46 C-30,24 -30,-30 0,-46Z" fill="#2f7d2a"/>'
              f'<path d="M0,-40 L0,40" stroke="#1d5a1a" stroke-width="3"/>'
              f'<path d="M0,-46 C18,-30 16,0 0,10" fill="#4aa13e" opacity=".55"/></g>')
    return s


def t_mushroom(rnd):
    s = ''
    for (x, y) in scatter(rnd, 11, .72, .15):
        a = rnd.uniform(0, 360)
        s += (f'<g transform="translate({x:.0f} {y:.0f}) scale(1 {SY:.2f}) rotate({a:.0f})">'
              f'<path d="M-34,0 C-34,-30 34,-30 34,0 L14,0 L14,26 C14,32 -14,32 -14,26 L-14,0Z" fill="#d9c3a3" stroke="#8a6b48" stroke-width="5"/>'
              f'<path d="M-24,-6 C-20,-20 20,-20 24,-6" fill="none" stroke="#a88560" stroke-width="3"/></g>')
    return s


def t_ham(rnd):
    s = ''
    for (x, y) in scatter(rnd, 9, .72, .18):
        s += f'<path d="{blob(x, y, rnd.uniform(34, 46), rnd, 7, .35, SY)}" fill="#e79a9a" stroke="#c96d70" stroke-width="4"/>'
    return s


def t_merguez(rnd):
    s = ''
    for (x, y) in scatter(rnd, 14, .74, .14):
        r = rnd.uniform(24, 30)
        s += (f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r:.0f}" ry="{r * SY:.0f}" fill="#8f2b16" stroke="#5c1608" stroke-width="5"/>'
              f'<ellipse cx="{x - 5:.0f}" cy="{y - 4:.0f}" rx="{r * .5:.0f}" ry="{r * .5 * SY:.0f}" fill="#b5462a" opacity=".7"/>')
    return s


def strips(rnd, colors, n=10):
    s = ''
    for (x, y) in scatter(rnd, n, .72, .15):
        a = rnd.uniform(0, 360)
        c = rnd.choice(colors)
        s += (f'<g transform="translate({x:.0f} {y:.0f}) scale(1 {SY:.2f}) rotate({a:.0f})">'
              f'<path d="M-40,0 C-30,-26 30,-26 40,0" fill="none" stroke="{c}" stroke-width="15" stroke-linecap="round"/>'
              f'<path d="M-32,-6 C-22,-20 20,-20 30,-8" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/></g>')
    return s


def t_peppers(rnd):
    return strips(rnd, ['#2e8b2e', '#d8321e', '#e9b81f'], 12)


def t_onion(rnd):
    s = ''
    for (x, y) in scatter(rnd, 9, .74, .16):
        a = rnd.uniform(0, 360)
        s += (f'<g transform="translate({x:.0f} {y:.0f}) scale(1 {SY:.2f}) rotate({a:.0f})">'
              f'<path d="M-30,0 A30,30 0 0 1 30,0" fill="none" stroke="#9b4f9e" stroke-width="8" stroke-linecap="round"/>'
              f'<path d="M-20,0 A20,20 0 0 1 20,0" fill="none" stroke="#c98ccb" stroke-width="5" stroke-linecap="round"/></g>')
    return s


def t_olives(rnd):
    s = ''
    for (x, y) in scatter(rnd, 10, .74, .13):
        s += (f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="17" ry="{17 * SY + 2:.0f}" fill="none" stroke="#1d1a17" stroke-width="10"/>'
              f'<ellipse cx="{x - 4:.0f}" cy="{y - 6:.0f}" rx="6" ry="3" fill="#fff" opacity=".35"/>')
    return s


def t_chicken(rnd):
    s = ''
    for (x, y) in scatter(rnd, 12, .74, .14):
        s += (f'<path d="{blob(x, y, rnd.uniform(24, 32), rnd, 6, .3, SY)}" fill="#e2b98a" stroke="#a86a34" stroke-width="5"/>'
              f'<path d="{blob(x - 4, y - 4, 10, rnd, 5, .3, SY)}" fill="#f4d7b0" opacity=".8"/>')
    return s


def t_bbq_drizzle(rnd):
    s = ''
    for i in range(4):
        y0 = PCY - PRY * .5 + i * PRY * .33
        d = f'M{PCX - PRX * .62:.0f},{y0:.0f}'
        for k in range(1, 9):
            d += f' Q{PCX - PRX * .62 + (k - .5) * PRX * .155:.0f},{y0 + (26 if k % 2 else -26) * SY:.0f} {PCX - PRX * .62 + k * PRX * .155:.0f},{y0:.0f}'
        s += f'<path d="{d}" fill="none" stroke="#4a1606" stroke-width="9" stroke-linecap="round" opacity=".9"/>'
    return s


def t_blue(rnd):
    s = ''
    for (x, y) in scatter(rnd, 8, .7, .2):
        s += f'<path d="{blob(x, y, rnd.uniform(26, 36), rnd, 7, .35, SY)}" fill="#e9ece4"/>'
        for _ in range(4):
            s += f'<circle cx="{x + rnd.uniform(-16, 16):.0f}" cy="{y + rnd.uniform(-8, 8):.0f}" r="{rnd.uniform(2.5, 5):.1f}" fill="#4f6b7a" opacity=".8"/>'
    return s


def t_goat(rnd):
    s = ''
    for (x, y) in scatter(rnd, 7, .7, .22):
        r = rnd.uniform(30, 38)
        s += (f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r:.0f}" ry="{r * SY:.0f}" fill="#fbfaf4" stroke="#e1d8c4" stroke-width="5"/>'
              f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{r * .4:.0f}" ry="{r * .4 * SY:.0f}" fill="#efe8d6"/>')
    return s


def t_oregano(rnd):
    s = ''
    for (x, y) in scatter(rnd, 60, .78, .03):
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(1.6, 3.2):.1f}" fill="#3d5a1e" opacity=".8"/>'
    return s


TOPPINGS = {
    'basil': t_basil, 'mushroom': t_mushroom, 'ham': t_ham, 'merguez': t_merguez, 'peppers': t_peppers,
    'onion': t_onion, 'olives': t_olives, 'chicken': t_chicken, 'bbq': t_bbq_drizzle, 'blue': t_blue,
    'goat': t_goat, 'oregano': t_oregano,
}

# ----------------------------------------------------------------------------- Boissons
def drink(name, top, bottom, garnish, seed=3):
    rnd = random.Random(seed)
    W, H = 700, 1400
    cx, ty, by, trx, brx = 350, 300, 1330, 215, 165
    defs = f'''
<linearGradient id="liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{bottom}"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".12" stop-color="#fff" stop-opacity=".08"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>
<linearGradient id="depth" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<radialGradient id="ice" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></radialGradient>
<clipPath id="cup"><path d="M{cx - trx},{ty} L{cx - brx},{by} A{brx},30 0 0 0 {cx + brx},{by} L{cx + trx},{ty} Z"/></clipPath>'''
    lvl = 420
    b = []
    # paille (derrière)
    b.append(f'<rect x="{cx + 40}" y="80" width="30" height="700" rx="15" fill="#151515" transform="rotate(12 {cx + 55} 780)"/>')
    # liquide
    b.append(f'<g clip-path="url(#cup)"><rect x="0" y="{lvl}" width="{W}" height="{H}" fill="url(#liq)"/>')
    b.append(f'<rect x="0" y="{lvl}" width="{W}" height="{H}" fill="url(#depth)"/>')
    # glaçons
    for i, (x, y, s, a) in enumerate([(260, 470, 120, -12), (420, 500, 110, 18), (330, 600, 105, 6), (230, 690, 95, 24), (440, 700, 100, -20)]):
        b.append(f'<rect x="{x - s / 2}" y="{y - s / 2}" width="{s}" height="{s}" rx="18" fill="url(#ice)" opacity=".55" transform="rotate({a} {x} {y})"/>'
                 f'<rect x="{x - s / 2 + 12}" y="{y - s / 2 + 10}" width="{s * .35}" height="{s * .12}" rx="6" fill="#fff" opacity=".6" transform="rotate({a} {x} {y})"/>')
    # bulles
    for _ in range(26):
        x, y = rnd.uniform(cx - 150, cx + 150), rnd.uniform(lvl + 80, by - 40)
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(2, 6):.1f}" fill="#fff" opacity="{rnd.uniform(.15, .45):.2f}"/>')
    b.append('</g>')
    # surface du liquide
    lrx = trx - (trx - brx) * (lvl - ty) / (by - ty)
    b.append(f'<ellipse cx="{cx}" cy="{lvl}" rx="{lrx:.0f}" ry="30" fill="{top}" opacity=".85"/>')
    b.append(f'<ellipse cx="{cx}" cy="{lvl}" rx="{lrx:.0f}" ry="30" fill="#fff" opacity=".12"/>')
    # paille (devant le liquide, visible au-dessus)
    b.append(f'<rect x="{cx + 40}" y="80" width="30" height="360" rx="15" fill="#1d1d1d" transform="rotate(12 {cx + 55} 780)"/>')
    b.append(f'<rect x="{cx + 48}" y="90" width="7" height="330" rx="3.5" fill="#fff" opacity=".18" transform="rotate(12 {cx + 55} 780)"/>')
    # verre
    b.append(f'<path d="M{cx - trx},{ty} L{cx - brx},{by} A{brx},30 0 0 0 {cx + brx},{by} L{cx + trx},{ty} Z" fill="url(#glass)" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>')
    b.append(f'<ellipse cx="{cx}" cy="{ty}" rx="{trx}" ry="36" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5"/>')
    b.append(f'<path d="M{cx - brx},{by} A{brx},30 0 0 0 {cx + brx},{by}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="10"/>')
    b.append(f'<path d="M{cx - trx + 34},{ty + 60} L{cx - brx + 26},{by - 60}" stroke="#fff" stroke-opacity=".5" stroke-width="16" stroke-linecap="round"/>')
    # condensation
    for _ in range(40):
        x, y = rnd.uniform(cx - 170, cx + 170), rnd.uniform(lvl + 40, by - 60)
        r = rnd.uniform(2, 5)
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#fff" opacity=".35"/><circle cx="{x - r * .3:.1f}" cy="{y - r * .3:.1f}" r="{r * .35:.1f}" fill="#fff" opacity=".8"/>')
    b.append(GARNISH[garnish](cx, ty, trx))
    (OUT / f'drink-{name}.svg').write_text(svg(W, H, defs, ''.join(b)))


def g_peach(cx, ty, trx):
    x, y = cx - trx + 10, ty
    return (f'<g transform="translate({x} {y}) rotate(-18)"><path d="M-90,0 A90,90 0 0 1 90,0 Z" fill="#f2a65a"/>'
            f'<path d="M-76,0 A76,76 0 0 1 76,0 Z" fill="#fbc983"/><path d="M-30,0 A30,30 0 0 1 30,0Z" fill="#d9702e" opacity=".6"/>'
            f'<path d="M-90,0 A90,90 0 0 1 -40,-80" fill="none" stroke="#e0533a" stroke-width="9" opacity=".7"/></g>')


def g_lemon(cx, ty, trx):
    x, y = cx - trx + 10, ty
    seg = ''.join(f'<path d="M0,0 L{78 * math.cos(math.radians(a)):.1f},{-78 * math.sin(math.radians(a)):.1f} A78,78 0 0 1 {78 * math.cos(math.radians(a + 30)):.1f},{-78 * math.sin(math.radians(a + 30)):.1f}Z" fill="#fff3a6" stroke="#f8f2d2" stroke-width="5"/>' for a in range(0, 180, 30))
    return f'<g transform="translate({x} {y}) rotate(-18)"><path d="M-92,0 A92,92 0 0 1 92,0 Z" fill="#f2cf1d"/><path d="M-82,0 A82,82 0 0 1 82,0 Z" fill="#fbf6dc"/>{seg}</g>'


def g_mint(cx, ty, trx):
    leaf = lambda x, y, a, s: (f'<g transform="translate({x} {y}) rotate({a}) scale({s})"><path d="M0,0 C30,-40 90,-40 120,0 C90,40 30,40 0,0Z" fill="#3c9a3a"/>'
                               f'<path d="M0,0 L120,0" stroke="#256b24" stroke-width="4"/><path d="M10,-4 C40,-30 80,-30 110,-4" fill="#5cbd52" opacity=".5"/></g>')
    return leaf(cx - 120, ty - 6, -150, .9) + leaf(cx - 110, ty + 4, -110, .75) + leaf(cx - 60, ty - 10, -60, .8)


GARNISH = {'peach': g_peach, 'lemon': g_lemon, 'mint': g_mint}

# ----------------------------------------------------------------------------- Desserts
def tiramisu():
    W, H = 1000, 760
    defs = TEXTURE.format(f='1.6', s=7, a='.5') + '''
<linearGradient id="cream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf1dc"/><stop offset="1" stop-color="#ecd9b4"/></linearGradient>
<linearGradient id="biscuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset="1" stop-color="#5e3a1d"/></linearGradient>
<radialGradient id="cocoa" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#7a4a26"/><stop offset="1" stop-color="#4a2a12"/></radialGradient>'''
    # pavé en perspective : face avant (rectangle), face de dessus (parallélogramme), face droite
    x0, y0, w, h, dx, dy = 230, 300, 470, 330, 150, -110
    layers = [('cream', 70), ('biscuit', 48), ('cream', 92), ('biscuit', 48), ('cream', 72)]
    b = ['<g filter="url(#tx)">']
    # face droite
    b.append(f'<path d="M{x0 + w},{y0} L{x0 + w + dx},{y0 + dy} L{x0 + w + dx},{y0 + dy + h} L{x0 + w},{y0 + h}Z" fill="#d8c29a"/>')
    y = y0
    for kind, t in layers:
        c = '#c8ae84' if kind == 'cream' else '#4a2c14'
        b.append(f'<path d="M{x0 + w},{y} L{x0 + w + dx},{y + dy} L{x0 + w + dx},{y + dy + t} L{x0 + w},{y + t}Z" fill="{c}" opacity=".85"/>')
        y += t
    # face avant (couches ondulées)
    y = y0
    for kind, t in layers:
        wave = ''.join(f' Q{x0 + (i + .5) * w / 6:.0f},{y + t + (8 if i % 2 else -8)} {x0 + (i + 1) * w / 6:.0f},{y + t}' for i in range(6))
        b.append(f'<path d="M{x0},{y} L{x0 + w},{y} L{x0 + w},{y + t}{"".join([])} L{x0 + w},{y + t} ' f'L{x0},{y + t}Z" fill="url(#{kind})"/>')
        if kind == 'biscuit':
            for i in range(14):
                b.append(f'<circle cx="{x0 + 20 + i * 33}" cy="{y + t / 2 + (6 if i % 2 else -4)}" r="5" fill="#3a200c" opacity=".5"/>')
        b.append(f'<path d="M{x0},{y + t}{wave}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="4"/>')
        y += t
    # dessus cacaoté
    b.append(f'<path d="M{x0},{y0} L{x0 + dx},{y0 + dy} L{x0 + w + dx},{y0 + dy} L{x0 + w},{y0}Z" fill="url(#cocoa)"/>')
    b.append('</g>')
    rnd = random.Random(11)
    for _ in range(260):
        u, v = rnd.random(), rnd.random()
        x, yy = x0 + u * w + v * dx, y0 + v * dy
        b.append(f'<circle cx="{x:.0f}" cy="{yy:.0f}" r="{rnd.uniform(1.5, 4):.1f}" fill="#2e1606" opacity="{rnd.uniform(.3, .7):.2f}"/>')
    # feuille de menthe + grains de café
    b.append(f'<g transform="translate({x0 + 300} {y0 - 50}) rotate(-20)"><path d="M0,0 C30,-36 80,-36 110,0 C80,36 30,36 0,0Z" fill="#3c9a3a"/><path d="M0,0 L110,0" stroke="#256b24" stroke-width="4"/></g>')
    for (x, yy, a) in [(x0 + 170, y0 - 40, 20), (x0 + 230, y0 - 70, -30)]:
        b.append(f'<g transform="translate({x} {yy}) rotate({a})"><ellipse rx="20" ry="13" fill="#3b1f0d"/><path d="M-16,0 Q0,-6 16,0" stroke="#1c0d04" stroke-width="3" fill="none"/></g>')
    (OUT / 'dessert-tiramisu.svg').write_text(svg(W, H, defs, ''.join(b)))


def marbre():
    W, H = 1000, 760
    rnd = random.Random(5)
    defs = TEXTURE.format(f='1.2', s=5, a='.45') + '''
<radialGradient id="vanilla" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#fbe2a2"/><stop offset="1" stop-color="#eec46a"/></radialGradient>
<linearGradient id="crustm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a5a22"/><stop offset="1" stop-color="#6e3a12"/></linearGradient>
<clipPath id="face"><path d="M200,620 L200,330 C200,200 300,170 460,170 C620,170 720,200 720,330 L720,620Z"/></clipPath>'''
    b = []
    # tranche arrière (décalée)
    b.append('<g transform="translate(110 -40)" opacity=".95"><path d="M200,620 L200,330 C200,200 300,170 460,170 C620,170 720,200 720,330 L720,620Z" fill="url(#crustm)"/></g>')
    # épaisseur de la tranche avant
    b.append('<path d="M200,620 L200,330 C200,200 300,170 460,170 C620,170 720,200 720,330 L720,620 L770,600 L770,320 C770,190 670,150 500,150 C340,150 250,180 230,300Z" fill="#7a4216"/>')
    b.append('<g filter="url(#tx)"><path d="M200,620 L200,330 C200,200 300,170 460,170 C620,170 720,200 720,330 L720,620Z" fill="url(#crustm)"/>')
    b.append('<path d="M222,604 L222,334 C222,222 312,194 460,194 C608,194 698,222 698,334 L698,604Z" fill="url(#vanilla)"/>')
    # marbrure chocolat
    g = '<g clip-path="url(#face)">'
    for i in range(4):
        y0 = 270 + i * 95 + rnd.uniform(-15, 15)
        d = f'M190,{y0:.0f}'
        x = 190
        while x < 730:
            nx = x + rnd.uniform(150, 210)
            d += f' C{x + 30:.0f},{y0 + rnd.uniform(-60, 60):.0f} {nx - 40:.0f},{y0 + rnd.uniform(-60, 60):.0f} {nx:.0f},{y0 + rnd.uniform(-25, 25):.0f}'
            x = nx
        w = rnd.choice([22, 34, 46])
        g += f'<path d="{d}" fill="none" stroke="#5a2e12" stroke-width="{w}" stroke-linecap="round" opacity=".9"/>'
        g += f'<path d="{d}" fill="none" stroke="#7b4520" stroke-width="{max(4, w // 3)}" stroke-linecap="round" opacity=".6"/>'
    g += '</g>'
    b.append(g + '</g>')
    for _ in range(90):
        x, y = rnd.uniform(240, 680), rnd.uniform(230, 590)
        b.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rnd.uniform(2, 6):.1f}" ry="{rnd.uniform(1.5, 4):.1f}" fill="#b07a2c" opacity=".35"/>')
    (OUT / 'dessert-marbre.svg').write_text(svg(W, H, defs, ''.join(b)))


def fondant():
    W, H = 1000, 760
    rnd = random.Random(9)
    defs = TEXTURE.format(f='1.4', s=9, a='.5') + '''
<linearGradient id="cake" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c140a"/><stop offset=".35" stop-color="#4b2412"/><stop offset=".7" stop-color="#3a1b0c"/><stop offset="1" stop-color="#1d0c05"/></linearGradient>
<radialGradient id="topc" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#5a2c14"/><stop offset="1" stop-color="#2e150a"/></radialGradient>
<linearGradient id="lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1f0a"/><stop offset="1" stop-color="#2a0f04"/></linearGradient>
<radialGradient id="plate" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#2b2e33"/><stop offset="1" stop-color="#0d0e10"/></radialGradient>'''
    b = []
    b.append('<ellipse cx="500" cy="590" rx="430" ry="130" fill="url(#plate)"/><ellipse cx="500" cy="580" rx="330" ry="92" fill="#16181b"/>')
    # chocolat coulant sur l'assiette
    b.append('<path d="M520,560 C600,560 700,590 720,620 C740,650 640,660 560,640 C500,625 470,600 520,560Z" fill="url(#lava)"/>')
    b.append('<ellipse cx="640" cy="615" rx="40" ry="10" fill="#fff" opacity=".12"/>')
    # gâteau (cylindre)
    b.append('<g filter="url(#tx)"><path d="M300,300 L300,540 A200,58 0 0 0 700,540 L700,300Z" fill="url(#cake)"/>')
    b.append('<ellipse cx="500" cy="300" rx="200" ry="58" fill="url(#topc)"/></g>')
    # entaille + cœur coulant
    b.append('<path d="M520,330 L600,300 L640,330 L620,560 C600,575 560,580 530,565Z" fill="#1c0b04"/>')
    b.append('<path d="M540,360 C560,420 600,470 610,560 C640,600 700,610 690,640 C660,660 560,630 535,570 C520,500 520,420 540,360Z" fill="url(#lava)"/>')
    b.append('<path d="M556,390 C566,440 586,480 592,540" stroke="#fff" stroke-opacity=".18" stroke-width="8" fill="none" stroke-linecap="round"/>')
    # sucre glace
    for _ in range(420):
        a, k = rnd.uniform(0, 2 * math.pi), rnd.random() ** .6
        x, y = 500 + 190 * k * math.cos(a), 300 + 54 * k * math.sin(a)
        b.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(1.2, 3.2):.1f}" fill="#fff" opacity="{rnd.uniform(.55, .95):.2f}"/>')
    # framboise
    b.append('<g transform="translate(380 285)">' + ''.join(
        f'<circle cx="{x}" cy="{y}" r="13" fill="#c2213d" stroke="#8c1129" stroke-width="2"/>' for x, y in
        [(0, 0), (22, -4), (44, 0), (10, -20), (32, -22), (21, -38), (11, 16), (33, 16)]) + '</g>')
    (OUT / 'dessert-fondant.svg').write_text(svg(W, H, defs, ''.join(b)))


if __name__ == '__main__':
    pizza('margherita', toppings=('basil', 'oregano'), seed=2)
    pizza('reine', toppings=('ham', 'mushroom', 'oregano'), seed=4)
    pizza('4-fromages', cheese='quattro', toppings=('blue', 'goat', 'oregano'), seed=6)
    pizza('orientale', toppings=('merguez', 'peppers', 'onion', 'olives'), seed=8)
    pizza('chicken-bbq', base='bbq', cheese='gold', toppings=('chicken', 'onion', 'bbq'), seed=10)
    pizza('vegetarienne', toppings=('peppers', 'mushroom', 'olives', 'onion', 'oregano'), seed=12)
    drink('ice-tea-peche', '#e08a2e', '#8f3e0c', 'peach', seed=3)
    drink('ice-tea-citron', '#e6a93a', '#9b5a12', 'lemon', seed=5)
    drink('hibiscus', '#c0193f', '#5a0418', 'mint', seed=7)
    tiramisu()
    marbre()
    fondant()
    print('ok')
