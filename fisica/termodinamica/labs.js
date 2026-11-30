/* Termodinâmica: simuladores Partículas, Aquecimento, Isolamento, Gás no pistão, Motor e Entropia.
   Física simples e honesta: integração numérica passo a passo (Euler semi-implícito ou RK4), unidades do SI. */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';

    const $ = (s, r) => (r || document).querySelector(s);
    const D2R = Math.PI / 180, TAU = Math.PI * 2;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const lerp = (a, b, u) => a + (b - a) * u;
    const smooth = u => u * u * (3 - 2 * u);
    const cell = (lab, val, wide) => '<div' + (wide ? ' class="wide"' : '') + '><span>' + lab + '</span><b>' + val + '</b></div>';
    const visible = el => !!(el && el.offsetParent && el.closest('.lab-panel.active'));
    const SANS = '"Plus Jakarta Sans", sans-serif', MONO = '"JetBrains Mono", monospace';
    const F = (w, s, mono) => w + ' ' + s + 'px ' + (mono ? MONO : SANS);

    /* números em pt-BR: nf(1234.5, 1) → "1.234,5"; sci(3.2e8) → "3,2 × 10⁸" */
    const nf = (x, d) => (Math.abs(x) < 1e-12 ? 0 : x).toLocaleString('pt-BR', { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: 0 });
    const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    const sup = n => String(n).split('').map(ch => SUP[ch] || ch).join('');
    function sci(x, d, lo, hi) {
        if (!Number.isFinite(x)) return '∞';
        if (x === 0) return '0';
        d = d === undefined ? 2 : d; lo = lo === undefined ? -2 : lo; hi = hi === undefined ? 5 : hi;
        let e = Math.floor(Math.log10(Math.abs(x)));
        if (e >= lo && e <= hi) return nf(x, Math.max(0, d - 1 - e));
        let m = x / Math.pow(10, e);
        if (Math.abs(+m.toFixed(d - 1)) >= 10) { m /= 10; e += 1; }
        return m.toFixed(d - 1).replace('.', ',').replace(/,0+$/, '') + ' × 10' + sup(e);
    }
    /* intervalos de tempo em anos, com a unidade mais legível */
    function years(y) {
        const big = (v, one, many) => { const d = v >= 100 ? 0 : 1, s = nf(v, d); return s + ' ' + (+v.toFixed(d) < 2 ? one : many) + ' de anos'; };
        if (y >= 1e9) return big(y / 1e9, 'bilhão', 'bilhões');
        if (y >= 1e6) return big(y / 1e6, 'milhão', 'milhões');
        if (y >= 1e3) return nf(y / 1e3, y >= 1e4 ? 0 : 1) + ' mil anos';
        return nf(y, y < 10 ? 1 : 0) + (y > 0 && y < 2 ? ' ano' : ' anos');
    }
    function duration(s) {
        if (s < 1e-3) return nf(s * 1e6, 0) + ' µs';
        if (s < 1) return nf(s * 1e3, s < 0.01 ? 2 : 1) + ' ms';
        if (s < 120) return nf(s, 2) + ' s';
        if (s < 7200) return nf(s / 60, 1) + ' min';
        if (s < 172800) return nf(s / 3600, 1) + ' h';
        if (s < 3.156e7 * 2) return nf(s / 86400, 1) + ' dias';
        return years(s / 3.156e7);
    }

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
    /* texto sem contorno, para rótulos escuros sobre blocos coloridos */
    function ink(c, txt, x, y, color, font) {
        c.save(); c.font = font || F(600, 12); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(txt, x, y); c.restore();
    }
    function arrowPx(c, x0, y0, x1, y1, color, w) {
        const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), hd = Math.min(9, L * 0.45);
        if (L < 1) return;
        c.save(); c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w || 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - hd * 0.6 * Math.cos(a), y1 - hd * 0.6 * Math.sin(a)); c.stroke();
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - hd * Math.cos(a - 0.42), y1 - hd * Math.sin(a - 0.42)); c.lineTo(x1 - hd * Math.cos(a + 0.42), y1 - hd * Math.sin(a + 0.42)); c.closePath(); c.fill();
        c.restore();
    }
    /* gerador pseudoaleatório determinístico (mulberry32) */
    function rng(seed) {
        let a = seed >>> 0;
        return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }
    const gauss = r => { let u = 0, v = 0; while (!u) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); };
    /* cor aproximada de um corpo negro à temperatura T (K) */
    function bb(T) {
        const t = clamp(T, 1000, 40000) / 100;
        const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
        const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
        const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
        return [clamp(r, 0, 255) | 0, clamp(g, 0, 255) | 0, clamp(b, 0, 255) | 0];
    }
    const rgba = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a === undefined ? 1 : a) + ')';
    function seg(name, opts, sel) {
        return '<div class="ctl seg" role="radiogroup" style="flex-wrap:wrap;gap:6px 12px">' + opts.map(o => '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (String(o[0]) === String(sel) ? ' checked' : '') + '> ' + o[1] + '</label>').join('') + '</div>';
    }
    const radio = (root, name) => { const el = root.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; };
    /* laço de animação que pausa quando o painel do simulador não está visível */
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
    function hullFill(c, pts) {
        /* casca convexa (cadeia monótona) de pontos [x, y] */
        const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        if (p.length < 3) return;
        const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const lo = [], up = [];
        for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
        for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
        const h = lo.slice(0, -1).concat(up.slice(0, -1));
        c.beginPath(); h.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill();
    }

    /* ---------- gráficos ---------- */
    function graphFrame(c, R, xl, yl, xmax, ymin, ymax, opts) {
        opts = opts || {};
        const g = { x0: R.x + 44, x1: R.x + R.w - 10, y0: R.y + R.h - 22, y1: R.y + 18 };
        c.fillStyle = '#070b16'; c.fillRect(R.x, R.y, R.w, R.h);
        c.strokeStyle = 'rgba(148,163,184,.18)'; c.strokeRect(R.x + 0.5, R.y + 0.5, R.w - 1, R.h - 1);
        g.X = t => g.x0 + t / xmax * (g.x1 - g.x0); g.Y = v => g.y0 - (v - ymin) / (ymax - ymin) * (g.y0 - g.y1);
        c.lineWidth = 1;
        const xs = opts.xstep || 1; for (let t = 0; t <= xmax + 1e-9; t += xs) { c.strokeStyle = 'rgba(148,163,184,.10)'; c.beginPath(); c.moveTo(g.X(t), g.y0); c.lineTo(g.X(t), g.y1); c.stroke(); if (opts.xlabels !== false && (t / xs) % (opts.xevery || 2) === 0) label(c, nf(t), g.X(t), g.y0 + 9, '#64748b', F(500, 9, true), 'center'); }
        const ys = opts.ystep || (ymax - ymin) / 4; for (let v = ymin; v <= ymax + 1e-9; v += ys) { c.strokeStyle = Math.abs(v) < 1e-9 ? 'rgba(148,163,184,.45)' : 'rgba(148,163,184,.10)'; c.beginPath(); c.moveTo(g.x0, g.Y(v)); c.lineTo(g.x1, g.Y(v)); c.stroke(); label(c, nf(v, 1), g.x0 - 5, g.Y(v), '#64748b', F(500, 9, true), 'right'); }
        label(c, yl, R.x + 6, R.y + 9, '#cbd5e1', F(700, 10));
        if (xl) label(c, xl, g.x1, g.y0 - 8, '#64748b', F(500, 9), 'right');
        return g;
    }
    function plotLine(c, g, pts, col, w, dash) {
        if (!pts.length) return;
        c.strokeStyle = col; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath();
        pts.forEach((p, i) => i ? c.lineTo(g.X(p[0]), g.Y(p[1])) : c.moveTo(g.X(p[0]), g.Y(p[1]))); c.stroke(); c.setLineDash([]);
    }

    /* ---------- auxiliares comuns ---------- */
    /* cor de temperatura: 0 = azul frio, 1 = vermelho quente */
    function heatCol(u, a) {
        u = clamp(u, 0, 1);
        const stops = [[0, [59, 130, 246]], [0.35, [125, 211, 252]], [0.55, [253, 224, 71]], [0.75, [251, 146, 60]], [1, [239, 68, 68]]];
        let i = 0; while (i < stops.length - 2 && u > stops[i + 1][0]) i++;
        const [u0, c0] = stops[i], [u1, c1] = stops[i + 1], k = (u - u0) / (u1 - u0);
        return rgba([0, 1, 2].map(j => Math.round(c0[j] + (c1[j] - c0[j]) * k)), a);
    }
    /* caixa de partículas 2D (discos iguais, colisões elásticas). Unidades: caixa em px, velocidade em px/s */
    function makeGas(n, box, speed, seed) {
        const r = rng(seed || 7), P = [];
        for (let i = 0; i < n; i++) {
            const a = r() * TAU, s = speed * Math.abs(gauss(r) * 0.6 + 1);
            P.push({ x: box.x0 + 6 + r() * (box.x1 - box.x0 - 12), y: box.y0 + 6 + r() * (box.y1 - box.y0 - 12), vx: s * Math.cos(a), vy: s * Math.sin(a), tag: 0 });
        }
        return P;
    }
    function collide(P, rad) {
        const d2 = 4 * rad * rad;
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
            const a = P[i], b = P[j]; if (a.side !== b.side) continue;
            const dx = b.x - a.x, dy = b.y - a.y, q = dx * dx + dy * dy;
            if (q > d2 || q === 0) continue;
            const dvx = b.vx - a.vx, dvy = b.vy - a.vy, dot = dvx * dx + dvy * dy;
            if (dot >= 0) continue; /* já se afastando */
            const k = dot / q; a.vx += k * dx; a.vy += k * dy; b.vx -= k * dx; b.vy -= k * dy;
        }
    }
    const ke = p => (p.vx * p.vx + p.vy * p.vy) / 2;
    const meanKE = L => L.length ? L.reduce((s, p) => s + ke(p), 0) / L.length : 0;
    function scaleKE(p, k) { const e = ke(p); if (e > 1e-9) { const f = Math.sqrt(Math.max(0, k) / e); p.vx *= f; p.vy *= f; } else { const a = Math.random() * TAU, s = Math.sqrt(2 * Math.max(0, k)); p.vx = s * Math.cos(a); p.vy = s * Math.sin(a); } }

    /* =====================================================================
       1. TEMPERATURA E AGITAÇÃO (contato térmico, sólido que dilata, gás)
       ===================================================================== */
    function initParticulas(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="pa-cv" aria-label="Partículas se agitando"></canvas></div>' +
              '<div class="lab-side">' +
                seg('pa-mode', [['contato', 'contato térmico'], ['solido', 'sólido que dilata'], ['gas', 'gás e velocidades']], 'contato') +
                '<div id="pa-cbox">' +
                  '<div class="ctl"><label>Partículas em A (quente) <output id="pa-nav"></output></label><input type="range" id="pa-na" min="10" max="90" step="5" value="30"></div>' +
                  '<div class="ctl"><label>Partículas em B (fria) <output id="pa-nbv"></output></label><input type="range" id="pa-nb" min="10" max="90" step="5" value="30"></div>' +
                  '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="pa-ins"> parede isolante</label></div>' +
                '</div>' +
                '<div class="ctl" id="pa-tbox" hidden><label>Aquecedor <output id="pa-tv"></output></label><input type="range" id="pa-t" min="0.1" max="1" step="0.01" value="0.4"></div>' +
                '<button class="btn small" id="pa-reset" type="button"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="pa-num"> mostrar números</label></div>' +
                '<div class="readout" id="pa-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Cada bolinha é uma partícula; a cor e a velocidade mostram a agitação (azul, lenta; vermelha, rápida). A <em>temperatura</em> mede a agitação média de cada partícula. O <em>calor</em> é a energia que passa de um lado para o outro porque as temperaturas são diferentes.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> No contato térmico, deixe A com poucas partículas e B com muitas: a temperatura final fica mais perto de qual? Ligue a parede isolante e veja o calor parar. No sólido, aumente o aquecedor e observe a barra crescer. No gás, compare o histograma de velocidades frio e quente.</div>' +
            '</div>';
        const S = k => $('#pa-' + k, root), cv = S('cv');
        const st = { P: [], t: 0, hist: [], heat: 0, mode: '', geo: null, lat: null };
        const T0 = 300, KE0 = 9000; /* agitação média de referência ↔ 300 K */
        const Tof = k => T0 * k / KE0;
        const P = () => ({ mode: radio(root, 'pa-mode'), na: +S('na').value, nb: +S('nb').value, ins: S('ins').checked, th: +S('t').value });
        function geometry(W, H) {
            const top = 34, bot = H * 0.62, mid = W / 2;
            return { top, bot, mid, A: { x0: 10, x1: mid - 3, y0: top, y1: bot }, B: { x0: mid + 3, x1: W - 10, y0: top, y1: bot }, G: { x0: 10, x1: W - 10, y0: top, y1: bot } };
        }
        function reset() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return; const { W, H } = gg, p = P(), g = geometry(W, H);
            st.geo = { W, H, g }; st.t = 0; st.hist = []; st.heat = 0; st.mode = p.mode;
            if (p.mode === 'contato') {
                const A = makeGas(p.na, g.A, Math.sqrt(2 * KE0 * 1.8), 3), B = makeGas(p.nb, g.B, Math.sqrt(2 * KE0 * 0.45), 11);
                A.forEach(q => { q.side = 0; scaleKE(q, KE0 * 1.8 * (0.6 + Math.random() * 0.8)); }); B.forEach(q => { q.side = 1; scaleKE(q, KE0 * 0.45 * (0.6 + Math.random() * 0.8)); });
                st.P = A.concat(B);
            } else if (p.mode === 'gas') { st.P = makeGas(70, g.G, Math.sqrt(2 * KE0), 5); st.P.forEach(q => { q.side = 0; }); }
            else { st.lat = { cols: 14, rows: 6, ph: [] }; for (let i = 0; i < 84; i++) st.lat.ph.push([Math.random() * TAU, Math.random() * TAU, 0.7 + Math.random() * 0.6, 0.7 + Math.random() * 0.6]); }
        }
        function step(dt) {
            if (!st.geo) return; const p = P(), g = st.geo.g, rad = 4.5; dt = Math.min(dt, 0.03); st.t += dt;
            if (p.mode === 'solido') return;
            const n = 3, h = dt / n;
            for (let k = 0; k < n; k++) {
                st.P.forEach(q => {
                    q.x += q.vx * h; q.y += q.vy * h;
                    const b = p.mode === 'contato' ? (q.side ? g.B : g.A) : g.G;
                    if (q.y < b.y0 + rad) { q.y = b.y0 + rad; q.vy = Math.abs(q.vy); }
                    if (q.y > b.y1 - rad) { q.y = b.y1 - rad; q.vy = -Math.abs(q.vy); }
                    if (q.x < b.x0 + rad) { q.x = b.x0 + rad; q.vx = Math.abs(q.vx); if (p.mode === 'contato' && q.side && !p.ins) exchange(q, 0); }
                    if (q.x > b.x1 - rad) {
                        q.x = b.x1 - rad; q.vx = -Math.abs(q.vx);
                        if (p.mode === 'contato' && !q.side && !p.ins) exchange(q, 1);
                    }
                    if (p.mode === 'gas') { /* aquecedor no fundo: parede que devolve a partícula com a agitação escolhida */
                        if (q.y >= b.y1 - rad - 0.01 && q.vy < 0) { const target = KE0 * (0.2 + 2.6 * p.th) * (0.5 + Math.random()); const e = ke(q); scaleKE(q, e + (target - e) * 0.5); }
                    }
                });
                collide(st.P, rad);
            }
            const L = st.P.filter(q => !q.side), R = st.P.filter(q => q.side);
            if (st.t - (st.hist.length ? st.hist[st.hist.length - 1][0] : -1) > 0.1) { st.hist.push([st.t, Tof(meanKE(L)), Tof(meanKE(R))]); if (st.hist.length > 400) st.hist.shift(); }
        }
        /* troca de energia na parede condutora: a partícula que bate divide a diferença com uma partícula do outro lado, encostada na parede */
        function exchange(q, otherSide) {
            const others = st.P.filter(o => o.side === otherSide); if (!others.length) return;
            const o = others[(Math.random() * others.length) | 0], e1 = ke(q), e2 = ke(o), d = 0.35 * (e1 - e2);
            scaleKE(q, e1 - d); scaleKE(o, e2 + d); if (!q.side) st.heat += d; else st.heat -= d;
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (!st.geo || st.geo.W !== W || st.geo.H !== H || st.mode !== p.mode) reset();
            const g = st.geo.g, kmax = KE0 * 3;
            if (p.mode === 'contato') {
                [[g.A, 0, 'A'], [g.B, 1, 'B']].forEach(([b, s, nm]) => {
                    const L = st.P.filter(q => q.side === s), T = Tof(meanKE(L));
                    c.fillStyle = heatCol((T - 100) / 600, 0.13); c.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
                    label(c, nm + ' · ' + (num ? nf(T, 0) + ' K' : (T > 330 ? 'quente' : T < 270 ? 'fria' : 'morna')), (b.x0 + b.x1) / 2, 16, '#e2e8f0', F(700, 12), 'center');
                });
                c.fillStyle = p.ins ? '#a16207' : '#94a3b8'; c.fillRect(g.mid - 3, g.top, 6, g.bot - g.top);
                label(c, p.ins ? 'isolante' : 'parede condutora', g.mid, g.bot + 10, p.ins ? '#fbbf24' : '#94a3b8', F(600, 9), 'center');
            } else if (p.mode === 'gas') {
                const T = Tof(meanKE(st.P)); c.fillStyle = heatCol((T - 100) / 600, 0.1); c.fillRect(g.G.x0, g.G.y0, g.G.x1 - g.G.x0, g.G.y1 - g.G.y0);
                c.fillStyle = heatCol(p.th, 0.9); c.fillRect(g.G.x0, g.G.y1, g.G.x1 - g.G.x0, 6); label(c, 'aquecedor', g.G.x0 + 4, g.G.y1 + 14, '#fbbf24', F(600, 9));
            }
            if (p.mode !== 'solido') st.P.forEach(q => { c.fillStyle = heatCol(ke(q) / kmax); c.beginPath(); c.arc(q.x, q.y, 4.5, 0, TAU); c.fill(); });
            else drawSolid(c, W, H, p, num);
            /* gráfico inferior */
            const R = { x: 0, y: H * 0.62 + 24, w: W, h: H - H * 0.62 - 26 };
            if (p.mode === 'contato') {
                const tmax = Math.max(10, st.t), g2 = graphFrame(c, R, 'tempo (s)', 'temperatura (K)', tmax, 0, 700, { xstep: tmax > 40 ? 10 : 2, xevery: 1, ystep: 100 });
                plotLine(c, g2, st.hist.map(h => [h[0], h[1]]), '#f87171', 2); plotLine(c, g2, st.hist.map(h => [h[0], h[2]]), '#60a5fa', 2);
                const LA = st.P.filter(q => !q.side), LB = st.P.filter(q => q.side), Teq = Tof((LA.reduce((s, q) => s + ke(q), 0) + LB.reduce((s, q) => s + ke(q), 0)) / st.P.length);
                if (num) { c.strokeStyle = 'rgba(253,224,71,.6)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(g2.x0, g2.Y(Teq)); c.lineTo(g2.x1, g2.Y(Teq)); c.stroke(); c.setLineDash([]); label(c, 'equilíbrio previsto', g2.x1 - 4, g2.Y(Teq) - 8, '#fde047', F(600, 9), 'right'); }
            } else if (p.mode === 'gas') {
                const bins = 24, vmax = Math.sqrt(2 * kmax) * 1.6, hb = new Array(bins).fill(0);
                st.P.forEach(q => { const v = Math.hypot(q.vx, q.vy), i = Math.min(bins - 1, (v / vmax * bins) | 0); hb[i]++; });
                const g2 = graphFrame(c, R, 'velocidade', 'quantas partículas', bins, 0, 16, { xstep: 4, xevery: 1, xlabels: false, ystep: 4 });
                hb.forEach((k, i) => { c.fillStyle = heatCol(i / bins); const x0 = g2.X(i), x1 = g2.X(i + 1); c.fillRect(x0 + 1, g2.Y(Math.min(16, k)), x1 - x0 - 2, g2.y0 - g2.Y(Math.min(16, k))); });
            }
            readout(p);
        }
        function drawSolid(c, W, H, p, num) {
            const g = st.geo.g, cols = 14, rows = 6, T = 100 + 900 * p.th, amp = 1.2 + 9 * p.th, sp0 = Math.min((W - 80) / cols, 30), sp = sp0 * (1 + 0.06 * p.th);
            const x0 = W / 2 - sp * (cols - 1) / 2, y0 = (g.top + g.bot) / 2 - sp * (rows - 1) / 2;
            /* contorno do tamanho frio, para comparar */
            const w0 = sp0 * (cols - 1) + 22, wNow = sp * (cols - 1) + 22;
            c.strokeStyle = 'rgba(148,163,184,.5)'; c.setLineDash([4, 4]); c.strokeRect(W / 2 - w0 / 2, y0 - 11, w0, sp0 * (rows - 1) + 22); c.setLineDash([]);
            for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
                const ph = st.lat.ph[j * cols + i], x = x0 + i * sp + amp * Math.sin(st.t * 9 * ph[2] + ph[0]), y = y0 + j * sp + amp * Math.sin(st.t * 9 * ph[3] + ph[1]);
                c.fillStyle = heatCol(p.th); c.beginPath(); c.arc(x, y, 5.5, 0, TAU); c.fill();
            }
            label(c, 'tracejado: tamanho a frio', W / 2, y0 - 22, '#94a3b8', F(600, 10), 'center');
            const R = { x: 0, y: H * 0.62 + 24, w: W, h: H - H * 0.62 - 26 }, bw = (R.w - 80) * 0.8 * wNow / w0;
            c.fillStyle = '#0b1324'; c.fillRect(R.x, R.y, R.w, R.h);
            c.fillStyle = heatCol(p.th, 0.85); c.fillRect(40, R.y + R.h / 2 - 10, bw, 20);
            c.fillStyle = '#e2e8f0'; c.fillRect(40 + (R.w - 80) * 0.8 - 1, R.y + R.h / 2 - 16, 2, 32);
            label(c, num ? 'comprimento: +' + nf((wNow / w0 - 1) * 100, 1) + '% em relação ao frio (exagerado para ver)' : 'a barra cresce com a agitação', W / 2, R.y + R.h / 2 + 26, '#cbd5e1', F(600, 10), 'center');
        }
        function readout(p) {
            const num = S('num').checked;
            S('nav').textContent = p.na; S('nbv').textContent = p.nb; S('tv').textContent = p.th < 0.3 ? 'fraco' : p.th < 0.7 ? 'médio' : 'forte';
            S('cbox').hidden = p.mode !== 'contato'; S('tbox').hidden = p.mode === 'contato';
            if (p.mode === 'contato') {
                const LA = st.P.filter(q => !q.side), LB = st.P.filter(q => q.side), TA = Tof(meanKE(LA)), TB = Tof(meanKE(LB));
                S('out').innerHTML = cell('Temperaturas', num ? 'A ' + nf(TA, 0) + ' K · B ' + nf(TB, 0) + ' K' : (Math.abs(TA - TB) < 25 ? 'praticamente iguais: equilíbrio térmico' : 'A mais quente que B'), true) +
                    cell('Calor que passou de A para B', num ? nf(st.heat / KE0 * 1, 1) + ' unidades' : (st.heat > 0 ? 'energia indo de A para B' : 'ainda nada'), true) +
                    cell('Energia total', 'sempre a mesma: só muda de lado', true);
            } else if (p.mode === 'gas') {
                const T = Tof(meanKE(st.P));
                S('out').innerHTML = cell('Temperatura do gás', num ? nf(T, 0) + ' K' : (T > 400 ? 'quente' : T < 200 ? 'frio' : 'morno'), true) + cell('Velocidades', 'nem todas iguais: há lentas e rápidas; a média sobe com o aquecedor', true);
            } else S('out').innerHTML = cell('O que acontece', 'cada partícula vibra no seu lugar; mais quente, vibra mais e empurra as vizinhas para longe', true) + cell('Na vida real', num ? 'um trilho de aço de 10 m cresce uns 6 mm com 50 °C a mais' : 'a dilatação é pequena, mas tem força enorme', true);
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('reset').addEventListener('click', () => { st.geo = null; draw(); });
        root.querySelectorAll('input[name="pa-mode"]').forEach(r => r.addEventListener('change', () => { st.geo = null; draw(); }));
        ['na', 'nb'].forEach(k => S(k).addEventListener('change', () => { st.geo = null; draw(); }));
        ['na', 'nb', 't'].forEach(k => S(k).addEventListener('input', draw)); ['ins', 'num'].forEach(k => S(k).addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       2. CURVA DE AQUECIMENTO E MISTURAS (água: gelo, líquido e vapor)
       ===================================================================== */
    const WATER = { cg: 2100, ca: 4186, cv: 2010, Lf: 334000, Lv: 2256000 };
    const MATS = { agua: { n: 'água', c: 4186 }, aluminio: { n: 'alumínio', c: 900 }, ferro: { n: 'ferro', c: 450 }, cobre: { n: 'cobre', c: 385 }, oleo: { n: 'óleo de cozinha', c: 2000 } };
    function initAquecimento(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="aq-cv" aria-label="Recipiente sendo aquecido e gráfico de temperatura"></canvas></div>' +
              '<div class="lab-side">' +
                seg('aq-mode', [['curva', 'aquecer gelo até vapor'], ['mistura', 'misturar quente e frio']], 'curva') +
                '<div id="aq-cbox">' +
                  '<div class="ctl"><label>Massa de gelo <output id="aq-mv"></output></label><input type="range" id="aq-m" min="0.1" max="2" step="0.1" value="0.5"></div>' +
                  '<div class="ctl"><label>Potência do fogo <output id="aq-pv"></output></label><input type="range" id="aq-p" min="500" max="3000" step="100" value="1500"></div>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="aq-go" type="button"><i class="fa-solid fa-fire"></i> Acender</button><button class="btn small" id="aq-reset" type="button"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button></div>' +
                '</div>' +
                '<div id="aq-mbox" hidden>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Objeto quente</span>' + seg('aq-mat', Object.keys(MATS).map(k => [k, MATS[k].n]), 'ferro') + '</div>' +
                  '<div class="ctl"><label>Massa do objeto quente <output id="aq-m1v"></output></label><input type="range" id="aq-m1" min="0.1" max="3" step="0.1" value="1"></div>' +
                  '<div class="ctl"><label>Temperatura do objeto quente <output id="aq-t1v"></output></label><input type="range" id="aq-t1" min="40" max="300" step="5" value="200"></div>' +
                  '<div class="ctl"><label>Água fria no balde <output id="aq-m2v"></output></label><input type="range" id="aq-m2" min="0.2" max="5" step="0.1" value="2"></div>' +
                  '<div class="ctl"><label>Temperatura da água <output id="aq-t2v"></output></label><input type="range" id="aq-t2" min="0" max="40" step="1" value="20"></div>' +
                  '<button class="btn small primary" id="aq-mix" type="button"><i class="fa-solid fa-arrow-down"></i> Mergulhar</button>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="aq-num"> mostrar números</label></div>' +
                '<div class="readout" id="aq-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> O fogo entrega energia num ritmo constante. Enquanto o gelo derrete e enquanto a água ferve, a temperatura fica parada: a energia está desmanchando as ligações entre as moléculas, e não agitando mais. Na mistura, o objeto quente perde exatamente o calor que a água ganha.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Antes de acender, preveja qual patamar vai durar mais: derreter ou ferver. Dobre a massa e veja o que muda. Na mistura, mergulhe 1 kg de ferro a 200 °C em 2 kg de água e depois troque por alumínio: qual esquenta mais a água?</div>' +
            '</div>';
        const S = k => $('#aq-' + k, root), cv = S('cv');
        const st = { run: false, E: 0, t: 0, hist: [], mix: null, bub: [] };
        const P = () => ({ mode: radio(root, 'aq-mode'), m: +S('m').value, pw: +S('p').value, mat: radio(root, 'aq-mat'), m1: +S('m1').value, t1: +S('t1').value, m2: +S('m2').value, t2: +S('t2').value });
        /* estado da água a partir da energia entregue (J), partindo de gelo a −20 °C */
        function state(m, E) {
            const W = WATER, e1 = m * W.cg * 20, e2 = e1 + m * W.Lf, e3 = e2 + m * W.ca * 100, e4 = e3 + m * W.Lv;
            if (E < e1) return { T: -20 + E / (m * W.cg), ice: 1, liq: 0, vap: 0, phase: 'gelo esquentando' };
            if (E < e2) { const f = (E - e1) / (m * W.Lf); return { T: 0, ice: 1 - f, liq: f, vap: 0, phase: 'gelo derretendo' }; }
            if (E < e3) return { T: (E - e2) / (m * W.ca), ice: 0, liq: 1, vap: 0, phase: 'água esquentando' };
            if (E < e4) { const f = (E - e3) / (m * W.Lv); return { T: 100, ice: 0, liq: 1 - f, vap: f, phase: 'água fervendo' }; }
            return { T: 100 + (E - e4) / (m * W.cv), ice: 0, liq: 0, vap: 1, phase: 'vapor esquentando' };
        }
        const Etot = m => m * (WATER.cg * 20 + WATER.Lf + WATER.ca * 100 + WATER.Lv + WATER.cv * 20);
        function step(dt) {
            const p = P(); dt = Math.min(dt, 0.05);
            if (p.mode === 'curva' && st.run) {
                const speed = Etot(p.m) / p.pw / 25; /* o processo inteiro passa em ~25 s de tela */
                st.t += dt * speed; st.E += p.pw * dt * speed;
                if (st.E >= Etot(p.m)) { st.E = Etot(p.m); st.run = false; S('go').innerHTML = '<i class="fa-solid fa-fire"></i> Acender'; }
                st.hist.push([st.t, state(p.m, st.E).T]);
            }
            if (p.mode === 'mistura' && st.mix) { const m = st.mix; m.u = Math.min(1, m.u + dt / 4); }
            st.bub.forEach(b => { b.y -= b.v * dt; }); st.bub = st.bub.filter(b => b.y > 0);
        }
        function finalTraw(p) { const c1 = MATS[p.mat].c; return (p.m1 * c1 * p.t1 + p.m2 * WATER.ca * p.t2) / (p.m1 * c1 + p.m2 * WATER.ca); }
        const finalT = p => Math.min(100, finalTraw(p));
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            const sceneH = H * 0.5;
            c.fillStyle = '#0b1324'; c.fillRect(0, 0, W, sceneH);
            if (p.mode === 'curva') drawCurva(c, W, H, sceneH, p, num); else drawMistura(c, W, H, sceneH, p, num);
            readout(p);
        }
        function drawCurva(c, W, H, sceneH, p, num) {
            const s = state(p.m, st.E), bx = W * 0.3, bw = Math.min(180, W * 0.32), by = sceneH - 40, bh = sceneH * 0.6;
            /* fogo */
            if (st.run) for (let i = 0; i < 7; i++) { const x = bx - bw / 2 + (i + 0.5) * bw / 7, f = 10 + 8 * Math.sin(st.t * 0.01 * 37 + i * 2.1 + performance.now() / 90); c.fillStyle = i % 2 ? '#f97316' : '#fbbf24'; c.beginPath(); c.moveTo(x - 7, by + 28); c.quadraticCurveTo(x, by + 28 - f - p.pw / 150, x + 7, by + 28); c.fill(); }
            c.fillStyle = '#475569'; c.fillRect(bx - bw / 2 - 14, by + 6, bw + 28, 6);
            /* recipiente */
            c.strokeStyle = '#cbd5e1'; c.lineWidth = 2; c.beginPath(); c.moveTo(bx - bw / 2, by - bh); c.lineTo(bx - bw / 2, by); c.lineTo(bx + bw / 2, by); c.lineTo(bx + bw / 2, by - bh); c.stroke();
            const fillH = bh * 0.55 * (s.ice + s.liq) * Math.min(1, 0.4 + 0.6 * Math.sqrt(p.m / 2));
            if (s.liq > 0) { c.fillStyle = 'rgba(56,189,248,.55)'; c.fillRect(bx - bw / 2 + 2, by - fillH, bw - 4, fillH - 1); }
            if (s.ice > 0) { const n = Math.max(1, Math.round(8 * s.ice * Math.sqrt(p.m))); for (let i = 0; i < n; i++) { const cs = 14 + 10 * s.ice, x = bx - bw / 2 + 12 + (i * 37 % (bw - 30)), y = by - 6 - cs - (i % 3) * (cs * 0.8); c.fillStyle = 'rgba(224,242,254,.9)'; c.fillRect(x, y, cs, cs); } }
            if (s.phase === 'água fervendo' && Math.random() < 0.6) st.bub.push({ x: bx - bw / 2 + 6 + Math.random() * (bw - 12), y: by - 4, v: 40 + Math.random() * 40 });
            st.bub.forEach(b => { if (b.y > by - fillH) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(b.x, b.y, 3, 0, TAU); c.stroke(); } });
            if (s.vap > 0 || s.phase === 'água fervendo') for (let i = 0; i < 6; i++) { const x = bx - bw / 3 + i * bw / 8, y = by - bh - 10 - ((performance.now() / 20 + i * 30) % 60); c.fillStyle = 'rgba(226,232,240,' + (0.15 + 0.25 * Math.max(s.vap, 0.3)) + ')'; c.beginPath(); c.arc(x, y, 8, 0, TAU); c.fill(); }
            /* termômetro */
            const tx = bx + bw / 2 + 50, ty0 = by - 4, ty1 = 26, Tn = clamp((s.T + 20) / 140, 0, 1);
            c.fillStyle = '#1f2937'; c.fillRect(tx - 6, ty1, 12, ty0 - ty1); c.fillStyle = heatCol(Tn); c.fillRect(tx - 4, ty0 - (ty0 - ty1) * Tn, 8, (ty0 - ty1) * Tn);
            c.beginPath(); c.arc(tx, ty0 + 6, 10, 0, TAU); c.fill();
            [0, 100].forEach(v => { const y = ty0 - (ty0 - ty1) * (v + 20) / 140; c.fillStyle = '#94a3b8'; c.fillRect(tx + 7, y, 8, 1); label(c, v + ' °C', tx + 18, y, '#94a3b8', F(600, 9)); });
            label(c, nf(s.T, 0) + ' °C', tx, 12, '#e2e8f0', F(800, 13), 'center');
            label(c, s.phase, W * 0.72, sceneH * 0.35, '#fde68a', F(700, 14), 'center');
            /* gráfico */
            const R = { x: 0, y: sceneH + 6, w: W, h: H - sceneH - 8 }, tEnd = Etot(p.m) / p.pw / 60;
            const g = graphFrame(c, R, 'tempo (min)', 'temperatura (°C)', Math.max(1, Math.ceil(tEnd)), -20, 120, { xstep: Math.max(1, Math.ceil(tEnd / 10)), xevery: 1, ystep: 20 });
            plotLine(c, g, st.hist.map(h => [h[0] / 60, h[1]]), '#fbbf24', 2.2);
            if (num) { const W0 = WATER, m = p.m; const marks = [[m * W0.cg * 20, 'derrete'], [m * (W0.cg * 20 + W0.Lf), ''], [m * (W0.cg * 20 + W0.Lf + W0.ca * 100), 'ferve']]; marks.forEach(mk => { const x = g.X(mk[0] / p.pw / 60); c.strokeStyle = 'rgba(148,163,184,.3)'; c.beginPath(); c.moveTo(x, g.y0); c.lineTo(x, g.y1); c.stroke(); }); }
        }
        function drawMistura(c, W, H, sceneH, p, num) {
            const Tf = finalT(p), m = st.mix, u = m ? smooth(m.u) : 0, T1 = m ? lerp(m.t1, m.Tf, u) : p.t1, T2 = m ? lerp(m.t2, m.Tf, u) : p.t2;
            const bx = W * 0.4, bw = Math.min(220, W * 0.4), by = sceneH - 16, bh = sceneH * 0.62, wh = bh * clamp(0.3 + p.m2 / 8, 0.3, 0.9);
            c.strokeStyle = '#cbd5e1'; c.lineWidth = 2; c.beginPath(); c.moveTo(bx - bw / 2, by - bh); c.lineTo(bx - bw / 2, by); c.lineTo(bx + bw / 2, by); c.lineTo(bx + bw / 2, by - bh); c.stroke();
            c.fillStyle = heatCol((T2) / 120, 0.55); c.fillRect(bx - bw / 2 + 2, by - wh, bw - 4, wh - 1);
            const sz = 24 + 22 * Math.cbrt(p.m1), oy = m ? lerp(by - bh - sz, by - wh / 2 - sz / 2 + 10, Math.min(1, m.u * 4)) : by - bh - sz - 10;
            c.fillStyle = heatCol(T1 / 300); c.fillRect(bx - sz / 2, oy, sz, sz);
            ink(c, MATS[p.mat].n, bx, oy + sz / 2, '#0f172a', F(800, 10));
            /* termômetros */
            [[W * 0.78, T1, 'objeto', 300], [W * 0.9, T2, 'água', 300]].forEach(([x, T, nm, mx]) => {
                const y0 = sceneH - 20, y1 = 30, k = clamp(T / mx, 0, 1); c.fillStyle = '#1f2937'; c.fillRect(x - 5, y1, 10, y0 - y1); c.fillStyle = heatCol(T / 150); c.fillRect(x - 3, y0 - (y0 - y1) * k, 6, (y0 - y1) * k);
                label(c, nf(T, 0) + ' °C', x, 16, '#e2e8f0', F(700, 11), 'center'); label(c, nm, x, sceneH - 6, '#94a3b8', F(600, 9), 'center');
            });
            /* barras de calor: perdido e ganho */
            const R = { x: 0, y: sceneH + 6, w: W, h: H - sceneH - 8 }; c.fillStyle = '#070b16'; c.fillRect(R.x, R.y, R.w, R.h);
            const c1 = MATS[p.mat].c, Q1 = p.m1 * c1 * (p.t1 - T1), Q2 = p.m2 * WATER.ca * (T2 - p.t2), Qmax = Math.max(1, p.m1 * c1 * (p.t1 - Tf)), bwid = R.w - 250;
            [[Q1, 'calor perdido pelo objeto', '#f87171'], [Q2, 'calor ganho pela água', '#60a5fa']].forEach(([Q, nm, col], i) => {
                const y = R.y + 30 + i * 46; c.fillStyle = col; c.fillRect(160, y, bwid * clamp(Q / Qmax, 0, 1), 22); label(c, nm, 10, y + 11, '#cbd5e1', F(600, 11));
                if (num) label(c, nf(Q / 1000, 1) + ' kJ', 166 + bwid * clamp(Q / Qmax, 0, 1), y + 11, '#e2e8f0', F(700, 11));
            });
            label(c, 'quando as temperaturas se igualam, as duas barras ficam do mesmo tamanho', W / 2, R.y + R.h - 16, '#94a3b8', F(600, 10), 'center');
        }
        function readout(p) {
            const num = S('num').checked;
            S('mv').textContent = nf(p.m, 1) + ' kg'; S('pv').textContent = nf(p.pw, 0) + ' W'; S('m1v').textContent = nf(p.m1, 1) + ' kg'; S('t1v').textContent = p.t1 + ' °C'; S('m2v').textContent = nf(p.m2, 1) + ' kg'; S('t2v').textContent = p.t2 + ' °C';
            S('cbox').hidden = p.mode !== 'curva'; S('mbox').hidden = p.mode !== 'mistura';
            if (p.mode === 'curva') {
                const s = state(p.m, st.E), Wt = WATER, tf = p.m * Wt.Lf / p.pw, tv = p.m * Wt.Lv / p.pw;
                S('out').innerHTML = cell('Agora', s.phase + (s.ice > 0 && s.ice < 1 ? ' (' + nf(s.ice * 100, 0) + '% ainda gelo)' : '') + (s.vap > 0 && s.vap < 1 ? ' (' + nf(s.vap * 100, 0) + '% já virou vapor)' : ''), true) +
                    cell('Tempo de fogo', nf(st.t / 60, 1) + ' min', true) +
                    cell('Duração dos patamares', num ? 'derreter ' + nf(tf / 60, 1) + ' min · ferver tudo ' + nf(tv / 60, 1) + ' min' : 'compare os dois trechos planos do gráfico', true);
            } else {
                const Tf = finalTraw(p);
                S('out').innerHTML = (Tf > 100 ? cell('Atenção', 'a água chegaria a 100 °C e parte dela ferveria: a conta simples deixa de valer (veja calor latente)', true) : '') + cell('Temperatura final', num ? nf(Math.min(Tf, 100), 1) + ' °C' : 'mergulhe e espere', true) +
                    cell('Calor específico do objeto', num ? nf(MATS[p.mat].c, 0) + ' J/(kg·°C) · água: 4 186' : MATS[p.mat].n + (MATS[p.mat].c < 1000 ? ': esquenta e esfria fácil' : ': guarda bastante calor'), true);
            }
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('go').addEventListener('click', () => { st.run = !st.run; S('go').innerHTML = st.run ? '<i class="fa-solid fa-pause"></i> Apagar' : '<i class="fa-solid fa-fire"></i> Acender'; if (st.E >= Etot(P().m)) { st.E = 0; st.t = 0; st.hist = []; } });
        S('reset').addEventListener('click', () => { st.run = false; st.E = 0; st.t = 0; st.hist = []; S('go').innerHTML = '<i class="fa-solid fa-fire"></i> Acender'; });
        S('mix').addEventListener('click', () => { const p = P(); st.mix = { u: 0, t1: p.t1, t2: p.t2, Tf: finalT(p) }; });
        S('m').addEventListener('input', () => { st.run = false; st.E = 0; st.t = 0; st.hist = []; S('go').innerHTML = '<i class="fa-solid fa-fire"></i> Acender'; draw(); });
        ['m1', 't1', 'm2', 't2'].forEach(k => S(k).addEventListener('input', () => { st.mix = null; draw(); }));
        root.querySelectorAll('input[name="aq-mat"],input[name="aq-mode"]').forEach(r => r.addEventListener('change', () => { st.mix = null; draw(); }));
        S('p').addEventListener('input', draw); S('num').addEventListener('change', draw);
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       3. CONDUÇÃO E ISOLAMENTO (colheres no café; parede de uma casa)
       ===================================================================== */
    const RODS = { cobre: { n: 'cobre', k: 400, rho: 8960, c: 385 }, aluminio: { n: 'alumínio', k: 237, rho: 2700, c: 900 }, inox: { n: 'aço inox', k: 16, rho: 8000, c: 500 }, vidro: { n: 'vidro', k: 1.0, rho: 2500, c: 840 }, madeira: { n: 'madeira', k: 0.15, rho: 600, c: 1700 } };
    const WALLS = { tijolo: { n: 'tijolo', k: 0.7, col: '#b45309' }, concreto: { n: 'concreto', k: 1.4, col: '#78716c' }, madeira: { n: 'madeira', k: 0.15, col: '#a16207' }, isopor: { n: 'isopor', k: 0.035, col: '#e2e8f0' }, la: { n: 'lã de rocha', k: 0.04, col: '#fcd34d' }, vidro: { n: 'vidro', k: 1.0, col: '#7dd3fc' }, nada: { n: 'nenhuma', k: 1, col: 'transparent' } };
    function initConducao(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="cd-cv" aria-label="Condução de calor"></canvas></div>' +
              '<div class="lab-side">' +
                seg('cd-mode', [['colher', 'colheres no café'], ['parede', 'parede de uma casa']], 'colher') +
                '<div id="cd-rbox">' +
                  '<div><span class="muted-p" style="font-size:.82rem">Colher da esquerda</span>' + seg('cd-r1', Object.keys(RODS).map(k => [k, RODS[k].n]), 'cobre') + '</div>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Colher da direita</span>' + seg('cd-r2', Object.keys(RODS).map(k => [k, RODS[k].n]), 'inox') + '</div>' +
                  '<button class="btn small" id="cd-reset" type="button"><i class="fa-solid fa-mug-hot"></i> Colheres novas no café</button>' +
                '</div>' +
                '<div id="cd-wbox" hidden>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Camada principal</span>' + seg('cd-w1', ['tijolo', 'concreto', 'madeira', 'vidro'].map(k => [k, WALLS[k].n]), 'tijolo') + '</div>' +
                  '<div class="ctl"><label>Espessura <output id="cd-e1v"></output></label><input type="range" id="cd-e1" min="0.004" max="0.3" step="0.002" value="0.14"></div>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Isolante extra</span>' + seg('cd-w2', ['nada', 'isopor', 'la'].map(k => [k, WALLS[k].n]), 'nada') + '</div>' +
                  '<div class="ctl" id="cd-e2box"><label>Espessura do isolante <output id="cd-e2v"></output></label><input type="range" id="cd-e2" min="0.01" max="0.15" step="0.005" value="0.05"></div>' +
                  '<div class="ctl"><label>Temperatura lá fora <output id="cd-tov"></output></label><input type="range" id="cd-to" min="-15" max="40" step="1" value="5"></div>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="cd-num"> mostrar números</label></div>' +
                '<div class="readout" id="cd-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Na condução, a agitação passa de partícula em partícula, do quente para o frio. Bons condutores (metais) passam o calor depressa; isolantes (madeira, isopor, lã) passam devagar. A cor mostra a temperatura de cada pedaço.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Ponha uma colher de cobre e uma de madeira no café e veja qual cabo esquenta até queimar a mão. Na parede, compare tijolo com vidro e depois acrescente 5 cm de isopor: quanto cai o calor que escapa?</div>' +
            '</div>';
        const S = k => $('#cd-' + k, root), cv = S('cv');
        const N = 50, Lr = 0.2, dx = Lr / N, Tc = 90, Ta = 25;
        const st = { rods: [null, null], t: 0, hist: [], burn: [null, null], flow: [] };
        const P = () => ({ mode: radio(root, 'cd-mode'), r1: radio(root, 'cd-r1'), r2: radio(root, 'cd-r2'), w1: radio(root, 'cd-w1'), e1: +S('e1').value, w2: radio(root, 'cd-w2'), e2: +S('e2').value, to: +S('to').value });
        function resetRods() { st.rods = [new Float64Array(N + 1).fill(Ta), new Float64Array(N + 1).fill(Ta)]; st.t = 0; st.hist = []; st.burn = [null, null]; }
        function step(dt) {
            const p = P(); dt = Math.min(dt, 0.05);
            if (p.mode === 'colher') {
                const warp = 20; /* 1 s de tela = 20 s de café */
                const sim = dt * warp;
                [p.r1, p.r2].forEach((key, j) => {
                    const m = RODS[key], a = m.k / (m.rho * m.c), hl = 10 * 1200 / (m.rho * m.c), hmax = 0.4 * dx * dx / a, n = Math.ceil(sim / hmax), h = sim / n, T = st.rods[j], Tn = new Float64Array(N + 1);
                    for (let k = 0; k < n; k++) {
                        T[0] = Tc; /* ponta mergulhada no café (primeiros 5 cm ficam no líquido) */
                        for (let i = 1; i < N; i++) Tn[i] = T[i] + h * (a * (T[i + 1] - 2 * T[i] + T[i - 1]) / (dx * dx) - hl * (T[i] - Ta));
                        Tn[N] = T[N] + h * (a * 2 * (T[N - 1] - T[N]) / (dx * dx) - hl * (T[N] - Ta)); Tn[0] = Tc;
                        for (let i = 0; i <= N; i++) T[i] = Tn[i];
                    }
                    if (st.burn[j] === null && T[N] >= 45) st.burn[j] = st.t + sim;
                });
                st.t += sim;
                if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] > 5) st.hist.push([st.t, st.rods[0][N], st.rods[1][N]]);
            } else {
                const q = wallFlux(p); st.flow.forEach(f => { f.x += f.v * dt; }); st.flow = st.flow.filter(f => f.x < 1);
                if (Math.random() < Math.min(0.9, Math.abs(q.P) / 400) * dt * 60) st.flow.push({ x: 0, y: Math.random(), v: 0.25 });
            }
        }
        function wallFlux(p) {
            const A = 10, Ti = 22, layers = [[WALLS[p.w1], p.e1]]; if (p.w2 !== 'nada') layers.push([WALLS[p.w2], p.e2]);
            const Rin = 0.13, Rout = 0.04, Rs = layers.map(([m, e]) => e / m.k), Rt = Rin + Rout + Rs.reduce((s, r) => s + r, 0);
            const flux = (Ti - p.to) / Rt; /* W/m² */
            const temps = [Ti - flux * Rin]; Rs.forEach(r => temps.push(temps[temps.length - 1] - flux * r));
            return { P: flux * A, flux, Rt, layers, temps, Ti };
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'colher') drawRods(c, W, H, p, num); else drawWall(c, W, H, p, num);
            readout(p);
        }
        function drawRods(c, W, H, p, num) {
            if (!st.rods[0]) resetRods();
            const sceneH = H * 0.58, cupY = sceneH - 20, cupH = sceneH * 0.36, cupW = Math.min(260, W * 0.6), cx = W / 2;
            c.fillStyle = '#0b1324'; c.fillRect(0, 0, W, sceneH);
            /* xícara */
            c.fillStyle = '#e2e8f0'; c.beginPath(); c.moveTo(cx - cupW / 2, cupY - cupH); c.lineTo(cx - cupW / 2 + 14, cupY); c.lineTo(cx + cupW / 2 - 14, cupY); c.lineTo(cx + cupW / 2, cupY - cupH); c.closePath(); c.fill();
            c.fillStyle = '#78350f'; c.fillRect(cx - cupW / 2 + 6, cupY - cupH + 10, cupW - 12, 10);
            ink(c, 'café a 90 °C', cx, cupY - cupH / 2, '#78350f', F(700, 12));
            /* colheres: inclinadas, 20 cm */
            const Lpx = Math.min(sceneH * 0.85, 300);
            [[p.r1, -1], [p.r2, 1]].forEach(([key, sg], j) => {
                const T = st.rods[j], bx = cx + sg * cupW * 0.18, by = cupY - cupH + 16, ang = -Math.PI / 2 + sg * 0.32;
                for (let i = 0; i < N; i++) {
                    const u0 = i / N, u1 = (i + 1) / N, x0 = bx + Math.cos(ang) * Lpx * u0, y0 = by + Math.sin(ang) * Lpx * u0 + 30, x1 = bx + Math.cos(ang) * Lpx * u1, y1 = by + Math.sin(ang) * Lpx * u1 + 30;
                    c.strokeStyle = heatCol((T[i] - 20) / 75); c.lineWidth = 9; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
                }
                const ex = bx + Math.cos(ang) * Lpx + sg * 8, ey = by + Math.sin(ang) * Lpx + 30;
                label(c, RODS[key].n + (num ? ' · cabo ' + nf(T[N], 0) + ' °C' : ''), ex, ey - 12, '#e2e8f0', F(700, 11), sg < 0 ? 'right' : 'left');
                if (T[N] >= 45) label(c, 'queima a mão!', ex, ey + 6, '#f87171', F(800, 11), sg < 0 ? 'right' : 'left');
            });
            label(c, 'tempo no café: ' + nf(st.t / 60, 1) + ' min (acelerado 20×)', W - 10, 14, '#94a3b8', F(600, 11), 'right');
            const R = { x: 0, y: sceneH + 6, w: W, h: H - sceneH - 8 }, tmax = Math.max(5, Math.ceil(st.t / 60 / 5) * 5);
            const g = graphFrame(c, R, 'tempo (min)', 'temperatura do cabo (°C)', tmax, 20, 90, { xstep: tmax > 20 ? 5 : 1, xevery: tmax > 20 ? 1 : 5, ystep: 10 });
            c.strokeStyle = 'rgba(248,113,113,.5)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(g.x0, g.Y(45)); c.lineTo(g.x1, g.Y(45)); c.stroke(); c.setLineDash([]); label(c, '45 °C: incomoda', g.x1 - 4, g.Y(45) - 8, '#f87171', F(600, 9), 'right');
            plotLine(c, g, st.hist.map(h => [h[0] / 60, h[1]]), '#fbbf24', 2); plotLine(c, g, st.hist.map(h => [h[0] / 60, h[2]]), '#a78bfa', 2);
        }
        function drawWall(c, W, H, p, num) {
            const q = wallFlux(p), sceneH = H * 0.62, x0 = W * 0.38, scale = Math.min(W * 0.5 / 0.45, 900), ws = q.layers.map(([m, e]) => Math.max(6, e * scale)), wt = ws.reduce((s, w) => s + w, 0);
            c.fillStyle = heatCol((22 + 15) / 55, 0.25); c.fillRect(0, 0, x0, sceneH); c.fillStyle = heatCol((p.to + 15) / 55, 0.25); c.fillRect(x0 + wt, 0, W - x0 - wt, sceneH);
            label(c, 'dentro: 22 °C', x0 / 2, 18, '#e2e8f0', F(700, 12), 'center'); label(c, 'fora: ' + p.to + ' °C', x0 + wt + (W - x0 - wt) / 2, 18, '#e2e8f0', F(700, 12), 'center');
            let x = x0; q.layers.forEach(([m, e], i) => { c.fillStyle = m.col; c.fillRect(x, 30, ws[i], sceneH - 40); ink(c, m.n, x + ws[i] / 2, sceneH - 20, '#0f172a', F(700, 9)); x += ws[i]; });
            /* setas de fluxo */
            const dir = q.P >= 0 ? 1 : -1;
            st.flow.forEach(f => { const xx = dir > 0 ? lerp(x0 - 60, x0 + wt + 60, f.x) : lerp(x0 + wt + 60, x0 - 60, f.x), yy = 50 + f.y * (sceneH - 110); c.fillStyle = '#f97316'; c.beginPath(); c.arc(xx, yy, 3, 0, TAU); c.fill(); });
            label(c, Math.abs(q.P) < 1 ? 'sem fluxo de calor' : (dir > 0 ? 'calor escapando →' : '← calor entrando'), W / 2, sceneH - 4 + 0, '#fdba74', F(700, 11), 'center');
            /* perfil de temperatura */
            const R = { x: 0, y: sceneH + 6, w: W, h: H - sceneH - 8 }; c.fillStyle = '#070b16'; c.fillRect(R.x, R.y, R.w, R.h);
            const Ymap = T => R.y + R.h - 14 - (T + 15) / 55 * (R.h - 30), pts = [[0, 22], [x0 - 30, 22], [x0, q.temps[0]]];
            let xx = x0; q.layers.forEach(([m, e], i) => { xx += ws[i]; pts.push([xx, q.temps[i + 1]]); }); pts.push([xx + 30, p.to], [W, p.to]);
            c.strokeStyle = '#fbbf24'; c.lineWidth = 2; c.beginPath(); pts.forEach((pt, i) => i ? c.lineTo(pt[0], Ymap(pt[1])) : c.moveTo(pt[0], Ymap(pt[1]))); c.stroke();
            label(c, 'temperatura através da parede', 8, R.y + 10, '#cbd5e1', F(700, 10));
            if (num) q.temps.forEach((T, i) => { const px = i === 0 ? x0 : x0 + ws.slice(0, i).reduce((s, w) => s + w, 0); label(c, nf(T, 1) + '°', px, Ymap(T) - 9, '#fde68a', F(600, 9), 'center'); });
        }
        function readout(p) {
            const num = S('num').checked;
            S('rbox').hidden = p.mode !== 'colher'; S('wbox').hidden = p.mode !== 'parede'; S('e2box').hidden = p.w2 === 'nada';
            S('e1v').textContent = nf(p.e1 * 100, 1) + ' cm'; S('e2v').textContent = nf(p.e2 * 100, 1) + ' cm'; S('tov').textContent = p.to + ' °C';
            if (p.mode === 'colher') {
                const f = j => st.burn[j] === null ? 'ainda não' : 'em ' + nf(st.burn[j] / 60, 1) + ' min';
                S('out').innerHTML = cell('Cabo de ' + RODS[p.r1].n + ' passa de 45 °C', f(0), true) + cell('Cabo de ' + RODS[p.r2].n + ' passa de 45 °C', f(1), true) +
                    (num ? cell('Condutividade (W/m·K)', RODS[p.r1].n + ' ' + nf(RODS[p.r1].k, 2) + ' · ' + RODS[p.r2].n + ' ' + nf(RODS[p.r2].k, 2), true) : '');
            } else {
                const q = wallFlux(p), kwh = Math.abs(q.P) * 24 * 30 / 1000;
                S('out').innerHTML = cell('Calor que atravessa 10 m² de parede', num ? nf(Math.abs(q.P), 0) + ' W' : (Math.abs(q.P) > 600 ? 'muito' : Math.abs(q.P) > 200 ? 'médio' : 'pouco'), true) +
                    cell('Em um mês (24 h por dia)', num ? nf(kwh, 0) + ' kWh, uns R$ ' + nf(kwh * 0.9, 0) + ' a R$ 0,90 por kWh (valor de exemplo)' : 'ligue "mostrar números"', true) +
                    (num ? cell('Resistência térmica total', nf(q.Rt, 2) + ' m²·K/W', true) : '');
            }
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('reset').addEventListener('click', resetRods);
        root.querySelectorAll('input[name="cd-r1"],input[name="cd-r2"]').forEach(r => r.addEventListener('change', () => { resetRods(); draw(); }));
        root.querySelectorAll('input[name="cd-mode"],input[name="cd-w1"],input[name="cd-w2"]').forEach(r => r.addEventListener('change', () => { if (radio(root, 'cd-w1') === 'vidro' && +S('e1').value > 0.02) S('e1').value = 0.006; draw(); }));
        ['e1', 'e2', 'to'].forEach(k => S(k).addEventListener('input', draw)); S('num').addEventListener('change', draw);
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        resetRods(); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       4. GÁS IDEAL NO PISTÃO (partículas, pressão medida nas paredes)
       ===================================================================== */
    function initGas(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="ga-cv" aria-label="Gás num cilindro com pistão"></canvas></div>' +
              '<div class="lab-side">' +
                seg('ga-mode', [['term', 'em contato com a chama (temperatura controlada)'], ['iso', 'isolado (sem trocar calor)']], 'term') +
                '<div class="ctl"><label>Posição do pistão (volume) <output id="ga-vv"></output></label><input type="range" id="ga-v" min="0.3" max="1" step="0.01" value="0.8"></div>' +
                '<div class="ctl" id="ga-tbox"><label>Temperatura da chama <output id="ga-tv"></output></label><input type="range" id="ga-t" min="100" max="900" step="10" value="300"></div>' +
                '<div class="ctl"><label>Quantidade de gás <output id="ga-nv"></output></label><input type="range" id="ga-n" min="20" max="160" step="10" value="80"></div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small" id="ga-mark" type="button"><i class="fa-solid fa-location-dot"></i> Marcar ponto no gráfico</button><button class="btn small" id="ga-clear" type="button"><i class="fa-solid fa-eraser"></i> Limpar</button></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="ga-num"> mostrar números</label></div>' +
                '<div class="readout" id="ga-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> A pressão é o efeito das batidas das partículas nas paredes. Mais partículas, mais batidas; partículas mais rápidas (mais quentes), batidas mais fortes e mais frequentes; menos espaço, batidas mais frequentes. O medidor faz a média das batidas.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Com a chama, empurre o pistão até a metade do volume e veja a pressão dobrar. Depois dobre a temperatura (em kelvin). No modo isolado, comprima depressa: o pistão que avança acelera as partículas e o gás esquenta, como numa bomba de bicicleta.</div>' +
            '</div>';
        const S = k => $('#ga-' + k, root), cv = S('cv');
        const st = { P: [], geo: null, pist: 0.8, imp: 0, tImp: 0, press: 0, marks: [], n: 0, T: 300 };
        const KperK = 30; /* energia cinética média (px²/s²) por kelvin */
        const P = () => ({ mode: radio(root, 'ga-mode'), v: +S('v').value, T: +S('t').value, n: +S('n').value });
        function build() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return; const { W, H } = gg, p = P();
            const box = { x0: 30, y0: 30, y1: H * 0.56, xmax: W - 40 }; box.L = box.xmax - box.x0;
            st.geo = { W, H, box }; st.pist = p.v; st.n = p.n; st.T = p.T;
            st.P = makeGas(p.n, { x0: box.x0, x1: box.x0 + box.L * p.v, y0: box.y0, y1: box.y1 }, Math.sqrt(2 * KperK * p.T), 9);
            st.P.forEach(q => { q.side = 0; scaleKE(q, KperK * p.T * (0.4 + Math.random() * 1.2)); });
            st.imp = 0; st.tImp = 0; st.press = 0;
        }
        function step(dt) {
            if (!st.geo) return; const p = P(), b = st.geo.box, rad = 2.5; dt = Math.min(dt, 0.03);
            if (p.n !== st.n) { build(); return; }
            /* pistão anda devagar até a posição pedida; velocidade do pistão em px/s */
            const target = p.v, dp = target - st.pist, vmax = 0.6 * dt, move = clamp(dp, -vmax, vmax), vp = move * b.L / dt;
            st.pist += move;
            const xr = b.x0 + b.L * st.pist, n = 3, h = dt / n;
            for (let k = 0; k < n; k++) {
                st.P.forEach(q => {
                    q.x += q.vx * h; q.y += q.vy * h;
                    if (q.y < b.y0 + rad) { q.y = b.y0 + rad; q.vy = Math.abs(q.vy); st.imp += 2 * Math.abs(q.vy); }
                    if (q.y > b.y1 - rad) { q.y = b.y1 - rad; q.vy = -Math.abs(q.vy); st.imp += 2 * Math.abs(q.vy); }
                    if (q.x < b.x0 + rad) { q.x = b.x0 + rad; q.vx = Math.abs(q.vx); st.imp += 2 * Math.abs(q.vx); }
                    if (q.x > xr - rad) { /* parede móvel: reflexão no referencial do pistão */
                        q.x = xr - rad; const rel = q.vx - vp; if (rel > 0) { q.vx = vp - rel; st.imp += 2 * rel; }
                    }
                });
                collide(st.P, rad);
            }
            /* termostato: com a chama, a agitação média é puxada suavemente para a temperatura escolhida */
            if (p.mode === 'term') { const T = Tgas(), lam = Math.sqrt(Math.max(0.5, 1 + dt / 0.4 * (p.T / Math.max(T, 1) - 1))); st.P.forEach(q => { q.vx *= lam; q.vy *= lam; }); }
            st.tImp += dt;
            if (st.tImp > 0.5) { const per = 2 * (b.L * st.pist) + 2 * (b.y1 - b.y0); const pr = st.imp / st.tImp / per; st.press = st.press ? st.press * 0.5 + pr * 0.5 : pr; st.imp = 0; st.tImp = 0; }
        }
        const Tgas = () => meanKE(st.P) / KperK;
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (!st.geo || st.geo.W !== W || st.geo.H !== H) build();
            const b = st.geo.box, xr = b.x0 + b.L * st.pist, T = Tgas();
            c.fillStyle = heatCol((T - 100) / 800, 0.12); c.fillRect(b.x0, b.y0, xr - b.x0, b.y1 - b.y0);
            c.strokeStyle = '#94a3b8'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.xmax + 20, b.y0); c.lineTo(b.x0, b.y0); c.lineTo(b.x0, b.y1); c.lineTo(b.xmax + 20, b.y1); c.stroke();
            if (p.mode === 'term') { c.fillStyle = heatCol((p.T - 100) / 800, 0.9); c.fillRect(b.x0, b.y1 + 2, xr - b.x0, 5); c.fillRect(b.x0 - 7, b.y0, 5, b.y1 - b.y0); label(c, 'chama a ' + p.T + ' K', b.x0, b.y1 + 16, '#fbbf24', F(600, 10)); }
            else label(c, 'paredes isolantes', b.x0, b.y1 + 16, '#94a3b8', F(600, 10));
            c.fillStyle = '#64748b'; c.fillRect(xr, b.y0 + 2, 12, b.y1 - b.y0 - 4); c.fillRect(xr + 12, (b.y0 + b.y1) / 2 - 4, W - xr - 12, 8);
            const kmax = KperK * 900 * 1.6;
            st.P.forEach(q => { c.fillStyle = heatCol(ke(q) / kmax); c.beginPath(); c.arc(q.x, q.y, 3.5, 0, TAU); c.fill(); });
            /* manômetro */
            const pr = st.press, pref = refPress(), u = clamp(pr / (pref * 4), 0, 1), mx = W - 46, my = 22;
            c.strokeStyle = '#cbd5e1'; c.lineWidth = 2; c.beginPath(); c.arc(mx, my + 4, 16, Math.PI, TAU); c.stroke();
            const a = Math.PI + u * Math.PI; c.strokeStyle = '#f87171'; c.beginPath(); c.moveTo(mx, my + 4); c.lineTo(mx + 14 * Math.cos(a), my + 4 + 14 * Math.sin(a)); c.stroke();
            label(c, 'pressão', mx, my + 16, '#94a3b8', F(600, 9), 'center');
            /* gráfico p × V */
            const R = { x: 0, y: H * 0.56 + 26, w: W, h: H - H * 0.56 - 28 };
            const g = graphFrame(c, R, 'volume (fração do cilindro)', 'pressão (relativa)', 1, 0, 4, { xstep: 0.1, xevery: 2, ystep: 1 });
            if (num) { /* isoterma da temperatura atual: p ∝ T/V */ const pts = []; for (let v = 0.25; v <= 1.001; v += 0.01) pts.push([v, Math.min(4, (T / 300) * (0.8 / v) * (st.n / 80))]); plotLine(c, g, pts, 'rgba(167,139,250,.6)', 1.4, [5, 4]); }
            st.marks.forEach(m => { c.fillStyle = heatCol((m[2] - 100) / 800); c.beginPath(); c.arc(g.X(m[0]), g.Y(Math.min(4, m[1])), 4, 0, TAU); c.fill(); });
            c.strokeStyle = '#fde047'; c.lineWidth = 2; c.beginPath(); c.arc(g.X(st.pist), g.Y(Math.min(4, pr / pref)), 6, 0, TAU); c.stroke();
            readout(p, T, pr / pref);
        }
        /* pressão de referência: a do gás com 80 partículas, 300 K e volume 0,8 (vale 1 na escala relativa) */
        function refPress() { const b = st.geo.box; return 1.08 * 80 * KperK * 300 / ((b.L * 0.8 - 5) * (b.y1 - b.y0 - 5)); } /* em 2D: p = N·⟨Ec⟩/A; o fator 1,08 corrige o pequeno excesso medido com discos de tamanho finito */
        function readout(p, T, pr) {
            const num = S('num').checked;
            S('vv').textContent = nf(p.v * 100, 0) + '%'; S('tv').textContent = p.T + ' K (' + (p.T - 273) + ' °C)'; S('nv').textContent = p.n + ' partículas';
            S('tbox').hidden = p.mode !== 'term';
            const ratio = pr * st.pist / (T / 300) / (st.n / 80) / 0.8;
            S('out').innerHTML = cell('Pressão', num ? nf(pr, 2) + ' (relativa)' : (pr > 2 ? 'alta' : pr > 0.7 ? 'média' : 'baixa'), true) +
                cell('Temperatura do gás', num ? nf(T, 0) + ' K' : (T > 450 ? 'quente' : T < 200 ? 'frio' : 'morno'), true) +
                (num ? cell('p·V ÷ (N·T), comparado ao início', nf(ratio, 2) + ' (fica perto de 1: é a lei dos gases)', true) : cell('Dica', 'marque pontos no gráfico em volumes diferentes', true));
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('mark').addEventListener('click', () => { if (!st.geo) return; st.marks.push([st.pist, st.press / refPress(), Tgas()]); });
        S('clear').addEventListener('click', () => { st.marks = []; });
        S('n').addEventListener('change', () => { st.geo = null; draw(); });
        ['v', 't', 'n'].forEach(k => S(k).addEventListener('input', draw)); S('num').addEventListener('change', draw);
        root.querySelectorAll('input[name="ga-mode"]').forEach(r => r.addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => { st.geo = null; draw(); }).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       5. CICLOS: MOTOR E GELADEIRA (gás ideal, diagrama p × V)
       ===================================================================== */
    function initMotor(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="mo-cv" aria-label="Pistão e diagrama pressão por volume de um ciclo"></canvas></div>' +
              '<div class="lab-side">' +
                seg('mo-cyc', [['otto', 'ciclo do motor a gasolina (Otto)'], ['carnot', 'ciclo ideal de Carnot']], 'otto') +
                seg('mo-dir', [['motor', 'motor'], ['gel', 'geladeira (ciclo ao contrário)']], 'motor') +
                '<div class="ctl"><label>Temperatura quente <output id="mo-tqv"></output></label><input type="range" id="mo-tq" min="300" max="2500" step="5" value="1800"></div>' +
                '<div class="ctl"><label>Temperatura fria <output id="mo-tfv"></output></label><input type="range" id="mo-tf" min="250" max="400" step="5" value="300"></div>' +
                '<div class="ctl" id="mo-rbox"><label>Taxa de compressão <output id="mo-rv"></output></label><input type="range" id="mo-r" min="3" max="14" step="0.5" value="9"></div>' +
                '<div class="ctl"><label>Velocidade da animação</label><input type="range" id="mo-sp" min="0.05" max="1" step="0.05" value="0.3"></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="mo-num"> mostrar números</label></div>' +
                '<div class="readout" id="mo-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> O ponto amarelo percorre o ciclo no diagrama pressão × volume enquanto o pistão se move. A área dentro do ciclo é o trabalho útil de cada volta. A barra vermelha é o calor que entra (combustão), a azul o que sai (escapamento e radiador), e a verde o trabalho.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Aumente a taxa de compressão e veja o rendimento subir. Compare com o limite de Carnot, que nenhum motor ultrapassa. Inverta o ciclo para virar geladeira: agora o trabalho entra e o calor sai do lado frio.</div>' +
            '</div>';
        const S = k => $('#mo-' + k, root), cv = S('cv');
        const g = 1.4, Cv = 1 / (g - 1);
        const st = { s: 0 };
        const P = () => ({ cyc: radio(root, 'mo-cyc'), dir: radio(root, 'mo-dir'), tq: +S('tq').value, tf: +S('tf').value, r: +S('r').value, sp: +S('sp').value });
        /* constrói o ciclo: lista de pontos {V, p, T, k} (k = índice do trecho) e os calores de cada trecho */
        function cycle(p) {
            const pts = [], seg = [], push = (V, T, k) => pts.push({ V, T, p: T / V, k });
            if (p.cyc === 'otto') {
                const V1 = 1, V2 = 1 / p.r, T1 = p.tf, T2 = T1 * Math.pow(p.r, g - 1), T3 = Math.max(p.tq, T2 * 1.05), T4 = T3 / Math.pow(p.r, g - 1);
                const n = 60;
                for (let i = 0; i <= n; i++) { const V = V1 + (V2 - V1) * i / n; push(V, T1 * Math.pow(V1 / V, g - 1), 0); }
                for (let i = 0; i <= n; i++) push(V2, T2 + (T3 - T2) * i / n, 1);
                for (let i = 0; i <= n; i++) { const V = V2 + (V1 - V2) * i / n; push(V, T3 * Math.pow(V2 / V, g - 1), 2); }
                for (let i = 0; i <= n; i++) push(V1, T4 + (T1 - T4) * i / n, 3);
                seg.push({ n: 'compressão rápida (sem trocar calor)', Q: 0 }, { n: 'explosão: calor entra', Q: Cv * (T3 - T2) }, { n: 'expansão: o gás empurra o pistão', Q: 0 }, { n: 'escapamento: calor sai', Q: Cv * (T1 - T4) });
                return { pts, seg, eta: 1 - 1 / Math.pow(p.r, g - 1), T3, T2 };
            }
            const VA = 0.12, e = 2.2, k = Math.pow(p.tq / p.tf, 1 / (g - 1)), VB = VA * e, VC = VB * k, VD = VA * k, n = 60;
            for (let i = 0; i <= n; i++) push(VA * Math.pow(e, i / n), p.tq, 0);
            for (let i = 0; i <= n; i++) { const V = VB * Math.pow(k, i / n); push(V, p.tq * Math.pow(VB / V, g - 1), 1); }
            for (let i = 0; i <= n; i++) push(VC * Math.pow(VD / VC, i / n), p.tf, 2);
            for (let i = 0; i <= n; i++) { const V = VD * Math.pow(VA / VD, i / n); push(V, p.tf * Math.pow(VD / V, g - 1), 3); }
            seg.push({ n: 'expansão na temperatura quente: calor entra', Q: p.tq * Math.log(e) }, { n: 'expansão sem trocar calor: esfria', Q: 0 }, { n: 'compressão na temperatura fria: calor sai', Q: -p.tf * Math.log(e) }, { n: 'compressão sem trocar calor: esquenta', Q: 0 });
            return { pts, seg, eta: 1 - p.tf / p.tq };
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked, cy = cycle(p), pts = cy.pts;
            const rev = p.dir === 'gel', idx = Math.floor(st.s) % pts.length, cur = pts[rev ? pts.length - 1 - idx : idx];
            /* pistão à esquerda */
            const pw = Math.min(W * 0.32, 220), cx0 = 20, cy0 = 30, ch = H * 0.5, Vmax = Math.max(...pts.map(q => q.V)), Vmin = Math.min(...pts.map(q => q.V));
            const fill = (cur.V / Vmax) * (pw - 30);
            c.strokeStyle = '#94a3b8'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx0 + pw, cy0); c.lineTo(cx0, cy0); c.lineTo(cx0, cy0 + ch); c.lineTo(cx0 + pw, cy0 + ch); c.stroke();
            const Tmax = Math.max(p.tq, cy.T3 || 0);
            c.fillStyle = heatCol((cur.T - 250) / (Tmax - 250)); c.globalAlpha = 0.6; c.fillRect(cx0 + 2, cy0 + 2, fill, ch - 4); c.globalAlpha = 1;
            c.fillStyle = '#64748b'; c.fillRect(cx0 + 2 + fill, cy0 + 4, 12, ch - 8); c.fillRect(cx0 + 14 + fill, cy0 + ch / 2 - 4, pw - fill, 8);
            label(c, nf(cur.T, 0) + ' K', cx0 + 8, cy0 + 14, '#f8fafc', F(800, 12));
            const sg = cy.seg[cur.k], Qs = rev ? -sg.Q : sg.Q;
            label(c, rev ? 'trecho ao contrário' : sg.n, cx0, cy0 + ch + 16, '#fde68a', F(700, 11));
            if (Qs > 1e-6) arrowPx(c, cx0 + pw / 2, cy0 + ch + 60, cx0 + pw / 2, cy0 + ch + 30, '#f87171', 4);
            if (Qs < -1e-6) arrowPx(c, cx0 + pw / 2, cy0 + ch + 30, cx0 + pw / 2, cy0 + ch + 60, '#60a5fa', 4);
            /* diagrama p × V */
            const R = { x: cx0 + pw + 30, y: 10, w: W - (cx0 + pw + 30) - 6, h: H * 0.62 };
            const pmax = Math.max(...pts.map(q => q.p)); pts.forEach(q => { q.pr = q.p / pmax; });
            const gr = graphFrame(c, R, 'volume', 'pressão (fração da máxima)', Vmax * 1.05, 0, 1.08, { xstep: Vmax / 5, xevery: 10, xlabels: false, ystep: 0.25 });
            c.fillStyle = rev ? 'rgba(96,165,250,.18)' : 'rgba(52,211,153,.18)'; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(gr.X(q.V), gr.Y(q.pr)) : c.moveTo(gr.X(q.V), gr.Y(q.pr))); c.closePath(); c.fill();
            const cols = ['#a78bfa', '#f87171', '#fbbf24', '#60a5fa'];
            for (let k = 0; k < 4; k++) plotLine(c, gr, pts.filter(q => q.k === k).map(q => [q.V, q.pr]), cols[k], 2.2);
            c.fillStyle = '#fde047'; c.beginPath(); c.arc(gr.X(cur.V), gr.Y(cur.pr), 6, 0, TAU); c.fill();
            label(c, rev ? 'sentido anti-horário' : 'sentido horário', R.x + R.w - 8, R.y + 12, '#94a3b8', F(600, 10), 'right');
            /* barras de energia */
            const Qin = cy.seg.filter(q => q.Q > 0).reduce((s, q) => s + q.Q, 0), Qout = -cy.seg.filter(q => q.Q < 0).reduce((s, q) => s + q.Q, 0), Wn = Qin - Qout;
            const B = { x: 10, y: H * 0.62 + 40, w: W - 20, h: H - H * 0.62 - 44 };
            const rows = rev ? [['calor tirado do lado frio', Qout, '#60a5fa'], ['trabalho gasto (motor elétrico)', Wn, '#34d399'], ['calor jogado no lado quente', Qin, '#f87171']]
                : [['calor que entra (quente)', Qin, '#f87171'], ['trabalho útil', Wn, '#34d399'], ['calor jogado fora (frio)', Qout, '#60a5fa']];
            rows.forEach(([nm, v, col], i) => { const y = B.y + i * Math.min(30, B.h / 3); c.fillStyle = col; c.fillRect(190, y, (B.w - 200) * v / Math.max(Qin, 1e-9), 16); label(c, nm, B.x, y + 8, '#cbd5e1', F(600, 11)); });
            readout(p, cy, Qin, Qout, Wn);
        }
        function readout(p, cy, Qin, Qout, Wn) {
            const num = S('num').checked, carnot = 1 - p.tf / p.tq;
            S('tqv').textContent = p.tq + ' K'; S('tfv').textContent = p.tf + ' K (' + (p.tf - 273) + ' °C)'; S('rv').textContent = nf(p.r, 1) + ' : 1'; S('rbox').hidden = p.cyc !== 'otto';
            const eta = Wn / Qin;
            if (p.dir === 'motor') S('out').innerHTML = cell('Rendimento', num ? nf(eta * 100, 1) + '% do calor vira trabalho' : (eta > 0.5 ? 'mais da metade do calor vira trabalho' : 'menos da metade do calor vira trabalho'), true) +
                cell('Limite de Carnot com essas temperaturas', num ? nf(carnot * 100, 1) + '%' : 'nenhum motor passa dele', true) +
                cell('Calor jogado fora', 'sempre existe: é obrigatório pela segunda lei', true);
            else S('out').innerHTML = cell('Eficiência da geladeira (COP)', num ? nf(Qout / Wn, 2) + ' (calor tirado ÷ trabalho gasto)' : 'quanto calor sai do frio por unidade de energia gasta', true) +
                cell('Como bomba de calor', num ? nf(Qin / Wn, 2) + ' (calor entregue ÷ trabalho gasto)' : 'entrega mais calor do que a energia que consome', true) +
                cell('Observação', 'geladeira real: lado frio perto de −18 °C (255 K) e lado quente perto de 37 °C (310 K); os valores reais ficam abaixo deste ideal', true);
        }
        const anim = animator(cv, dt => { st.s += dt * 240 * P().sp; draw(); });
        ['tq', 'tf', 'r', 'sp'].forEach(k => S(k).addEventListener('input', draw)); S('num').addEventListener('change', draw);
        root.querySelectorAll('input[name="mo-dir"]').forEach(r => r.addEventListener('change', () => {
            st.s = 0;
            if (radio(root, 'mo-dir') === 'gel') { root.querySelector('input[name="mo-cyc"][value="carnot"]').checked = true; S('tq').value = 310; S('tf').value = 255; }
            else { S('tq').value = radio(root, 'mo-cyc') === 'carnot' ? 600 : 1800; S('tf').value = 300; }
            draw();
        }));
        /* Carnot com temperaturas muito diferentes fica fino demais para ver; começa com 600 K e 300 K */
        root.querySelectorAll('input[name="mo-cyc"]').forEach(r => r.addEventListener('change', () => { st.s = 0; if (radio(root, 'mo-cyc') === 'carnot') { S('tq').value = 600; S('tf').value = 300; } else { S('tq').value = 1800; } draw(); }));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       6. ENTROPIA (mistura de gases; contagem de arranjos com moedas)
       ===================================================================== */
    function lnC(n, k) { let s = 0; for (let i = 1; i <= k; i++) s += Math.log((n - k + i) / i); return s; }
    function initEntropia(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="en-cv" aria-label="Partículas se misturando e contagem de arranjos"></canvas></div>' +
              '<div class="lab-side">' +
                seg('en-mode', [['mistura', 'mistura de dois gases'], ['moedas', 'contar arranjos (moedas)']], 'mistura') +
                '<div id="en-gbox">' +
                  '<div class="ctl"><label>Partículas de cada cor <output id="en-nv"></output></label><input type="range" id="en-n" min="2" max="60" step="1" value="30"></div>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="en-open" type="button"><i class="fa-solid fa-door-open"></i> Tirar a divisória</button><button class="btn small" id="en-rev" type="button"><i class="fa-solid fa-backward"></i> Inverter todas as velocidades</button><button class="btn small" id="en-reset" type="button"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button></div>' +
                '</div>' +
                '<div id="en-cbox" hidden>' +
                  '<div class="ctl"><label>Número de moedas <output id="en-cv2"></output></label><input type="range" id="en-c" min="2" max="100" step="1" value="10"></div>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="en-toss" type="button"><i class="fa-solid fa-coins"></i> Jogar 1 000 vezes</button></div>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="en-num"> mostrar números</label></div>' +
                '<div class="readout" id="en-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Cada partícula anda segundo as leis de Newton, que funcionam igual para a frente e para trás no tempo. Mesmo assim, a mistura nunca se desfaz sozinha: existem muito mais arranjos misturados do que separados. A <em>entropia</em> mede quantos arranjos combinam com o que se vê.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Com 2 ou 3 partículas de cada cor, espere: às vezes elas voltam a ficar separadas. Com 30, nunca. "Inverter as velocidades" mostra que a volta é possível em princípio, mas um errinho de arredondamento basta para estragar. Nas moedas, compare quantos arranjos têm metade cara e quantos têm todas cara.</div>' +
            '</div>';
        const S = k => $('#en-' + k, root), cv = S('cv');
        const st = { P: [], open: false, geo: null, t: 0, hist: [], toss: null, sepTimes: 0 };
        const p0 = () => ({ mode: radio(root, 'en-mode'), n: +S('n').value, c: +S('c').value });
        function build() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return; const { W, H } = gg, p = p0();
            const box = { x0: 14, x1: W - 14, y0: 30, y1: H * 0.56 }; box.mid = (box.x0 + box.x1) / 2;
            st.geo = { W, H, box }; st.open = false; st.t = 0; st.hist = []; st.sepTimes = 0;
            const A = makeGas(p.n, { x0: box.x0, x1: box.mid - 2, y0: box.y0, y1: box.y1 }, 120, 21), B = makeGas(p.n, { x0: box.mid + 2, x1: box.x1, y0: box.y0, y1: box.y1 }, 120, 33);
            A.forEach(q => { q.tag = 0; q.side = 0; }); B.forEach(q => { q.tag = 1; q.side = 0; }); st.P = A.concat(B);
            S('open').disabled = false;
        }
        function step(dt) {
            const p = p0(); if (p.mode !== 'mistura' || !st.geo) return; const b = st.geo.box, rad = 4; dt = Math.min(dt, 0.03); st.t += dt;
            const n = 3, h = dt / n;
            for (let k = 0; k < n; k++) {
                st.P.forEach(q => {
                    q.x += q.vx * h; q.y += q.vy * h;
                    if (q.y < b.y0 + rad) { q.y = b.y0 + rad; q.vy = Math.abs(q.vy); } if (q.y > b.y1 - rad) { q.y = b.y1 - rad; q.vy = -Math.abs(q.vy); }
                    if (q.x < b.x0 + rad) { q.x = b.x0 + rad; q.vx = Math.abs(q.vx); } if (q.x > b.x1 - rad) { q.x = b.x1 - rad; q.vx = -Math.abs(q.vx); }
                    if (!st.open) { if (q.tag === 0 && q.x > b.mid - 2 - rad) { q.x = b.mid - 2 - rad; q.vx = -Math.abs(q.vx); } if (q.tag === 1 && q.x < b.mid + 2 + rad) { q.x = b.mid + 2 + rad; q.vx = Math.abs(q.vx); } }
                });
                collide(st.P, rad);
            }
            if (st.open && (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] > 0.1)) {
                const leftA = st.P.filter(q => q.tag === 0 && q.x < b.mid).length, leftB = st.P.filter(q => q.tag === 1 && q.x < b.mid).length;
                st.hist.push([st.t, leftA / p.n, leftB / p.n]); if (st.hist.length > 300) st.hist.shift();
                if (leftA === p.n && leftB === 0) st.sepTimes++;
            }
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = p0(), num = S('num').checked;
            if (p.mode === 'moedas') { drawCoins(c, W, H, p, num); readout(p); return; }
            if (!st.geo || st.geo.W !== W || st.geo.H !== H) build();
            const b = st.geo.box;
            c.fillStyle = '#0b1324'; c.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
            c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
            if (!st.open) { c.fillStyle = '#94a3b8'; c.fillRect(b.mid - 2, b.y0, 4, b.y1 - b.y0); } else { c.strokeStyle = 'rgba(148,163,184,.25)'; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(b.mid, b.y0); c.lineTo(b.mid, b.y1); c.stroke(); c.setLineDash([]); }
            st.P.forEach(q => { c.fillStyle = q.tag ? '#60a5fa' : '#f87171'; c.beginPath(); c.arc(q.x, q.y, 4, 0, TAU); c.fill(); });
            const R = { x: 0, y: H * 0.56 + 24, w: W, h: H - H * 0.56 - 26 }, tspan = 30, t0 = st.hist.length ? st.hist[0][0] : 0;
            const g = graphFrame(c, R, 'tempo (s)', 'fração de cada cor no lado esquerdo', tspan, 0, 1, { xstep: 5, xevery: 1, ystep: 0.25 });
            plotLine(c, g, st.hist.map(h => [h[0] - t0, h[1]]), '#f87171', 2); plotLine(c, g, st.hist.map(h => [h[0] - t0, h[2]]), '#60a5fa', 2);
            c.strokeStyle = 'rgba(253,224,71,.4)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(g.x0, g.Y(0.5)); c.lineTo(g.x1, g.Y(0.5)); c.stroke(); c.setLineDash([]);
            readout(p);
        }
        function drawCoins(c, W, H, p, num) {
            const n = p.c;
            c.fillStyle = '#0b1324'; c.fillRect(0, 0, W, H);
            /* barras: número de arranjos com k caras (em escala relativa ao máximo) */
            const R = { x: 0, y: 10, w: W, h: H * 0.55 }, lmax = lnC(n, Math.floor(n / 2));
            const g = graphFrame(c, R, 'número de caras', 'arranjos (relativo ao máximo)', n + 1, 0, 1, { xstep: Math.max(1, Math.round(n / 10)), xevery: 1, ystep: 0.25 });
            for (let k = 0; k <= n; k++) { const v = Math.exp(lnC(n, k) - lmax), x0 = g.X(k + 0.1), x1 = g.X(k + 0.9); c.fillStyle = k === 0 || k === n ? '#f87171' : '#a78bfa'; c.fillRect(x0, g.Y(v), Math.max(1, x1 - x0), g.y0 - g.Y(v)); }
            /* resultado das jogadas */
            const R2 = { x: 0, y: H * 0.55 + 20, w: W, h: H - H * 0.55 - 24 };
            const g2 = graphFrame(c, R2, 'número de caras', 'vezes em 1 000 jogadas', n + 1, 0, 1, { xstep: Math.max(1, Math.round(n / 10)), xevery: 1, ystep: 0.25, xlabels: true });
            if (st.toss && st.toss.n === n) { const mx = Math.max(...st.toss.h); st.toss.h.forEach((v, k) => { const x0 = g2.X(k + 0.1), x1 = g2.X(k + 0.9); c.fillStyle = '#34d399'; c.fillRect(x0, g2.Y(v / mx), Math.max(1, x1 - x0), g2.y0 - g2.Y(v / mx)); }); }
            else label(c, 'aperte "Jogar 1 000 vezes"', W / 2, R2.y + R2.h / 2, '#94a3b8', F(600, 12), 'center');
        }
        function readout(p) {
            const num = S('num').checked;
            S('nv').textContent = p.n; S('cv2').textContent = p.c; S('gbox').hidden = p.mode !== 'mistura'; S('cbox').hidden = p.mode !== 'moedas';
            if (p.mode === 'mistura') {
                const N = 2 * p.n, prob = Math.pow(2, -N), dS = 2 * p.n * Math.log(2);
                S('out').innerHTML = cell('Chance de, num instante qualquer, cada cor estar no seu lado', num ? (N <= 40 ? '1 em ' + nf(Math.pow(2, N), 0) : '1 em 10' + sup(Math.round(N * Math.log10(2)))) : (N <= 6 ? 'pequena, mas acontece' : 'praticamente zero'), true) +
                    cell('Vezes que voltaram a se separar', st.open ? String(st.sepTimes > 0 ? 'aconteceu em ' + st.sepTimes + ' instantes medidos' : 'nenhuma até agora') : 'tire a divisória', true) +
                    (num ? cell('Aumento de entropia ao misturar', 'ΔS = 2N·k·ln 2 = ' + nf(dS, 1) + ' k (k = constante de Boltzmann)', true) : '');
            } else {
                const n = p.c, half = Math.floor(n / 2), ratio = lnC(n, half) / Math.LN10;
                S('out').innerHTML = cell('Arranjos com todas cara', '1', true) + cell('Arranjos com metade cara', num ? (ratio < 15 ? nf(Math.exp(lnC(n, half)), 0) : 'cerca de 10' + sup(Math.round(ratio))) : 'muitos mais', true) +
                    (num ? cell('Entropia do estado "metade cara" (S = k ln Ω)', nf(lnC(n, half), 1) + ' k · todas cara: 0', true) : '');
            }
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('open').addEventListener('click', () => { st.open = true; st.t = 0; st.hist = []; S('open').disabled = true; });
        S('rev').addEventListener('click', () => { st.P.forEach(q => { q.vx = -q.vx; q.vy = -q.vy; }); });
        S('reset').addEventListener('click', () => { st.geo = null; draw(); });
        S('n').addEventListener('change', () => { st.geo = null; draw(); }); S('n').addEventListener('input', () => readout(p0()));
        S('c').addEventListener('input', () => { st.toss = null; draw(); });
        S('toss').addEventListener('click', () => { const n = p0().c, h = new Array(n + 1).fill(0); for (let t = 0; t < 1000; t++) { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < 0.5) k++; h[k]++; } st.toss = { n, h }; draw(); });
        root.querySelectorAll('input[name="en-mode"]').forEach(r => r.addEventListener('change', draw)); S('num').addEventListener('change', draw);
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    return { init: { particulas: initParticulas, aquecimento: initAquecimento, conducao: initConducao, gas: initGas, motor: initMotor, entropia: initEntropia } };
})();
