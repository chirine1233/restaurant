// Scène « La presse » : boule de viande → presse → burger empilé, pilotée par le scroll.
// Logique de mouvement reprise à l'identique du composant d'origine, réécrite sans React/Framer.
/* eslint-disable */
// @ts-nocheck

const s = window;

const Zo = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), X = {
            in2: e => e * e,
            out2: e => 1 - (1 - e) * (1 - e),
            out3: e => 1 - (1 - e) ** 3,
            io2: e => e < .5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2,
            back: e => 1 + 2.4 * (e - 1) ** 3 + 1.4 * (e - 1) ** 2,
            tz: e => {
                let t = .2,
                    n = 1 / .8;
                return e < t ? n * e * e / (2 * t) : e > .8 ? 1 - n * (1 - e) * (1 - e) / (2 * t) : n * (e - t / 2)
            }
        }, Z = (e, t, n, r) => {
            let i = Zo((e - t) / (n - t));
            return r ? r(i) : i
        }, Q = (e, t, n) => e + (t - e) * n, Qo = (e, t) => {
            let n = 1 / (1 - t);
            return e < t ? n * e * e / (2 * t) : e > 1 - t ? 1 - n * (1 - e) * (1 - e) / (2 * t) : n * (e - t / 2)
        };

const es = (e, t) => (n, r, i) => {
            let a = e[n];
            if (!a) return;
            let o = i <= .002 ? `0` : i >= .998 ? `1` : i.toFixed(3);
            t[n + `o`] !== o && (t[n + `o`] = o, a.style.opacity = o, a.style.visibility = o === `0` ? `hidden` : `visible`), o !== `0` && t[n + `t`] !== r && (t[n + `t`] = r, a.style.transform = r)
        }, ts = (e, t, n, r, i) => {
            let a = e[n];
            a && t[n + r] !== i && (t[n + r] = i, a.style[r] = i)
        }, ns = e => {
            try {
                let t = document.createElement(`canvas`).getContext(`2d`);
                if (t) {
                    t.font = `400 200px "` + e + `", "Libre Baskerville", serif`;
                    let n = t.measureText(`H`).actualBoundingBoxAscent / 200;
                    if (n > .5 && n < .95) return n
                }
            } catch {}
            return .73
        }, rs = (e, t, n) => {
            let r = e[`w` + t],
                i = e[`wi` + t],
                a = e[`wp` + t];
            return !r || !i || !a ? {
                base: n * .8,
                width: n * 3
            } : (r.style.fontSize = n.toFixed(1) + `px`, r.style.setProperty(`--hpxs`, Math.max(1.5, n * .007).toFixed(2) + `px`), {
                base: i.offsetTop + a.offsetTop,
                width: i.offsetWidth
            })
        }, is = (e, t) => {
            let n = e[`w` + t],
                r = e[`wi` + t];
            return !n || !r ? 300 : (n.style.fontSize = `100px`, Math.max(40, r.offsetWidth))
        }, as = e => {
            if (!e || typeof document > `u`) return null;
            let t = [];
            try {
                t = Array.from(document.querySelectorAll(`[data-framer-name="` + e.replace(/"/g, ``) + `"]`))
            } catch {
                return null
            }
            for (let e of t) {
                let t = e.getBoundingClientRect();
                if (t.width > 4 && t.height > 4) return e
            }
            return null
        }, os = {
            heel: .8,
            plain: 1.06,
            ball: .5,
            pa: 1,
            pb: 1,
            sauce: .72,
            crown: .82,
            press: 1.14,
            jetL: .72,
            jetR: .36,
            cloud: 1.5
        };

function Ko(e) {
    let {
        S: t,
        R: n,
        el: r
    } = e, i = {}, a = es(r, i), o = {
        pa: .092,
        pb: .205,
        sauce: .322,
        crown: .392
    }, c = -1, l = !0, u = os.ball * .99, d = .4, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0, x = 0, S = 1, C = 99, ee = !1, w = 2, T = 1.2, E = 0, D = 1, O = os.ball, k = [0, 0, 0], A = [0, 0, 0], j = null, M = 0, N = 1, P = 60, F = [], I = .55, te = .8, L = .93, ne = (e, t, n, r = {}) => a(e, `translate3d(` + t.toFixed(2) + `px,` + (_ - n * g).toFixed(2) + `px,0) translate(-50%,-100%) ` + (r.rc ? `scale(` + (r.sx ?? 1).toFixed(4) + `,` + (r.sy ?? 1).toFixed(4) + `) translateY(-50%) rotate(` + (r.rot ?? 0).toFixed(3) + `deg) translateY(50%)` : `rotate(` + (r.rot ?? 0).toFixed(3) + `deg) scale(` + (r.sx ?? 1).toFixed(4) + `,` + (r.sy ?? 1).toFixed(4) + `)`), r.op ?? 1), re = (e, t, n, r, i) => a(e, `translate3d(` + t.toFixed(2) + `px,` + (_ + n).toFixed(2) + `px,0) translate(-50%,-50%) scale(` + r.toFixed(4) + `)`, i);
    return {
        layout: (o, c) => {
            if (E = o, D = c, m = t.offsetWidth, h = t.offsetHeight, !m || !h) return;
            let l = m < 700 || m < h * .9;
            t.classList.toggle(`hpx-port`, l), ee = l, t.classList.toggle(`hpx-narrow`, m < 380), t.classList.add(`hpx-on`), te = l ? .9 : .8, L = l ? .965 : .93, I = l ? .5 : .55;
            let ne = ns(e.font),
                re = [0, 1, 2].map(e => is(r, e)),
                ie = Math.max(40, Math.min(h * (l ? .2 : .3) / ne, m * (l ? .86 : .9) * 100 / Math.max(re[0], re[1], re[2])));
            v = ie * ne;
            let R = e.nums ? Math.min(m - 40, l ? 420 : 620) : Math.min(m - 24, l ? 380 : 640),
                z = 0;
            for (let e = 0; e < 3; e++) {
                let t = r[`scap` + e];
                t && (t.style.width = R + `px`, z = Math.max(z, t.offsetHeight))
            }
            let B = l ? 16 : 24,
                ae = 0,
                V = 0;
            if (l) {
                let e = Math.max(76, h * .08),
                    t = h - Math.max(92, h * .118);
                g = Math.max(100, Math.min(m * .66, h * .36, (t - e - 6 - v - B - z) / 1.06)), V = (e + t) / 2 - (.648 * g + v + B + z) / 2 + .648 * g, V = Math.min(Math.max(V, e + 6 + 1.05 * g), t - v - B - z), ae = Math.round(V + v), V = ae - v
            } else ae = h - Math.max(48, h * .07) - z - B, V = ae - v, g = Math.max(120, Math.min(m * .4, (V - 96) / .74));
            x = V, S = Math.max(1, n.offsetHeight - h), _ = V + g * .012;
            let oe = r.press,
                se = oe && oe.naturalWidth ? oe.naturalHeight / oe.naturalWidth : .495;
            C = (_ - Math.max(76, h * .08) - 10) / g - os.press * se;
            let ce = ie * .45,
                H = 0;
            for (let e = 0; e < 3; e++) {
                let t = rs(r, e, ie),
                    n = r[`w` + e];
                A[e] = t.width, k[e] = H + t.width / 2, n && (n.style.left = H.toFixed(1) + `px`, n.style.top = (ae - t.base).toFixed(1) + `px`, n.style.transformOrigin = `50% ` + t.base.toFixed(1) + `px`);
                let i = r[`scap` + e];
                i && (i.style.left = (k[e] - R / 2).toFixed(1) + `px`, i.style.top = (ae + B).toFixed(1) + `px`), H += t.width + ce
            }
            y = m * .012, O = os.ball;
            let le = r.ball;
            u = O * (le && le.naturalWidth ? le.naturalHeight / le.naturalWidth : .99), p = _ - O * .95 * g, f = 0, e.entry === `fade` && E > 0 && E < D && (f = Zo((p - Math.max(28, h * .045)) * D / E, 0, h * .6)), b = Zo((_ - O * 1.04 * g - 56) / g, .12, .62), d = Zo(Math.min(.62, (_ - Math.max(76, h * .08) - 22) / g - O), .14, .62), w = _ / g + .08, T = _ / g + .08;
            for (let e in os) {
                let t = r[e];
                t && (t.style.width = (os[e] * g).toFixed(1) + `px`)
            }
            let ue = r.fly;
            r.ball && (r.ball.style.width = (O * g).toFixed(1) + `px`), ue && (ue.style.width = (O * g).toFixed(1) + `px`);
            for (let e of [`sh0`, `sh2`]) {
                let t = r[e];
                t && (t.style.width = (g * 1.02).toFixed(1) + `px`, t.style.height = (g * .085).toFixed(1) + `px`, t.style.filter = `blur(` + (g * .012).toFixed(1) + `px)`)
            }
            if (j = e.entry === `line` ? as(e.band) : null, j) {
                let e = j.getBoundingClientRect().top + s.scrollY;
                M = Math.max(0, e - s.innerHeight * .96), N = E - (1 - te) * D, e > E - 8 || N - M < 160 ? j = null : P = Math.max(44, Math.min(j.offsetHeight * (l ? 1.2 : 1.55), O * g * .6))
            }
            j || (a(`fly`, ``, 0), a(`flysh`, ``, 0));
            let de = j ? as(`Burgers`) : null;
            F = de ? Array.from(de.querySelectorAll(`[data-framer-name]`)) : [];
            let fe = r.flysh;
            fe && (fe.style.width = (P * 1.15).toFixed(1) + `px`, fe.style.height = (P * .24).toFixed(1) + `px`, fe.style.filter = `blur(` + Math.max(2, P * .05).toFixed(1) + `px)`);
            for (let e in i) delete i[e]
        },
        update: (t, s, ie, R = 1) => {
            if (!m) return;
            let z = e.entry === `fade`;
            if (!z || R <= 0) c = -1;
            else if (c < 0) {
                let e = (p - f * Zo(1 - s)) / g + u + .04;
                c = Zo(e, .34, 1.25), l = e <= 1.25
            }
            let B = c > 0 ? c : .34,
                ae = .25 * Math.sqrt(B / .34),
                V = .12,
                oe = V + ae,
                se = z ? Zo((R - V) / ae) : 1,
                ce = z ? l ? +(R > V) : X.out2(Zo((R - V) / (.3 * ae))) : 1,
                H = z ? .05 * X.in2(se) * (1 - Z(R, oe, oe + .022)) : 0,
                le = z ? Z(R, oe, oe + .03, X.out2) * (1 - Z(R, oe + .03, oe + .225, X.out3)) : 0,
                ue = z ? B * (1 - (.3 * se + .7 * se * se)) : 0,
                de = z ? X.out2(Zo(R / .5)) : 1,
                fe = .1,
                pe = Z(t, fe, .3),
                me = Z(t, .08, fe, X.io2) * (1 - Z(t, fe, .122, X.out2)),
                he = Z(t, .296, .318, X.io2) * (1 - Z(t, .318, .36, X.io2)),
                ge = .05 * (Z(t, fe, .122, X.io2) * (1 - Z(pe, .12, .42, X.io2)) + Z(pe, .7, .95, X.io2) * (1 - Z(t, .288, .304, X.io2))),
                _e = t < .08 ? Q(k[0] - y, k[0] + y, t / .08) : t < .34 ? Q(k[0] + y, k[1] - y, X.tz(Z(t, .08, .34))) : t < .54 ? Q(k[1] - y, k[1] + y, Z(t, .34, .54)) : t < .84 ? Q(k[1] + y, k[2] - y, X.tz(Z(t, .54, .84))) : Q(k[2] - y, k[2] + y, Z(t, .84, 1));
            ts(r, i, `track`, `transform`, `translate3d(` + (m / 2 - _e).toFixed(2) + `px,` + (-f * Zo(1 - s)).toFixed(2) + `px,0)`), ts(r, i, `track`, `opacity`, `1`);
            let ve = .455,
                U = Z(t, .385, ve, X.tz),
                ye = U - Z(t, .47, .56, X.back),
                be = Z(t, .955, .972, X.out2) - Z(t, .972, 1, X.out3),
                xe = z ? .6 * le : Z(s, te, te + .035, X.out2) - Z(s, te + .035, Math.min(te + .11, .995), X.out3),
                Se = u,
                W = 2.45 * os.ball / O,
                Ce = .15 * os.ball / O,
                we = [.05 * xe * v, (.2 * ye + .03 * he) * v, .035 * be * v],
                Te = ie - E,
                Ee = .06 * S,
                De = Math.min((x + v * .5 - .96 * h) / Math.max(.2, 1 - f / Math.max(1, D)), Ee - .4 * h),
                Oe = z ? Z(Te, De, Ee) : Z(s, .3, te);
            for (let e = 0; e < 3; e++) {
                let t = e === 0 ? Oe : Zo((_e + y - (k[e] - A[e])) / A[e]);
                ts(r, i, `wf` + e, `clipPath`, t >= 1 ? `none` : `inset(0px ` + ((1 - t) * 100).toFixed(2) + `% 0px 0px)`);
                let n = e === 0 ? xe * .05 : e === 1 ? ye * .2 + he * .03 : be * .035;
                ts(r, i, `w` + e, `transform`, Math.abs(n) < 5e-4 ? `none` : `scale(` + (1 + n * .22).toFixed(4) + `,` + (1 - n).toFixed(4) + `)`);
                let a = Zo(Math.abs(k[e] - _e) / (m * .55));
                ts(r, i, `scap` + e, `opacity`, (de * (ee ? Zo(1 - Math.abs(k[e] - _e) / (m * .42)) : 1 - a * .75)).toFixed(3)), ts(r, i, `w` + e, `opacity`, de >= .999 ? `1` : de.toFixed(3))
            }
            let ke = -we[0] / g,
                Ae = -we[1] / g,
                je = -we[2] / g,
                G = 1;
            if (j) {
                let e = Z(ie, M, N),
                    t = m + P * .75,
                    r = m / 2 + y;
                if (G = Z(e, I, 1), ie > M + .5 && s < L) {
                    let i = n.getBoundingClientRect(),
                        o = j.getBoundingClientRect(),
                        s = 0,
                        c = 1;
                    try {
                        let e = /matrix\(([^)]+)\)/.exec(getComputedStyle(j).transform || ``);
                        if (e) {
                            let t = e[1].split(`,`).map(parseFloat);
                            s = Math.atan2(t[1], t[0]), c = Math.hypot(t[0], t[1]) || 1
                        }
                    } catch {}
                    let l = j.offsetHeight * c,
                        u = o.left + o.width / 2 - i.left,
                        d = o.top + o.height / 2 - i.top,
                        f = e => d - l / 2 / Math.cos(s) + (e - u) * Math.tan(s),
                        p = m * .78,
                        h = -1,
                        v = i.left + m / 2;
                    for (let e of F) {
                        let t = e.getBoundingClientRect();
                        t.width > 8 && t.width < m * .9 && t.left < v && t.right > v && (h = Math.max(h, t.right - i.left))
                    }
                    h > 0 && (p = h + P * .6), p = Math.min(Math.max(p, m / 2 + P), m - P * .55);
                    let y = G > 0 ? Q(p, r, X.out2(G)) : Q(t, p, Z(e, 0, I)),
                        b = f(y),
                        x = Q(b + 2 + P * .08, _ + we[0], G ** 1.6) - P * .2 * Math.sin(Math.PI * Z(G, 0, .36)),
                        S = O * g,
                        C = -360 * Math.max(1, Math.round((t - r) / (Math.PI * (P + S) * .5))) * (t - y) / Math.max(1, t - r),
                        ee = Q(P / S, 1, X.io2(G));
                    a(`fly`, `translate3d(` + y.toFixed(2) + `px,` + x.toFixed(2) + `px,0) translate(-50%,-100%) scale(` + (ee * (1 + .1 * xe)).toFixed(4) + `,` + (ee * (1 - .12 * xe)).toFixed(4) + `) translateY(-50%) rotate(` + (C % 360).toFixed(3) + `deg) translateY(50%)`, 1);
                    let w = G > 0 ? p : y;
                    a(`flysh`, `translate3d(` + w.toFixed(2) + `px,` + (f(w) + 1).toFixed(2) + `px,0) translate(-50%,-50%) scale(` + Q(1, .6, Z(G, 0, .2)).toFixed(4) + `)`, .85 * (1 - Z(G, 0, .2)))
                } else a(`fly`, ``, 0), a(`flysh`, ``, 0)
            }
            let Me = Se + .025,
                Ne = Z(t, .475, .62, X.tz),
                K = Q(Math.min(w, Me + .8, Math.max(ee ? Me + .25 : Me + .22, C)), Me, Z(t, .3, .375, X.out3));
            K = Q(K, .052, U), K = Q(K, Math.min(.752, Math.max(.3, C)), Ne);
            let Pe = j || z ? 1 : Z(s, .2, te, X.in2),
                Fe = Qo(pe, .14),
                Ie = Q(k[0], k[1], Fe),
                Le = 4 * d * Fe * (1 - Fe),
                Re = 360 * X.io2(pe),
                ze = k[0] + A[0] / 2,
                Be = k[1] - A[1] / 2,
                Ve = Ie > ze && Ie < Be ? Math.min(Ie - ze, Be - Ie) : 0,
                He = Be > ze ? Zo(Ve / ((Be - ze) * .5)) : 0,
                Ue = z ? ce : j ? +(s >= L) : +(s > .2),
                We = H + ge - .1 * me - .11 * le - .1 * he,
                Ge = (1 - .6 * (H + ge) + .08 * me + .09 * le + .08 * he) * (z ? 1 : 1 + .1 * xe),
                Ke = (1 + We) * (z ? 1 : 1 - .12 * xe),
                qe = Q(T, 0, Pe) + ue + Le + ke * (1 - pe) + Ae * (he > 0 ? 1 : U),
                Je = U > 0 ? Zo((1 - (K + Ae - qe) / Se) / (1 - Ce)) : 0,
                Ye = _ - (qe + Se) * g - f * Zo(1 - s),
                Xe = Math.max(10, Se * g * .3),
                Ze = z && R < 1 && Ye < 2 + Xe ? `linear-gradient(180deg,transparent ` + ((2 - Ye) / Math.max(.5, Ke)).toFixed(1) + `px,#000 ` + ((2 + Xe - Ye) / Math.max(.5, Ke)).toFixed(1) + `px)` : `none`;
            ts(r, i, `ball`, `webkitMaskImage`, Ze), ts(r, i, `ball`, `maskImage`, Ze), ne(`ball`, Ie, qe, {
                rc: !0,
                rot: Re,
                sx: Q(Ge, W, Je),
                sy: Q(Ke, Ce, Je),
                op: Ue * (1 - Z(t, .434, ve))
            });
            let Qe = z ? de : j ? Z(G, .45, 1) : Z(Pe, .35, 1),
                $e = Math.max(Le / Math.max(.01, d), z ? ue / Math.max(.01, B) : 0);
            re(`sh0`, Ie, 0, .34 * (s < 1 && !z ? Q(.55, 1, Qe) : 1) * (1 - .45 * $e) * (1 + .3 * xe + .18 * le + .15 * he), (z || s < 1 ? Qe : 1) * (1 - $e) * (1 - $e) * (1 - He) * (1 - U)), ne(`press`, k[1], K + Ae, {
                rot: Q(0, -1.5, Ne),
                op: Z(t, .3, .327) * (1 - Z(t, .54, .62))
            });
            let et = .4235,
                tt = Z(t, et, .4585, X.out2) * (1 - Z(t, .47, .56)),
                nt = Q(.55, 1.08, Z(t, et, .52, X.out3));
            ne(`jetL`, k[1] - .82 * g, -.115 + Ae, {
                op: tt * .85,
                sx: nt * .9
            }), ne(`jetR`, k[1] + .61 * g, -.085 + Ae, {
                op: tt * .65,
                sx: -Q(.5, .82, Z(t, et, .52, X.out3)),
                sy: .8,
                rot: -5
            });
            let rt = Z(t, .56, .82),
                it = X.tz(rt),
                at = Q(k[1], k[2], it),
                ot = Z(t, .82, .85),
                st = 4 * b * .85 * rt * (1 - rt),
                ct = Math.sin(rt * Math.PI);
            ne(`plain`, at, Q(-.02 + Ae, .075, rt) + st, {
                sx: Q(.5, 1, U) * Q(1, .945, rt),
                sy: Q(1.5, 1, U) * Q(1, .72, ct),
                rot: ct * -9,
                op: Z(t, .42000000000000004, .441) * (1 - ot)
            }), ne(`heel`, k[2], je, {
                op: de
            }), re(`sh2`, k[2], 0, .84, .9 * de), ne(`pa`, k[2], o.pa + je, {
                op: ot
            });
            let lt = Z(t, .805, .85, X.out2) * (1 - Z(t, .87, .95));
            ne(`cloud`, k[2] + .02 * g, -.04, {
                op: lt * .9,
                sy: Q(.6, 1.15, Z(t, .805, .95)),
                sx: Q(.85, 1.05, Z(t, .805, .95))
            });
            let ut = (e, n) => Z(t, e, n, X.tz),
                dt = (e, n) => Z(t, e, e + (n - e) * .35),
                ft = e => Zo(_ / g - e - .45, .2, .45),
                pt = ut(.83, .895),
                mt = ut(.86, .925),
                ht = ut(.89, .955),
                gt = 1 - .04 * Math.max(0, be);
            ne(`pb`, k[2], Q(o.pb + ft(o.pb), o.pb, pt) * (pt < 1 ? 1 : gt) + je, {
                op: dt(.83, .895),
                rot: Q(-5, 0, pt)
            }), ne(`sauce`, k[2], Q(o.sauce + ft(o.sauce), o.sauce, mt) * (mt < 1 ? 1 : gt) + je, {
                op: dt(.86, .925),
                rot: Q(4, 0, mt)
            }), ne(`crown`, k[2], Q(o.crown + ft(o.crown), o.crown, ht) * (ht < 1 ? 1 : gt) + je, {
                op: dt(.89, .955),
                rot: Q(-4, 0, ht),
                sy: .94
            })
        },
        release: () => {},
        introY: () => e.entry === `fade` ? (h - 8 - (p + .62 * O * g)) / Math.max(.2, 1 - f / Math.max(1, D)) : 1e9
    }
}

/**
 * Monte la scène sur le DOM rendu par PressLine.astro.
 * @param {HTMLElement} root  conteneur haut (360vh) qui défile
 * @param {HTMLElement} stage scène collante (100vh)
 */
export function mountPressLine(root, stage, opts = {}) {
  const el = {};
  root.querySelectorAll('[data-ref]').forEach((n) => (el[n.dataset.ref] = n));
  const font = opts.font || 'Le7 Display';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const fixed = reduced ? 1 : null;
  const c = Ko({ R: root, S: stage, el, font, entry: fixed === null ? opts.entry || 'fade' : 'drop', band: opts.band || '', nums: !!opts.nums });
  let l = 1, u = 1, p = 0;
  const measure = () => {
    u = Math.max(1, stage.offsetHeight);
    l = Math.max(1, root.offsetHeight - u);
    p = Math.max(0, root.getBoundingClientRect().top + s.scrollY);
  };
  const progress = () => Zo(-root.getBoundingClientRect().top / l, -Math.max(u, p) / l, 1);
  let b = fixed === null ? 0 : 1, x = -1;
  const C = performance.now();
  const intro = (e, t) => {
    b >= 1 || (x < 0 && -t * l <= c.introY() && (x = t > .03 ? e - 1e5 : e + (e - C < 500 ? 750 : 40)), b = x < 0 ? 0 : Zo((e - x) / 1500));
  };
  const draw = (e) => c.update(Zo(e), Zo(1 + e * l / u), Math.max(0, p + e * l), b);
  let T = 0, E = 0, D = 0, O = 0;
  const frame = (e) => {
    const t = Math.min(.05, Math.max(.001, (e - D) / 1e3));
    D = e;
    E = progress();
    T = fine ? T + (E - T) * (1 - Math.exp(-t * 14)) : E;
    intro(e, E);
    if (Math.abs(T - E) < 2e-4) {
      T = E;
      draw(T);
      if (b >= 1 || x < 0) { O = 0; return; }
      O = requestAnimationFrame(frame);
    } else {
      draw(T);
      O = requestAnimationFrame(frame);
    }
  };
  const kick = () => { O ||= (D = performance.now(), requestAnimationFrame(frame)); };
  const relayout = () => {
    measure();
    c.layout(p, u);
    fixed !== null && (T = E = fixed);
    draw(T);
    fixed === null && kick();
  };
  measure();
  c.layout(p, u);
  T = E = fixed === null ? progress() : fixed;
  draw(T);
  fixed === null && kick();
  if (fixed === null) {
    s.addEventListener('scroll', kick, { passive: true });
    s.addEventListener('resize', relayout);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(relayout);
      ro.observe(stage);
      ro.observe(root);
      document.body && ro.observe(document.body);
    }
  }
  const fonts = document.fonts;
  if (fonts && fonts.ready) {
    if (fixed === null) fonts.ready.then(relayout);
    else Promise.all([fonts.ready, fonts.load('400 100px "' + font + '"').catch(() => null)]).then(relayout);
  }
  root.querySelectorAll('img.hpx-l').forEach((img) => { if (!img.complete) img.addEventListener('load', relayout, { once: true }); });
}
