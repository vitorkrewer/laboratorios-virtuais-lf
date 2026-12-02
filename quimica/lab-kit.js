/* Kit compartilhado dos simuladores de Química: números em pt-BR, canvas, controles, gráficos,
   dados dos elementos (Z = 1 a 36 e alguns mais pesados), leitor de fórmulas e cálculo de pH.
   Carregado por cada livro antes do labs.js; expõe MATH.qk. */
window.MATH = window.MATH || {};

MATH.qk = (function () {
    'use strict';

    const $ = (s, r) => (r || document).querySelector(s);
    const TAU = Math.PI * 2;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const lerp = (a, b, u) => a + (b - a) * u;
    const SANS = '"Plus Jakarta Sans", sans-serif', MONO = '"JetBrains Mono", monospace';
    const F = (w, s, mono) => w + ' ' + s + 'px ' + (mono ? MONO : SANS);
    const visible = el => !!(el && el.offsetParent && el.closest('.lab-panel.active'));
    const cell = (lab, val, wide) => '<div' + (wide ? ' class="wide"' : '') + '><span>' + lab + '</span><b>' + val + '</b></div>';

    /* números: nf(1234.5, 1) → "1.234,5"; sci(3.2e-8) → "3,2 × 10⁻⁸" */
    const nf = (x, d) => (Math.abs(x) < 1e-12 ? 0 : x).toLocaleString('pt-BR', { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: 0 });
    const SUP = { '-': '⁻', '+': '⁺', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
    const sup = n => String(n).split('').map(ch => SUP[ch] || ch).join('');
    const sub = n => String(n).split('').map(ch => SUB[ch] || ch).join('');
    function sci(x, d, lo, hi) {
        if (!Number.isFinite(x)) return '∞';
        if (x === 0) return '0';
        d = d === undefined ? 3 : d; lo = lo === undefined ? -2 : lo; hi = hi === undefined ? 5 : hi;
        let e = Math.floor(Math.log10(Math.abs(x)));
        if (e >= lo && e <= hi) return nf(x, Math.max(0, d - 1 - e));
        let m = x / Math.pow(10, e);
        if (Math.abs(+m.toFixed(d - 1)) >= 10) { m /= 10; e += 1; }
        return m.toFixed(d - 1).replace('.', ',').replace(/,?0+$/, '') + ' × 10' + sup(e);
    }
    /* fórmula com subscritos: "C6H12O6" → "C₆H₁₂O₆"; cargas depois de ^: "SO4^2-" → "SO₄²⁻" */
    const pretty = f => String(f).replace(/\^([0-9]*[+-])/g, (m, c) => sup(c)).replace(/([A-Za-z\)\]])(\d+)/g, (m, a, n) => a + sub(n));

    function canvas2d(cv, bg) {
        const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = Math.round(r.width), H = Math.round(r.height);
        if (!W || !H) return null;
        if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
        const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
        c.fillStyle = bg || '#05070f'; c.fillRect(0, 0, W, H);
        return { c, W, H };
    }
    function label(c, txt, x, y, color, font, align, base) {
        c.save(); c.font = font || F(600, 12); c.textAlign = align || 'left'; c.textBaseline = base || 'middle';
        c.lineWidth = 3; c.strokeStyle = 'rgba(5,7,15,.85)'; c.strokeText(txt, x, y); c.fillStyle = color; c.fillText(txt, x, y); c.restore();
    }
    function ink(c, txt, x, y, color, font, align) {
        c.save(); c.font = font || F(700, 12); c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(txt, x, y); c.restore();
    }
    function arrowPx(c, x0, y0, x1, y1, color, w) {
        const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), hd = Math.min(9, L * 0.45);
        if (L < 1) return;
        c.save(); c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w || 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - hd * 0.6 * Math.cos(a), y1 - hd * 0.6 * Math.sin(a)); c.stroke();
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - hd * Math.cos(a - 0.42), y1 - hd * Math.sin(a - 0.42)); c.lineTo(x1 - hd * Math.cos(a + 0.42), y1 - hd * Math.sin(a + 0.42)); c.closePath(); c.fill();
        c.restore();
    }
    function ball(c, x, y, r, col) {
        const g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
        g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(0.25, col); g.addColorStop(1, shade(col, -0.45));
        c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
    function shade(hex, k) {
        const n = parseInt(hex.slice(1), 16), f = v => clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255);
        return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')';
    }
    function rng(seed) {
        let a = seed >>> 0;
        return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }
    const gauss = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * r()); };

    function seg(name, opts, sel) {
        return '<div class="ctl seg" role="radiogroup" style="flex-wrap:wrap;gap:6px 12px">' + opts.map(o => '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (String(o[0]) === String(sel) ? ' checked' : '') + '> ' + o[1] + '</label>').join('') + '</div>';
    }
    const radio = (root, name) => { const el = root.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; };
    const slider = (id, lab, min, max, step, val) => '<div class="ctl"><label>' + lab + ' <output id="' + id + 'v"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
    const select = (id, lab, opts, sel) => '<div class="ctl"><label for="' + id + '">' + lab + '</label><select id="' + id + '">' + opts.map(o => '<option value="' + o[0] + '"' + (String(o[0]) === String(sel) ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div>';
    const check = (id, lab, on) => '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '> ' + lab + '</label></div>';
    const button = (id, icon, lab) => '<button class="btn small" id="' + id + '" type="button"><i class="fa-solid ' + icon + '"></i> ' + lab + '</button>';
    /* esqueleto padrão de um simulador */
    function frame(root, pre, side, notes, tall) {
        root.innerHTML = '<div class="lab-grid"><div class="lab-stage' + (tall ? ' tall' : '') + '"><canvas id="' + pre + 'cv"></canvas></div><div class="lab-side">' + side +
            '<div class="readout" id="' + pre + 'out"></div></div></div><div class="lab-under">' + notes.map(n => '<div class="lab-note"><strong>' + n[0] + '</strong> ' + n[1] + '</div>').join('') + '</div>';
        return k => $('#' + pre + k, root);
    }
    function animator(cv, step) {
        const st = { on: false, raf: 0, last: 0 };
        function loop(ts) {
            if (!st.on || !visible(cv)) { st.raf = 0; st.last = 0; return; }
            const dt = st.last ? Math.min(0.1, (ts - st.last) / 1000) : 0;
            st.last = ts; step(dt, ts / 1000); st.raf = requestAnimationFrame(loop);
        }
        return {
            get on() { return st.on; },
            start() { st.on = true; if (!st.raf) { st.last = 0; st.raf = requestAnimationFrame(loop); } },
            stop() { st.on = false; },
            kick() { if (st.on && !st.raf) { st.last = 0; st.raf = requestAnimationFrame(loop); } }
        };
    }
    function observe(cv, fn) { if (window.ResizeObserver) new ResizeObserver(() => fn()).observe(cv); }

    /* gráfico: moldura com eixos; devolve g.X(x), g.Y(y) */
    function graphFrame(c, R, xl, yl, xmin, xmax, ymin, ymax, opts) {
        opts = opts || {};
        const g = { x0: R.x + 46, x1: R.x + R.w - 10, y0: R.y + R.h - 22, y1: R.y + 20 };
        c.fillStyle = '#070b16'; c.fillRect(R.x, R.y, R.w, R.h);
        c.strokeStyle = 'rgba(148,163,184,.18)'; c.strokeRect(R.x + 0.5, R.y + 0.5, R.w - 1, R.h - 1);
        g.X = x => g.x0 + (x - xmin) / (xmax - xmin) * (g.x1 - g.x0); g.Y = v => g.y0 - (v - ymin) / (ymax - ymin) * (g.y0 - g.y1);
        c.lineWidth = 1;
        const xs = opts.xstep || (xmax - xmin) / 5, xd = opts.xd === undefined ? 1 : opts.xd;
        for (let t = xmin, i = 0; t <= xmax + 1e-9; t += xs, i++) { c.strokeStyle = 'rgba(148,163,184,.10)'; c.beginPath(); c.moveTo(g.X(t), g.y0); c.lineTo(g.X(t), g.y1); c.stroke(); if (i % (opts.xevery || 1) === 0) label(c, nf(t, xd), g.X(t), g.y0 + 10, '#64748b', F(500, 9, true), 'center'); }
        const ys = opts.ystep || (ymax - ymin) / 4, yd = opts.yd === undefined ? 1 : opts.yd;
        for (let v = ymin; v <= ymax + 1e-9; v += ys) { c.strokeStyle = 'rgba(148,163,184,.10)'; c.beginPath(); c.moveTo(g.x0, g.Y(v)); c.lineTo(g.x1, g.Y(v)); c.stroke(); label(c, nf(v, yd), g.x0 - 5, g.Y(v), '#64748b', F(500, 9, true), 'right'); }
        label(c, yl, R.x + 6, R.y + 10, '#cbd5e1', F(700, 10));
        if (xl) label(c, xl, g.x1, g.y0 - 9, '#64748b', F(500, 9), 'right');
        return g;
    }
    function plotLine(c, g, pts, col, w, dash) {
        if (!pts.length) return;
        c.save(); c.beginPath(); c.rect(g.x0, g.y1 - 4, g.x1 - g.x0, g.y0 - g.y1 + 4); c.clip();
        c.strokeStyle = col; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath();
        pts.forEach((p, i) => i ? c.lineTo(g.X(p[0]), g.Y(p[1])) : c.moveTo(g.X(p[0]), g.Y(p[1]))); c.stroke(); c.restore();
    }

    /* ---------- elementos ----------
       [Z, símbolo, nome, massa atômica padrão (IUPAC, valor convencional), grupo, período, categoria,
        eletronegatividade de Pauling (0 = não definida), 1ª energia de ionização (kJ/mol),
        raio covalente (pm, Cordero et al. 2008; baixo spin para Mn, Fe e Co), isótopos estáveis ou de vida muito longa] */
    const RAW = [
        [1, 'H', 'Hidrogênio', 1.008, 1, 1, 'nm', 2.20, 1312, 31, [1, 2]],
        [2, 'He', 'Hélio', 4.0026, 18, 1, 'ng', 0, 2372, 28, [3, 4]],
        [3, 'Li', 'Lítio', 6.94, 1, 2, 'alk', 0.98, 520, 128, [6, 7]],
        [4, 'Be', 'Berílio', 9.0122, 2, 2, 'ae', 1.57, 900, 96, [9]],
        [5, 'B', 'Boro', 10.81, 13, 2, 'met', 2.04, 801, 84, [10, 11]],
        [6, 'C', 'Carbono', 12.011, 14, 2, 'nm', 2.55, 1086, 76, [12, 13]],
        [7, 'N', 'Nitrogênio', 14.007, 15, 2, 'nm', 3.04, 1402, 71, [14, 15]],
        [8, 'O', 'Oxigênio', 15.999, 16, 2, 'nm', 3.44, 1314, 66, [16, 17, 18]],
        [9, 'F', 'Flúor', 18.998, 17, 2, 'hal', 3.98, 1681, 57, [19]],
        [10, 'Ne', 'Neônio', 20.180, 18, 2, 'ng', 0, 2081, 58, [20, 21, 22]],
        [11, 'Na', 'Sódio', 22.990, 1, 3, 'alk', 0.93, 496, 166, [23]],
        [12, 'Mg', 'Magnésio', 24.305, 2, 3, 'ae', 1.31, 738, 141, [24, 25, 26]],
        [13, 'Al', 'Alumínio', 26.982, 13, 3, 'pt', 1.61, 578, 121, [27]],
        [14, 'Si', 'Silício', 28.085, 14, 3, 'met', 1.90, 787, 111, [28, 29, 30]],
        [15, 'P', 'Fósforo', 30.974, 15, 3, 'nm', 2.19, 1012, 107, [31]],
        [16, 'S', 'Enxofre', 32.06, 16, 3, 'nm', 2.58, 1000, 105, [32, 33, 34, 36]],
        [17, 'Cl', 'Cloro', 35.45, 17, 3, 'hal', 3.16, 1251, 102, [35, 37]],
        [18, 'Ar', 'Argônio', 39.95, 18, 3, 'ng', 0, 1521, 106, [36, 38, 40]],
        [19, 'K', 'Potássio', 39.098, 1, 4, 'alk', 0.82, 419, 203, [39, 40, 41]],
        [20, 'Ca', 'Cálcio', 40.078, 2, 4, 'ae', 1.00, 590, 176, [40, 42, 43, 44, 46, 48]],
        [21, 'Sc', 'Escândio', 44.956, 3, 4, 'tm', 1.36, 633, 170, [45]],
        [22, 'Ti', 'Titânio', 47.867, 4, 4, 'tm', 1.54, 659, 160, [46, 47, 48, 49, 50]],
        [23, 'V', 'Vanádio', 50.942, 5, 4, 'tm', 1.63, 651, 153, [50, 51]],
        [24, 'Cr', 'Cromo', 51.996, 6, 4, 'tm', 1.66, 653, 139, [50, 52, 53, 54]],
        [25, 'Mn', 'Manganês', 54.938, 7, 4, 'tm', 1.55, 717, 139, [55]],
        [26, 'Fe', 'Ferro', 55.845, 8, 4, 'tm', 1.83, 762, 132, [54, 56, 57, 58]],
        [27, 'Co', 'Cobalto', 58.933, 9, 4, 'tm', 1.88, 760, 126, [59]],
        [28, 'Ni', 'Níquel', 58.693, 10, 4, 'tm', 1.91, 737, 124, [58, 60, 61, 62, 64]],
        [29, 'Cu', 'Cobre', 63.546, 11, 4, 'tm', 1.90, 745, 132, [63, 65]],
        [30, 'Zn', 'Zinco', 65.38, 12, 4, 'tm', 1.65, 906, 122, [64, 66, 67, 68, 70]],
        [31, 'Ga', 'Gálio', 69.723, 13, 4, 'pt', 1.81, 579, 122, [69, 71]],
        [32, 'Ge', 'Germânio', 72.630, 14, 4, 'met', 2.01, 762, 120, [70, 72, 73, 74, 76]],
        [33, 'As', 'Arsênio', 74.922, 15, 4, 'met', 2.18, 947, 119, [75]],
        [34, 'Se', 'Selênio', 78.971, 16, 4, 'nm', 2.55, 941, 120, [74, 76, 77, 78, 80, 82]],
        [35, 'Br', 'Bromo', 79.904, 17, 4, 'hal', 2.96, 1140, 120, [79, 81]],
        [36, 'Kr', 'Criptônio', 83.798, 18, 4, 'ng', 3.00, 1351, 116, [78, 80, 82, 83, 84, 86]]
    ];
    /* elementos mais pesados usados em fórmulas (só massa) */
    const HEAVY = { Rb: 85.468, Sr: 87.62, Ag: 107.87, Sn: 118.71, I: 126.90, Ba: 137.33, Pt: 195.08, Au: 196.97, Hg: 200.59, Pb: 207.2, U: 238.03 };
    const CAT = { nm: 'não metal', ng: 'gás nobre', alk: 'metal alcalino', ae: 'metal alcalinoterroso', met: 'semimetal', hal: 'halogênio', tm: 'metal de transição', pt: 'outro metal' };
    const CCOL = { nm: '#34d399', ng: '#a78bfa', alk: '#f87171', ae: '#fb923c', met: '#2dd4bf', hal: '#facc15', tm: '#60a5fa', pt: '#94a3b8' };
    const EL = RAW.map(r => ({ Z: r[0], s: r[1], name: r[2], m: r[3], g: r[4], p: r[5], cat: r[6], en: r[7], ie: r[8], rc: r[9], iso: r[10] }));
    const MASS = {}; EL.forEach(e => { MASS[e.s] = e.m; }); Object.assign(MASS, HEAVY);
    /* cores CPK aproximadas para modelos de bolas */
    const CPK = { H: '#e5e7eb', C: '#4b5563', N: '#3b82f6', O: '#ef4444', F: '#86efac', Cl: '#22c55e', Br: '#b45309', I: '#7c3aed', S: '#facc15', P: '#f97316', B: '#fca5a5', Na: '#a78bfa', K: '#a78bfa', Mg: '#4ade80', Ca: '#4ade80', Fe: '#f97316', Cu: '#d97706', Zn: '#94a3b8', Al: '#cbd5e1', Si: '#fbbf24', Xe: '#60a5fa' };

    /* ordem de Madelung (diagrama de Linus Pauling) */
    const SUBS = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
    const CAP = { s: 2, p: 6, d: 10, f: 14 };
    function config(n) {
        const out = []; let left = n;
        for (const s of SUBS) { if (left <= 0) break; const k = Math.min(CAP[s[1]], left); out.push([s, k]); left -= k; }
        return out;
    }
    const configStr = n => config(n).map(([s, k]) => s + sup(k)).join(' ');
    function shells(n) { const sh = []; config(n).forEach(([s, k]) => { const i = +s[0] - 1; sh[i] = (sh[i] || 0) + k; }); for (let i = 0; i < sh.length; i++) sh[i] = sh[i] || 0; return sh; }

    /* ---------- leitor de fórmulas: "Ca(OH)2", "CuSO4·5H2O", "Fe2(SO4)3" ---------- */
    function parseFormula(f) {
        const src = String(f).replace(/\s+/g, '').replace(/[·•*.]/g, '·');
        if (!src) throw new Error('vazia');
        const parts = src.split('·');
        const total = {};
        parts.forEach(part => {
            const mm = /^(\d+)(.*)$/.exec(part), mult = mm ? +mm[1] : 1, body = mm ? mm[2] : part;
            let i = 0;
            function group() {
                const acc = {};
                while (i < body.length) {
                    const ch = body[i];
                    if (ch === '(' || ch === '[') { i++; const inner = group(); if (body[i] !== ')' && body[i] !== ']') throw new Error('parêntese sem fechar'); i++; const n = num(); for (const k in inner) acc[k] = (acc[k] || 0) + inner[k] * n; }
                    else if (ch === ')' || ch === ']') return acc;
                    else if (/[A-Z]/.test(ch)) { let s = ch; i++; while (i < body.length && /[a-z]/.test(body[i])) { s += body[i]; i++; } if (!(s in MASS)) throw new Error('elemento desconhecido: ' + s); const n = num(); acc[s] = (acc[s] || 0) + n; }
                    else throw new Error('caractere inesperado: ' + ch);
                }
                return acc;
            }
            function num() { let s = ''; while (i < body.length && /\d/.test(body[i])) { s += body[i]; i++; } return s ? +s : 1; }
            const g = group(); if (i < body.length) throw new Error('parêntese sobrando');
            for (const k in g) total[k] = (total[k] || 0) + g[k] * mult;
        });
        return total;
    }
    const molarMass = f => { const c = typeof f === 'string' ? parseFormula(f) : f; let m = 0; for (const k in c) m += MASS[k] * c[k]; return m; };

    /* ---------- pH: balanço de carga resolvido por bissecção em log[H+] ----------
       sistema: { Ca: ácido forte (mol/L), Cb: base forte, weak: [{ C, pKa, z }] } com z = 0 para ácido HA,
       z = 1 para a base conjugada já protonada (ex.: NH4+). Água a 25 °C, Kw = 1e-14. */
    function pH(sys) {
        const Kw = 1e-14;
        function charge(h) {
            let pos = h + (sys.Cb || 0), neg = Kw / h + (sys.Ca || 0);
            (sys.weak || []).forEach(w => {
                const Ka = Math.pow(10, -w.pKa), fA = Ka / (Ka + h); /* fração desprotonada */
                if (w.kind === 'acid') neg += w.C * fA;            /* HA → A⁻ */
                else pos += w.C * (1 - fA);                         /* B (base) ⇌ BH⁺: protonada = 1 − fA */
                if (w.salt) pos += w.salt;                          /* cátion espectador do sal (Na⁺ de NaA) */
                if (w.saltNeg) neg += w.saltNeg;                    /* ânion espectador (Cl⁻ de BHCl) */
            });
            return pos - neg;
        }
        let lo = -1, hi = 15;
        for (let k = 0; k < 80; k++) { const mid = (lo + hi) / 2; if (charge(Math.pow(10, -mid)) > 0) lo = mid; else hi = mid; }
        return (lo + hi) / 2;
    }
    /* cor de indicadores (rgb) em função do pH */
    const mix = (a, b, u) => 'rgb(' + a.map((v, i) => Math.round(lerp(v, b[i], clamp(u, 0, 1)))).join(',') + ')';
    const IND = {
        fenolftaleina: { name: 'Fenolftaleína', lo: 8.2, hi: 10, a: [240, 240, 245], b: [236, 72, 153] },
        metila: { name: 'Alaranjado de metila', lo: 3.1, hi: 4.4, a: [220, 38, 38], b: [250, 204, 21] },
        bromotimol: { name: 'Azul de bromotimol', lo: 6.0, hi: 7.6, a: [234, 179, 8], b: [37, 99, 235] }
    };
    const indColor = (id, p) => { const d = IND[id]; return mix(d.a, d.b, (p - d.lo) / (d.hi - d.lo)); };
    /* repolho roxo (antocianinas): faixas aproximadas */
    const CABBAGE = [[0, [200, 30, 60]], [3, [230, 70, 130]], [5, [170, 80, 170]], [7, [110, 70, 170]], [8, [60, 90, 200]], [10, [40, 160, 140]], [12, [170, 200, 50]], [14, [230, 200, 40]]];
    function cabbage(p) { for (let i = 1; i < CABBAGE.length; i++) if (p <= CABBAGE[i][0]) { const a = CABBAGE[i - 1], b = CABBAGE[i]; return mix(a[1], b[1], (p - a[0]) / (b[0] - a[0])); } return mix(CABBAGE[7][1], CABBAGE[7][1], 0); }

    return { $, TAU, clamp, lerp, F, visible, cell, nf, sci, sup, sub, pretty, canvas2d, label, ink, arrowPx, ball, shade, rng, gauss,
        seg, radio, slider, select, check, button, frame, animator, observe, graphFrame, plotLine,
        EL, MASS, CAT, CCOL, CPK, config, configStr, shells, parseFormula, molarMass, pH, IND, indColor, cabbage, mix };
})();
