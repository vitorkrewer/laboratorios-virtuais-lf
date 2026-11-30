/* Oscilações e ondas: simuladores Pêndulo e mola, Ressonância, Corda, Som, Cuba de ondas e Doppler.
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

    /* =====================================================================
       1. PÊNDULO E MASSA-MOLA (prever o ritmo antes de ver os números)
       ===================================================================== */
    function initPendulo(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="pe-cv" aria-label="Pêndulo ou massa-mola oscilando, com gráfico da posição"></canvas></div>' +
              '<div class="lab-side">' +
                seg('pe-mode', [['pend', 'pêndulo'], ['mola', 'massa-mola']], 'pend') +
                '<div class="ctl"><label>Massa <output id="pe-mv"></output></label><input type="range" id="pe-m" min="0.2" max="5" step="0.1" value="1"></div>' +
                '<div class="ctl" id="pe-lbox"><label>Comprimento do fio <output id="pe-lv"></output></label><input type="range" id="pe-l" min="0.2" max="3" step="0.05" value="1"></div>' +
                '<div class="ctl" id="pe-kbox" hidden><label>Dureza da mola <output id="pe-kv"></output></label><input type="range" id="pe-k" min="5" max="100" step="1" value="40"></div>' +
                '<div class="ctl"><label>Amplitude <output id="pe-av"></output></label><input type="range" id="pe-a" min="5" max="80" step="1" value="15"></div>' +
                '<div class="ctl"><label>Atrito (amortecimento) <output id="pe-bv"></output></label><input type="range" id="pe-b" min="0" max="1" step="0.01" value="0"></div>' +
                '<div id="pe-gbox"><span class="muted-p" style="font-size:.82rem">Lugar</span>' + seg('pe-g', [['9.8', 'Terra'], ['1.62', 'Lua'], ['24.8', 'Júpiter']], '9.8') + '</div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="pe-go" type="button"><i class="fa-solid fa-play"></i> Soltar</button><button class="btn small" id="pe-tm" type="button"><i class="fa-solid fa-stopwatch"></i> Cronometrar 10 idas e voltas</button></div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="pe-num"> mostrar números</label><label><input type="checkbox" id="pe-ghost"> comparar com massa 5×</label></div>' +
                '<div class="readout" id="pe-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> O corpo vai e volta em torno do equilíbrio. Uma ida e volta completa é um <em>período</em>; quantas ocorrem por segundo é a <em>frequência</em>; o afastamento máximo é a <em>amplitude</em>. O gráfico mostra a posição ao longo do tempo.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Antes de mexer, preveja: a massa muda o ritmo do pêndulo? E o da mola? E o comprimento do fio? Ligue "comparar com massa 5×" para ver lado a lado. Depois cronometre 10 idas e voltas, como Galileu fazia com o próprio pulso.</div>' +
            '</div>';
        const S = k => $('#pe-' + k, root), cv = S('cv');
        const st = { run: false, t: 0, x: 0, v: 0, gx: 0, gv: 0, hist: [], timer: null, count: 0, lastSign: 0 };
        const P = () => ({ mode: radio(root, 'pe-mode'), m: +S('m').value, L: +S('l').value, k: +S('k').value, A: +S('a').value, b: +S('b').value, g: +radio(root, 'pe-g') });
        /* estado: pêndulo x = ângulo (rad); mola x = deslocamento (m). Amplitude da mola: A cm */
        function amp(p) { return p.mode === 'pend' ? p.A * D2R : p.A / 100 * 0.5; }
        function acc(p, x, v, m) {
            const damp = p.b * 1.2 * v; /* amortecimento por unidade de massa, igual para as duas massas (atrito viscoso proporcional) */
            return p.mode === 'pend' ? -p.g / p.L * Math.sin(x) - damp : -p.k / m * x - damp;
        }
        function period(p, m) { return p.mode === 'pend' ? TAU * Math.sqrt(p.L / p.g) * (1 + amp(p) ** 2 / 16) : TAU * Math.sqrt(m / p.k); }
        function reset() { const p = P(); st.t = 0; st.x = amp(p); st.v = 0; st.gx = amp(p); st.gv = 0; st.hist = []; st.timer = null; st.count = 0; st.lastSign = 0; }
        function step(dt) {
            if (!st.run) return;
            const p = P(), n = 20, h = Math.min(dt, 0.05) / n;
            for (let i = 0; i < n; i++) {
                st.v += acc(p, st.x, st.v, p.m) * h; st.x += st.v * h;
                st.gv += acc(p, st.gx, st.gv, p.m * 5) * h; st.gx += st.gv * h;
                st.t += h;
                /* contagem de períodos: cada virada no extremo positivo fecha uma ida e volta */
                const sg = Math.sign(st.v);
                if (st.timer && st.lastSign > 0 && sg <= 0) { st.count++; if (st.count >= 11) { st.timer.done = st.t - st.timer.t0; st.timer.active = false; } else if (st.count === 1) st.timer.t0 = st.t; }
                st.lastSign = sg || st.lastSign;
            }
            st.hist.push([st.t, st.x, st.gx]); while (st.hist.length && st.t - st.hist[0][0] > 10) st.hist.shift();
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked, ghost = S('ghost').checked;
            const sceneH = H * 0.62, gR = { x: 0, y: sceneH, w: W, h: H - sceneH };
            c.fillStyle = '#0b1730'; c.fillRect(0, 0, W, sceneH);
            const xs = ghost ? [W * 0.33, W * 0.67] : [W / 2];
            const bobR = m => 8 + Math.sqrt(m) * 7;
            if (p.mode === 'pend') {
                const top = 26, Lpx = (sceneH - top - 40) * (0.35 + 0.65 * p.L / 3);
                const draw1 = (cx, th, m, col) => {
                    c.fillStyle = '#475569'; c.fillRect(cx - 40, top - 6, 80, 6);
                    const bx = cx + Lpx * Math.sin(th), by = top + Lpx * Math.cos(th);
                    c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx, top); c.lineTo(bx, by); c.stroke();
                    c.fillStyle = col; c.beginPath(); c.arc(bx, by, bobR(m), 0, TAU); c.fill();
                    ink(c, nf(m, 1) + ' kg', bx, by, '#0f172a', F(800, 9));
                    c.strokeStyle = 'rgba(148,163,184,.25)'; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(cx, top); c.lineTo(cx, top + Lpx + 20); c.stroke(); c.setLineDash([]);
                };
                draw1(xs[0], st.x, p.m, '#fbbf24'); if (ghost) draw1(xs[1], st.gx, p.m * 5, '#f472b6');
            } else {
                const top = 20, rest = sceneH * 0.48, sc = sceneH * 0.3 / 0.5;
                const draw1 = (cx, x, m, col) => {
                    c.fillStyle = '#475569'; c.fillRect(cx - 40, top - 6, 80, 6);
                    const y = top + rest + x * sc, coils = 12;
                    c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, top);
                    for (let i = 1; i <= coils * 2; i++) c.lineTo(cx + (i % 2 ? 12 : -12), top + 10 + (y - bobR(m) - top - 20) * i / (coils * 2));
                    c.lineTo(cx, y - bobR(m)); c.stroke();
                    c.fillStyle = col; c.beginPath(); c.roundRect(cx - bobR(m), y - bobR(m), 2 * bobR(m), 2 * bobR(m), 5); c.fill();
                    ink(c, nf(m, 1) + ' kg', cx, y, '#0f172a', F(800, 9));
                    c.strokeStyle = 'rgba(148,163,184,.25)'; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(cx - 50, top + rest); c.lineTo(cx + 50, top + rest); c.stroke(); c.setLineDash([]);
                };
                draw1(xs[0], st.x, p.m, '#fbbf24'); if (ghost) draw1(xs[1], st.gx, p.m * 5, '#f472b6');
                label(c, 'equilíbrio', xs[xs.length - 1] + 54, top + rest, '#64748b', F(600, 9));
            }
            label(c, 't = ' + nf(st.t, 1) + ' s', W - 10, 14, '#94a3b8', F(600, 11, true), 'right');
            if (st.timer) label(c, st.timer.done ? '10 idas e voltas: ' + nf(st.timer.done, 2) + ' s' : 'contando: ' + Math.max(0, st.count - 1) + ' / 10', 10, 14, '#fde047', F(700, 12));
            const a0 = amp(p) * 1.15, tmax = 10;
            const g = graphFrame(c, gR, 'tempo (s)', p.mode === 'pend' ? 'ângulo (rad)' : 'posição (m)', tmax, -a0, a0, { xstep: 1, xevery: 2, ystep: a0 });
            const t0 = Math.max(0, st.t - tmax);
            plotLine(c, g, st.hist.map(h => [h[0] - t0, h[1]]), '#fbbf24', 2.2);
            if (ghost) plotLine(c, g, st.hist.map(h => [h[0] - t0, h[2]]), '#f472b6', 1.6, [5, 4]);
            readout(p);
        }
        function readout(p) {
            const num = S('num').checked, T = period(p, p.m);
            S('mv').textContent = nf(p.m, 1) + ' kg'; S('lv').textContent = nf(p.L, 2) + ' m'; S('kv').textContent = nf(p.k, 0) + ' N/m';
            S('av').textContent = p.mode === 'pend' ? p.A + '°' : nf(p.A / 2, 0) + ' cm'; S('bv').textContent = p.b ? nf(p.b * 100, 0) + '%' : 'nenhum';
            S('lbox').hidden = p.mode !== 'pend'; S('kbox').hidden = p.mode === 'pend'; S('gbox').hidden = p.mode !== 'pend';
            S('out').innerHTML =
                cell('O ritmo', num ? 'período ' + nf(T, 2) + ' s · frequência ' + nf(1 / T, 2) + ' Hz' : 'ligue "mostrar números" ou cronometre', true) +
                cell('Pela fórmula', num ? (p.mode === 'pend' ? 'T = 2π√(L/g) = ' + nf(TAU * Math.sqrt(p.L / p.g), 2) + ' s' : 'T = 2π√(m/k) = ' + nf(T, 2) + ' s') : '—', true) +
                cell('Seu cronômetro', st.timer && st.timer.done ? nf(st.timer.done / 10, 2) + ' s por ida e volta' : 'ainda não medido', true);
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('go').addEventListener('click', () => { if (st.run) { st.run = false; S('go').innerHTML = '<i class="fa-solid fa-play"></i> Continuar'; } else { if (!st.t) reset(); st.run = true; S('go').innerHTML = '<i class="fa-solid fa-pause"></i> Pausar'; } });
        S('tm').addEventListener('click', () => { reset(); st.run = true; st.timer = { t0: 0, active: true, done: null }; S('go').innerHTML = '<i class="fa-solid fa-pause"></i> Pausar'; });
        ['m', 'l', 'k', 'a', 'b'].forEach(k => S(k).addEventListener('input', () => { if (k !== 'b') { reset(); } draw(); }));
        root.querySelectorAll('input[name="pe-mode"],input[name="pe-g"]').forEach(r => r.addEventListener('change', () => { reset(); draw(); }));
        ['num', 'ghost'].forEach(k => S(k).addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        reset(); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       2. RESSONÂNCIA (balanço empurrado à mão ou por um motor)
       ===================================================================== */
    function initRessonancia(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="rs-cv" aria-label="Balanço empurrado e curva de ressonância"></canvas></div>' +
              '<div class="lab-side">' +
                seg('rs-mode', [['mao', 'empurrar à mão'], ['motor', 'motor no ritmo escolhido']], 'mao') +
                '<button class="btn small primary" id="rs-push" type="button"><i class="fa-solid fa-hand"></i> Empurrar (ou barra de espaço)</button>' +
                '<div class="ctl" id="rs-fbox" hidden><label>Ritmo do motor <output id="rs-fv"></output></label><input type="range" id="rs-f" min="0.1" max="1.2" step="0.005" value="0.3"></div>' +
                '<div class="ctl"><label>Atrito (amortecimento) <output id="rs-bv"></output></label><input type="range" id="rs-b" min="0.02" max="0.6" step="0.01" value="0.08"></div>' +
                '<div class="ctl"><label>Comprimento das cordas <output id="rs-lv"></output></label><input type="range" id="rs-l" min="1" max="4" step="0.1" value="2.5"></div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small" id="rs-sweep" type="button"><i class="fa-solid fa-chart-line"></i> Varrer ritmos (curva)</button><button class="btn small" id="rs-stop" type="button"><i class="fa-solid fa-rotate-left"></i> Parar o balanço</button></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="rs-num"> mostrar números</label></div>' +
                '<div class="readout" id="rs-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Todo balanço tem um ritmo próprio, a <em>frequência natural</em>, que depende do comprimento das cordas. Empurrões nesse ritmo se somam e a amplitude cresce; fora dele, uns empurrões ajudam e outros atrapalham. O atrito limita o crescimento.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Empurre à mão sempre que o balanço chegar perto de você (lado direito) e veja quantos empurrões levam a 45°. Depois tente empurrar duas vezes mais rápido. No modo motor, use "Varrer ritmos": a curva mostra até onde o balanço vai para cada ritmo, e o pico é a ressonância.</div>' +
            '</div>';
        const S = k => $('#rs-' + k, root), cv = S('cv'), g = 9.8;
        const st = { th: 0, om: 0, t: 0, hist: [], pushes: [], sweep: null, curve: [], drive: 0 };
        const P = () => ({ mode: radio(root, 'rs-mode'), f: +S('f').value, b: +S('b').value, L: +S('l').value });
        const f0 = p => Math.sqrt(g / p.L) / TAU;
        const F0 = 0.35; /* aceleração angular máxima do motor (rad/s²) */
        function ampTheory(p, f) { const w0 = TAU * f0(p), w = TAU * f; return F0 / Math.sqrt((w0 * w0 - w * w) ** 2 + (2 * p.b * w) ** 2); }
        function push() {
            if (P().mode !== 'mao') return;
            /* a mão fica à direita e sempre empurra para a esquerda: ajuda se o balanço está indo embora, freia se está vindo */
            st.om -= Math.sin(st.th) > -0.05 ? 0.3 : 0.08;
            st.pushes.push(st.t); if (st.pushes.length > 40) st.pushes.shift();
        }
        function step(dt) {
            const p = P(), warp = st.sweep ? 6 : 1, n = 10 * warp, h = Math.min(dt, 0.05) * warp / n;
            for (let i = 0; i < n; i++) {
                const drive = p.mode === 'motor' ? F0 * Math.cos(TAU * (st.sweep ? st.sweep.f : p.f) * st.t) : 0;
                st.drive = drive;
                const a = -g / p.L * Math.sin(st.th) - 2 * p.b * st.om + drive;
                st.om += a * h; st.th += st.om * h; st.t += h;
                if (st.th > 1.45) { st.th = 1.45; st.om = Math.min(0, st.om); }
                if (st.th < -1.45) { st.th = -1.45; st.om = Math.max(0, st.om); }
            }
            st.hist.push([st.t, st.th]); while (st.hist.length && st.t - st.hist[0][0] > 15) st.hist.shift();
            if (st.sweep) {
                const sw = st.sweep; sw.left -= dt * 6;
                if (sw.left < 4) sw.max = Math.max(sw.max, Math.abs(st.th));
                if (sw.left <= 0) {
                    st.curve.push([sw.f / f0(p), sw.max]);
                    sw.f += sw.df; sw.max = 0; sw.left = 14;
                    if (sw.f > 2.2 * f0(p)) { st.sweep = null; S('sweep').disabled = false; }
                }
            }
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            const sceneH = H * 0.56, top = 22, Lpx = (sceneH - top - 40) * (0.4 + 0.6 * p.L / 4), cx = W * (W > 600 ? 0.3 : 0.5);
            c.fillStyle = '#0b1730'; c.fillRect(0, 0, W, sceneH);
            c.fillStyle = '#14532d'; c.fillRect(0, sceneH - 14, W, 14);
            /* estrutura */
            c.strokeStyle = '#78716c'; c.lineWidth = 6; c.beginPath(); c.moveTo(cx - Lpx * 0.6, sceneH - 14); c.lineTo(cx, top); c.lineTo(cx + Lpx * 0.6, sceneH - 14); c.stroke();
            c.lineWidth = 8; c.beginPath(); c.moveTo(cx - Lpx * 0.25, top); c.lineTo(cx + Lpx * 0.25, top); c.stroke();
            const sx = cx + Lpx * Math.sin(st.th), sy = top + Lpx * Math.cos(st.th);
            c.strokeStyle = '#d6d3d1'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, top); c.lineTo(sx, sy); c.stroke();
            c.save(); c.translate(sx, sy); c.rotate(-st.th); c.fillStyle = '#b45309'; c.fillRect(-22, -4, 44, 8);
            c.fillStyle = '#60a5fa'; c.beginPath(); c.arc(0, -22, 9, 0, TAU); c.fill(); c.fillRect(-7, -14, 14, 12); c.restore();
            /* arco de amplitude: 45° */
            c.strokeStyle = 'rgba(253,224,71,.35)'; c.setLineDash([4, 5]); c.beginPath(); c.arc(cx, top, Lpx, Math.PI / 2 - Math.PI / 4, Math.PI / 2 + Math.PI / 4); c.stroke(); c.setLineDash([]);
            label(c, '45°', cx + Lpx * Math.sin(Math.PI / 4) + 6, top + Lpx * Math.cos(Math.PI / 4), '#fde047', F(600, 10));
            if (p.mode === 'mao') {
                const hx = cx + Lpx * 0.72, hy = top + Lpx * 0.95; const recent = st.pushes.length && st.t - st.pushes[st.pushes.length - 1] < 0.25;
                c.fillStyle = recent ? '#fbbf24' : '#94a3b8'; c.beginPath(); c.arc(hx, hy - 30, 10, 0, TAU); c.fill(); c.fillRect(hx - 6, hy - 20, 12, 24);
                c.strokeStyle = c.fillStyle; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - 4, hy - 12); c.lineTo(hx - (recent ? 28 : 16), hy - 16); c.stroke();
                label(c, 'você', hx, hy + 14, '#94a3b8', F(600, 10), 'center');
            } else {
                const mx = cx - Lpx * 0.8, my = top + 30, a = TAU * (st.sweep ? st.sweep.f : p.f) * st.t;
                c.strokeStyle = '#a78bfa'; c.lineWidth = 3; c.beginPath(); c.arc(mx, my, 16, 0, TAU); c.stroke();
                c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + 16 * Math.cos(a), my + 16 * Math.sin(a)); c.stroke();
                label(c, 'motor', mx, my + 28, '#a78bfa', F(600, 10), 'center');
            }
            const deg = Math.abs(st.th) / D2R;
            label(c, 'ângulo agora: ' + nf(deg, 0) + '°', W - 10, 14, '#cbd5e1', F(700, 12), 'right');
            /* gráficos: tempo à esquerda, curva de ressonância à direita (ou embaixo) */
            const gy = sceneH + 6, gh = H - gy - 4, wide = W > 600;
            const R1 = wide ? { x: 0, y: gy, w: W * 0.55 - 4, h: gh } : { x: 0, y: gy, w: W, h: gh / 2 - 3 };
            const R2 = wide ? { x: W * 0.55 + 4, y: gy, w: W * 0.45 - 4, h: gh } : { x: 0, y: gy + gh / 2 + 3, w: W, h: gh / 2 - 3 };
            const t0 = Math.max(0, st.t - 15), g1 = graphFrame(c, R1, 'tempo (s)', 'ângulo (rad)', 15, -1.5, 1.5, { xstep: 1, xevery: 5, ystep: 0.75 });
            plotLine(c, g1, st.hist.map(h => [h[0] - t0, h[1]]), '#fbbf24', 2);
            if (p.mode === 'mao') st.pushes.forEach(tp => { if (tp >= t0) { c.fillStyle = '#f472b6'; c.fillRect(g1.X(tp - t0) - 1, g1.y1, 2, 8); } });
            const g2 = graphFrame(c, R2, 'ritmo ÷ ritmo natural', 'amplitude (rad)', 2.2, 0, 1.5, { xstep: 0.2, xevery: 5, ystep: 0.5 });
            if (num) { const pts = []; for (let r = 0.05; r <= 2.2; r += 0.01) pts.push([r, Math.min(1.5, ampTheory(p, r * f0(p)))]); plotLine(c, g2, pts, 'rgba(167,139,250,.6)', 1.5, [5, 4]); }
            st.curve.forEach(q => { c.fillStyle = '#34d399'; c.beginPath(); c.arc(g2.X(q[0]), g2.Y(Math.min(1.5, q[1])), 3.5, 0, TAU); c.fill(); });
            if (p.mode === 'motor') { const r = (st.sweep ? st.sweep.f : p.f) / f0(p); if (r <= 2.2) { c.strokeStyle = '#fbbf24'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(g2.X(r), g2.y0); c.lineTo(g2.X(r), g2.y1); c.stroke(); c.setLineDash([]); } }
            c.strokeStyle = 'rgba(52,211,153,.4)'; c.beginPath(); c.moveTo(g2.X(1), g2.y0); c.lineTo(g2.X(1), g2.y1); c.stroke();
            label(c, 'natural', g2.X(1) + 3, g2.y1 + 6, '#34d399', F(600, 9));
            readout(p);
        }
        function readout(p) {
            const num = S('num').checked, fn = f0(p);
            S('fv').textContent = num ? nf(p.f, 2) + ' Hz (1 empurrão a cada ' + nf(1 / p.f, 1) + ' s)' : (p.f / fn < 0.9 ? 'mais lento que o natural' : p.f / fn > 1.1 ? 'mais rápido que o natural' : 'perto do natural');
            S('bv').textContent = p.b < 0.12 ? 'pouco' : p.b < 0.3 ? 'médio' : 'muito';
            S('lv').textContent = nf(p.L, 1) + ' m';
            S('fbox').hidden = p.mode !== 'motor'; S('push').hidden = p.mode !== 'mao';
            let rhythm = '—';
            if (st.pushes.length >= 3) { const d = []; for (let i = st.pushes.length - 3; i < st.pushes.length - 1; i++) d.push(st.pushes[i + 1] - st.pushes[i]); const m = (d[0] + d[1]) / 2; rhythm = num ? 'um a cada ' + nf(m, 2) + ' s' : (Math.abs(m * fn - 1) < 0.15 ? 'no ritmo natural' : m * fn < 1 ? 'rápido demais' : 'lento demais'); }
            S('out').innerHTML =
                cell('Ritmo natural do balanço', num ? nf(1 / fn, 2) + ' s por ida e volta (' + nf(fn, 2) + ' Hz)' : 'depende só do comprimento das cordas', true) +
                (p.mode === 'mao' ? cell('Seus empurrões', rhythm, true) + cell('Empurrões dados', String(st.pushes.length), true)
                    : cell('Pontos da curva', st.curve.length ? st.curve.length + (st.sweep ? ' (varrendo…)' : '') : 'use "Varrer ritmos"', true));
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('push').addEventListener('click', push);
        const key = e => { if (e.code === 'Space' && visible(cv) && P().mode === 'mao' && !/INPUT|TEXTAREA|BUTTON/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); push(); } };
        document.addEventListener('keydown', key);
        S('stop').addEventListener('click', () => { st.th = 0; st.om = 0; st.hist = []; st.pushes = []; st.t = 0; });
        S('sweep').addEventListener('click', () => {
            const p = P(); root.querySelector('input[name="rs-mode"][value="motor"]').checked = true;
            st.curve = []; st.th = 0; st.om = 0; st.sweep = { f: 0.3 * f0(p), df: 0.12 * f0(p), left: 14, max: 0 }; S('sweep').disabled = true;
        });
        root.querySelectorAll('input[name="rs-mode"]').forEach(r => r.addEventListener('change', () => { st.sweep = null; S('sweep').disabled = false; draw(); }));
        S('l').addEventListener('input', () => { st.curve = []; st.sweep = null; S('sweep').disabled = false; draw(); });
        S('b').addEventListener('input', () => { st.curve = []; draw(); });
        S('f').addEventListener('input', draw); S('num').addEventListener('change', draw);
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       3. ONDAS NUMA CORDA (pulso, onda contínua e ondas estacionárias)
       ===================================================================== */
    function initCorda(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="co-cv" aria-label="Corda com ondas"></canvas></div>' +
              '<div class="lab-side">' +
                seg('co-mode', [['pulso', 'pulso'], ['continua', 'onda contínua'], ['estac', 'estacionária']], 'pulso') +
                '<button class="btn small primary" id="co-pulse" type="button"><i class="fa-solid fa-hand-point-up"></i> Mandar um pulso</button>' +
                '<div class="ctl" id="co-fbox" hidden><label>Frequência da mão <output id="co-fv"></output></label><input type="range" id="co-f" min="0.2" max="6" step="0.01" value="2"></div>' +
                '<div class="ctl"><label>Tensão da corda <output id="co-tv"></output></label><input type="range" id="co-t" min="1" max="4" step="0.05" value="2"></div>' +
                '<div class="ctl"><label>Amplitude <output id="co-av"></output></label><input type="range" id="co-a" min="0.2" max="1" step="0.05" value="0.6"></div>' +
                '<div id="co-endbox"><span class="muted-p" style="font-size:.82rem">Ponta da direita</span>' + seg('co-end', [['fixa', 'presa'], ['solta', 'solta'], ['longe', 'sem fim (não reflete)']], 'fixa') + '</div>' +
                '<div class="ctl"><label>Atrito <output id="co-dv"></output></label><input type="range" id="co-d" min="0" max="1" step="0.05" value="0.1"></div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="co-num"> mostrar números</label><label><input type="checkbox" id="co-ruler" checked> régua</label><label><input type="checkbox" id="co-slow"> câmera lenta</label></div>' +
                '<button class="btn small" id="co-reset" type="button"><i class="fa-solid fa-rotate-left"></i> Acalmar a corda</button>' +
                '<div class="readout" id="co-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> A corda tem 4 m e a mão fica na ponta da esquerda. O ponto vermelho é um pedaço da corda: ele só sobe e desce, enquanto a forma da onda corre. Corda mais esticada (mais tensão) leva a onda mais depressa. Na ponta presa o pulso volta de cabeça para baixo; na ponta solta, volta do mesmo lado.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Na onda contínua, dobre a frequência e veja o comprimento de onda cair pela metade. No modo estacionária, a outra ponta fica presa: procure as frequências em que a corda vibra em 1, 2, 3 gomos (os harmônicos). Entre elas, a corda treme sem padrão.</div>' +
            '</div>';
        const S = k => $('#co-' + k, root), cv = S('cv');
        const N = 400, Lm = 4, dx = Lm / N;
        const st = { y: new Float64Array(N + 1), yp: new Float64Array(N + 1), yn: new Float64Array(N + 1), t: 0, drive: 0, pulseT: -1, maxAbs: new Float64Array(N + 1) };
        const P = () => ({ mode: radio(root, 'co-mode'), f: +S('f').value, T: +S('t').value, A: +S('a').value, end: radio(root, 'co-end'), d: +S('d').value });
        const speed = p => p.T * 2; /* m/s: v cresce com a tensão (v = √(T/μ)) */
        function reset() { st.y.fill(0); st.yp.fill(0); st.yn.fill(0); st.maxAbs.fill(0); st.t = 0; st.pulseT = -1; }
        function step(dt) {
            const p = P(), v = speed(p), slow = S('slow').checked ? 0.25 : 1;
            let T = Math.min(dt, 0.05) * slow;
            const h0 = 0.9 * dx / v, n = Math.ceil(T / h0), h = T / n, r2 = (v * h / dx) ** 2, damp = p.d * 0.6 * h;
            const end = p.mode === 'estac' ? 'fixa' : p.end;
            for (let k = 0; k < n; k++) {
                st.t += h;
                /* ponta esquerda: a mão */
                let yl = 0;
                if (p.mode === 'pulso') { const tp = st.t - st.pulseT; yl = st.pulseT >= 0 && tp < 0.5 ? p.A * Math.sin(Math.PI * tp / 0.5) ** 2 * 0.5 : 0; }
                else { const ramp = Math.min(1, st.t / 1.0); yl = (p.mode === 'estac' ? 0.06 : 0.5) * p.A * ramp * Math.sin(TAU * p.f * st.t); }
                const y = st.y, yp = st.yp, yn = st.yn;
                for (let i = 1; i < N; i++) yn[i] = (2 * y[i] - yp[i] + r2 * (y[i + 1] - 2 * y[i] + y[i - 1]) - damp * (y[i] - yp[i])) ;
                yn[0] = yl;
                if (end === 'fixa') yn[N] = 0;
                else if (end === 'solta') yn[N] = yn[N - 1];
                else { const c = v * h / dx; yn[N] = y[N - 1] + (c - 1) / (c + 1) * (yn[N - 1] - y[N]); } /* contorno absorvente (Mur) */
                st.yp = y; st.y = yn; st.yn = yp;
            }
            for (let i = 0; i <= N; i++) st.maxAbs[i] = Math.max(st.maxAbs[i] * (1 - 0.4 * T), Math.abs(st.y[i]));
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked, v = speed(p);
            const x0 = 40, x1 = W - 30, mid = H * 0.45, sy = Math.min(H * 0.32, 160) / 0.6, X = i => x0 + (x1 - x0) * i / N;
            /* mão */
            c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(x0 - 14, mid - st.y[0] * sy, 9, 0, TAU); c.fill();
            /* ponta direita */
            const end = p.mode === 'estac' ? 'fixa' : p.end;
            if (end === 'fixa') { c.fillStyle = '#64748b'; c.fillRect(x1, mid - 60, 10, 120); }
            else if (end === 'solta') { c.strokeStyle = '#64748b'; c.lineWidth = 3; c.beginPath(); c.moveTo(x1 + 6, mid - 120); c.lineTo(x1 + 6, mid + 120); c.stroke(); c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(x1 + 6, mid - st.y[N] * sy, 5, 0, TAU); c.fill(); }
            else { c.strokeStyle = 'rgba(148,163,184,.35)'; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x1, mid); c.lineTo(W, mid); c.stroke(); c.setLineDash([]); label(c, '→ continua', x1 - 2, mid + 16, '#64748b', F(600, 9), 'right'); }
            /* envoltória das estacionárias */
            if (p.mode === 'estac') {
                c.fillStyle = 'rgba(96,165,250,.10)'; c.beginPath(); c.moveTo(X(0), mid);
                for (let i = 0; i <= N; i += 2) c.lineTo(X(i), mid - st.maxAbs[i] * sy);
                for (let i = N; i >= 0; i -= 2) c.lineTo(X(i), mid + st.maxAbs[i] * sy); c.fill();
            }
            c.strokeStyle = 'rgba(148,163,184,.2)'; c.beginPath(); c.moveTo(x0, mid); c.lineTo(x1, mid); c.stroke();
            c.strokeStyle = '#e2e8f0'; c.lineWidth = 2.4; c.beginPath();
            for (let i = 0; i <= N; i++) { const yy = mid - clamp(st.y[i] * sy, -H * 0.42, H * 0.42); i ? c.lineTo(X(i), yy) : c.moveTo(X(i), yy); } c.stroke();
            const iR = Math.round(N * 0.55); c.fillStyle = '#ef4444'; c.beginPath(); c.arc(X(iR), mid - st.y[iR] * sy, 6, 0, TAU); c.fill();
            if (S('ruler').checked) {
                const ry = H - 26; c.strokeStyle = '#94a3b8'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, ry); c.lineTo(x1, ry); c.stroke();
                for (let m = 0; m <= Lm + 1e-9; m += 0.25) { const xx = x0 + (x1 - x0) * m / Lm, big = Math.abs(m - Math.round(m)) < 1e-9; c.beginPath(); c.moveTo(xx, ry); c.lineTo(xx, ry - (big ? 10 : 5)); c.stroke(); if (big) label(c, m + ' m', xx, ry + 10, '#94a3b8', F(600, 9), 'center'); }
            }
            if (p.mode !== 'pulso') {
                const lam = v / p.f;
                if (num && p.mode === 'continua' && lam < Lm) { const xa = x0 + (x1 - x0) * 0.1, xb = xa + (x1 - x0) * lam / Lm; c.strokeStyle = '#fde047'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xa, 30); c.lineTo(xb, 30); c.stroke(); [xa, xb].forEach(xx => { c.beginPath(); c.moveTo(xx, 24); c.lineTo(xx, 36); c.stroke(); }); label(c, 'λ = ' + nf(lam, 2) + ' m', (xa + xb) / 2, 18, '#fde047', F(700, 11), 'center'); }
            }
            label(c, 't = ' + nf(st.t, 1) + ' s' + (S('slow').checked ? ' (câmera lenta)' : ''), W - 10, 14, '#94a3b8', F(600, 11, true), 'right');
            readout(p);
        }
        function readout(p) {
            const num = S('num').checked, v = speed(p), lam = v / p.f;
            S('fv').textContent = nf(p.f, 2) + ' Hz'; S('tv').textContent = p.T < 1.7 ? 'frouxa' : p.T < 3 ? 'média' : 'bem esticada';
            S('av').textContent = nf(p.A * 100, 0) + '%'; S('dv').textContent = p.d ? nf(p.d * 100, 0) + '%' : 'nenhum';
            S('fbox').hidden = p.mode === 'pulso'; S('pulse').hidden = p.mode !== 'pulso'; S('endbox').hidden = p.mode === 'estac';
            let est = '—';
            if (p.mode === 'estac') { const f1 = v / (2 * Lm), n = p.f / f1, nr = Math.round(n); est = Math.abs(n - nr) < 0.06 && nr >= 1 ? (nr + (nr === 1 ? ' gomo' : ' gomos') + ' (harmônico ' + nr + ')') : 'sem padrão estável'; if (num) est += ' · f₁ = ' + nf(f1, 3) + ' Hz'; }
            S('out').innerHTML =
                cell('Velocidade da onda', num ? nf(v, 2) + ' m/s' : 'ligue "mostrar números"', true) +
                (p.mode === 'pulso' ? cell('O ponto vermelho', 'sobe e desce; não viaja com o pulso', true)
                    : cell('Comprimento de onda', num ? 'λ = v ÷ f = ' + nf(v, 2) + ' ÷ ' + nf(p.f, 2) + ' = ' + nf(lam, 2) + ' m' : 'meça na régua', true)) +
                (p.mode === 'estac' ? cell('Padrão', est, true) : '');
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('pulse').addEventListener('click', () => { st.pulseT = st.t; });
        S('reset').addEventListener('click', reset);
        root.querySelectorAll('input[name="co-mode"]').forEach(r => r.addEventListener('change', () => {
            const m = radio(root, 'co-mode'); if (m !== 'estac') root.querySelector('input[name="co-end"][value="' + (m === 'pulso' ? 'fixa' : 'longe') + '"]').checked = true;
            if (m === 'estac') S('f').value = 1.5; reset(); draw();
        }));
        root.querySelectorAll('input[name="co-end"]').forEach(r => r.addEventListener('change', () => { reset(); draw(); }));
        S('t').addEventListener('input', () => { st.maxAbs.fill(0); draw(); });
        S('f').addEventListener('input', () => { st.maxAbs.fill(0); draw(); });
        ['a', 'd'].forEach(k => S(k).addEventListener('input', draw));
        ['num', 'ruler', 'slow'].forEach(k => S(k).addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       4. SOM: ALTURA, VOLUME, TIMBRE E BATIMENTOS (com áudio)
       ===================================================================== */
    const TIMBRES = {
        puro: { name: 'diapasão (senoide pura)', h: [1] },
        flauta: { name: 'flauta', h: [1, 0.35, 0.12, 0.05] },
        clarinete: { name: 'clarinete', h: [1, 0, 0.45, 0, 0.25, 0, 0.12, 0, 0.06] },
        violino: { name: 'violino', h: [1, 0.5, 0.33, 0.25, 0.2, 0.16, 0.14, 0.12, 0.1, 0.09] }
    };
    let audioCtx = null;
    function getAudio() {
        if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; audioCtx = new AC(); }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    }
    function initSom(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="so-cv" aria-label="Moléculas de ar, forma da onda e harmônicos do som"></canvas></div>' +
              '<div class="lab-side">' +
                '<button class="btn small primary" id="so-play" type="button"><i class="fa-solid fa-volume-high"></i> Tocar</button>' +
                '<div class="ctl"><label>Altura (frequência) <output id="so-fv"></output></label><input type="range" id="so-f" min="0" max="1" step="0.001" value="0.5"></div>' +
                '<div class="ctl"><label>Volume <output id="so-vv"></output></label><input type="range" id="so-v" min="0" max="1" step="0.01" value="0.35"></div>' +
                '<div><span class="muted-p" style="font-size:.82rem">Timbre</span>' + seg('so-tim', Object.keys(TIMBRES).map(k => [k, TIMBRES[k].name]), 'puro') + '</div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="so-beat"> segunda nota (batimento)</label></div>' +
                '<div class="ctl" id="so-dbox" hidden><label>Diferença da segunda nota <output id="so-dv"></output></label><input type="range" id="so-d" min="0" max="12" step="0.5" value="3"></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="so-num"> mostrar números</label></div>' +
                '<p class="muted-p" style="font-size:.8rem;margin:2px 0 0"><i class="fa-solid fa-headphones"></i> Comece com o volume baixo. Sons muito agudos podem não sair em alto-falantes pequenos.</p>' +
                '<div class="readout" id="so-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Em cima, as moléculas de ar: elas só vão e voltam, formando regiões apertadas (compressões) e folgadas (rarefações) que avançam. No meio, a pressão num ponto ao longo do tempo. Embaixo, os ingredientes do som: a nota fundamental e os harmônicos, que dão o timbre.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Suba a altura e veja as compressões ficarem mais juntas. Aumente o volume: a forma é a mesma, só mais alta. Troque o timbre na mesma nota: a frequência não muda, mudam os harmônicos. Ligue a segunda nota e ouça o volume "pulsar": é o batimento que os músicos usam para afinar.</div>' +
            '</div>';
        const S = k => $('#so-' + k, root), cv = S('cv');
        const fOf = u => 55 * Math.pow(2, u * 6); /* 55 Hz a 3 520 Hz, escala de oitavas */
        const NOTES = ['lá', 'lá♯', 'si', 'dó', 'dó♯', 'ré', 'ré♯', 'mi', 'fá', 'fá♯', 'sol', 'sol♯'];
        function note(f) { const n = Math.round(12 * Math.log2(f / 440)); const name = NOTES[((n % 12) + 12) % 12]; const fn = 440 * Math.pow(2, n / 12); return { name, cents: Math.round(1200 * Math.log2(f / fn)) }; }
        const P = () => ({ f: fOf(+S('f').value), vol: +S('v').value, tim: radio(root, 'so-tim'), beat: S('beat').checked, d: +S('d').value });
        const st = { t: 0, playing: false, nodes: null, ph: 0 };
        function wave(ac, tim) {
            const h = TIMBRES[tim].h, re = new Float32Array(h.length + 1), im = new Float32Array(h.length + 1);
            h.forEach((a, i) => { im[i + 1] = a; });
            return ac.createPeriodicWave(re, im, { disableNormalization: false });
        }
        function start() {
            const ac = getAudio(); if (!ac) { S('out').insertAdjacentHTML('afterbegin', cell('Áudio', 'este navegador não toca sons', true)); return; }
            const p = P(), g = ac.createGain(); g.gain.value = 0; g.connect(ac.destination);
            const o1 = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain();
            o1.setPeriodicWave(wave(ac, p.tim)); o2.setPeriodicWave(wave(ac, p.tim));
            o1.frequency.value = p.f; o2.frequency.value = p.f + p.d; g2.gain.value = p.beat ? 1 : 0;
            o1.connect(g); o2.connect(g2); g2.connect(g); o1.start(); o2.start();
            st.nodes = { g, o1, o2, g2, tim: p.tim }; st.playing = true; apply(true);
            S('play').innerHTML = '<i class="fa-solid fa-stop"></i> Parar';
        }
        function stop() {
            if (!st.nodes) return; const ac = getAudio(), n = st.nodes; st.nodes = null; st.playing = false;
            n.g.gain.setTargetAtTime(0, ac.currentTime, 0.03); setTimeout(() => { try { n.o1.stop(); n.o2.stop(); n.g.disconnect(); } catch (e) { /* */ } }, 200);
            S('play').innerHTML = '<i class="fa-solid fa-volume-high"></i> Tocar';
        }
        function apply(fresh) {
            if (!st.nodes) return; const ac = getAudio(), p = P(), n = st.nodes, now = ac.currentTime;
            if (n.tim !== p.tim) { n.o1.setPeriodicWave(wave(ac, p.tim)); n.o2.setPeriodicWave(wave(ac, p.tim)); n.tim = p.tim; }
            n.o1.frequency.setTargetAtTime(p.f, now, 0.02); n.o2.frequency.setTargetAtTime(p.f + p.d, now, 0.02);
            n.g2.gain.setTargetAtTime(p.beat ? 1 : 0, now, 0.02);
            /* volume em escala perceptiva, com folga para não saturar */
            n.g.gain.setTargetAtTime(0.25 * p.vol * p.vol / (p.beat ? 2 : 1), now, fresh ? 0.05 : 0.02);
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            const h1 = H * 0.36, h2 = H * 0.3, h3 = H - h1 - h2 - 12;
            /* moléculas: deslocamento longitudinal s = A sin(kx − ωt); velocidade visual reduzida */
            const vis = Math.log2(p.f / 55) + 1, kx = vis * TAU / W * 2.2, wt = st.ph, amp = 3 + 9 * p.vol;
            const rows = Math.floor(h1 / 14), cols = Math.floor(W / 9);
            c.fillStyle = '#0b1324'; c.fillRect(0, 0, W, h1);
            for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
                const x0 = (q + 0.5 + ((r * 37) % 10) / 20) * 9, y = 8 + r * 14 + ((q * 13) % 7) - 3;
                const s = amp * Math.sin(kx * x0 - wt) + (p.beat ? amp * Math.sin(kx * (1 + p.d / p.f) * x0 - wt * (1 + p.d / p.f)) : 0) * 0.7;
                const comp = -Math.cos(kx * x0 - wt); c.fillStyle = comp > 0.3 ? '#93c5fd' : comp < -0.3 ? '#334155' : '#64748b';
                c.fillRect(x0 + s - 1.5, y - 1.5, 3, 3);
            }
            label(c, 'moléculas de ar (claras = compressão)', 8, h1 - 8, '#94a3b8', F(600, 10));
            /* forma de onda da pressão (5 ms ou 4 períodos) */
            const R2 = { x: 0, y: h1 + 6, w: W, h: h2 }, span = Math.max(4 / p.f, 0.004), T = span;
            const pts = [], pts2 = [];
            const hs = TIMBRES[p.tim].h, norm = hs.reduce((a, b) => a + b, 0);
            const sig = (t, f) => hs.reduce((s, a, i) => s + a * Math.sin(TAU * f * (i + 1) * t), 0) / norm;
            const longSpan = p.beat && p.d > 0 ? Math.min(2, 2 / p.d) : span;
            for (let i = 0; i <= 600; i++) { const t = longSpan * i / 600; let y = sig(t, p.f) * p.vol; if (p.beat) y = (sig(t, p.f) + sig(t, p.f + p.d)) / 2 * p.vol; pts.push([t * 1000, y]); }
            const g2 = graphFrame(c, R2, p.beat && p.d > 0 ? 'tempo (ms) · batimento' : 'tempo (ms)', 'pressão no ouvido', longSpan * 1000, -1, 1, { xstep: longSpan * 1000 / 4, xevery: 1, ystep: 1 });
            plotLine(c, g2, pts, '#fbbf24', 1.6);
            if (p.beat && p.d > 0) { const env = []; for (let i = 0; i <= 200; i++) { const t = longSpan * i / 200; env.push([t * 1000, Math.abs(Math.cos(Math.PI * p.d * t)) * p.vol]); } plotLine(c, g2, env, 'rgba(244,114,182,.7)', 1.2, [4, 3]); }
            /* espectro: barras dos harmônicos */
            const R3 = { x: 0, y: h1 + h2 + 12, w: W, h: h3 };
            const nmax = 10, g3 = graphFrame(c, R3, 'harmônico (múltiplo da fundamental)', 'ingredientes do timbre', nmax + 1, 0, 1, { xstep: 1, xevery: 1, ystep: 0.5 });
            hs.forEach((a, i) => { if (!a) return; const x = g3.X(i + 1), bw = Math.max(6, (g3.x1 - g3.x0) / (nmax + 1) * 0.5); c.fillStyle = i ? '#a78bfa' : '#fbbf24'; c.fillRect(x - bw / 2, g3.Y(a), bw, g3.y0 - g3.Y(a)); if (num) { if (a > 0.75) ink(c, nf(p.f * (i + 1), 0) + ' Hz', x, g3.Y(a) + 10, '#0f172a', F(700, 9)); else label(c, nf(p.f * (i + 1), 0) + ' Hz', x, g3.Y(a) - 8, '#cbd5e1', F(600, 9), 'center'); } });
            readout(p);
        }
        function readout(p) {
            const num = S('num').checked, n = note(p.f);
            S('fv').textContent = nf(p.f, 0) + ' Hz · ' + n.name + (Math.abs(n.cents) > 15 ? (n.cents > 0 ? ' (alto)' : ' (baixo)') : '');
            S('vv').textContent = p.vol < 0.2 ? 'baixo' : p.vol < 0.6 ? 'médio' : 'alto';
            S('dv').textContent = '+' + nf(p.d, 1) + ' Hz'; S('dbox').hidden = !p.beat;
            const lam = 343 / p.f;
            S('out').innerHTML =
                cell('Nota', n.name + ' · ' + (p.f < 250 ? 'grave' : p.f < 1000 ? 'médio' : 'agudo'), true) +
                cell('Comprimento de onda no ar', num ? 'λ = 343 ÷ ' + nf(p.f, 0) + ' = ' + (lam >= 1 ? nf(lam, 2) + ' m' : nf(lam * 100, 1) + ' cm') : 'ligue "mostrar números"', true) +
                (p.beat ? cell('Batimento', p.d ? (num ? nf(p.d, 1) + ' pulsos por segundo' : 'o volume pulsa') : 'notas iguais: não pulsa', true) : '');
        }
        const anim = animator(cv, dt => { st.t += dt; st.ph += dt * TAU * (0.6 + 0.4 * Math.log2(P().f / 55)); draw(); });
        S('play').addEventListener('click', () => { st.playing ? stop() : start(); });
        ['f', 'v', 'd'].forEach(k => S(k).addEventListener('input', () => { apply(); draw(); }));
        root.querySelectorAll('input[name="so-tim"]').forEach(r => r.addEventListener('change', () => { apply(); draw(); }));
        ['beat', 'num'].forEach(k => S(k).addEventListener('change', () => { apply(); draw(); }));
        /* para o som ao sair do simulador ou esconder a aba */
        const guard = () => { if (st.playing && (!visible(cv) || document.hidden)) stop(); };
        document.addEventListener('visibilitychange', guard); window.addEventListener('hashchange', () => setTimeout(guard, 50));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       5. CUBA DE ONDAS (duas fontes, uma fenda, duas fendas)
       ===================================================================== */
    function initCuba(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="cu-cv" aria-label="Ondas na água vistas de cima"></canvas></div>' +
              '<div class="lab-side">' +
                seg('cu-mode', [['duas', 'duas fontes'], ['fenda', 'uma fenda'], ['dupla', 'duas fendas']], 'duas') +
                '<div class="ctl"><label>Comprimento de onda <output id="cu-lv"></output></label><input type="range" id="cu-l" min="0.6" max="3" step="0.05" value="1.4"></div>' +
                '<div class="ctl" id="cu-sbox"><label id="cu-slab">Distância entre as fontes <output id="cu-sv"></output></label><input type="range" id="cu-s" min="0.5" max="8" step="0.1" value="4"></div>' +
                '<div class="ctl" id="cu-pbox"><label>Fontes fora de compasso <output id="cu-pv"></output></label><input type="range" id="cu-p" min="0" max="1" step="0.05" value="0"></div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="cu-freeze"> congelar</label><label><input type="checkbox" id="cu-avg"> mostrar só a agitação média</label><label><input type="checkbox" id="cu-num"> mostrar números</label></div>' +
                '<div class="readout" id="cu-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Água vista de cima: claro é crista, escuro é vale. Onde duas cristas chegam juntas, a água sobe o dobro (interferência construtiva); onde crista encontra vale, a água fica quase parada (destrutiva). A régua da borda está em centímetros.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Com duas fontes, afaste-as e conte as faixas paradas. Diminua o comprimento de onda: as faixas ficam mais juntas. Na fenda, feche a abertura até ficar menor que o comprimento de onda e veja a onda se abrir para os lados (difração). Ligue "agitação média" para ver as faixas sem o movimento.</div>' +
            '</div>';
        const S = k => $('#cu-' + k, root), cv = S('cv');
        const st = { t: 0 };
        const P = () => ({ mode: radio(root, 'cu-mode'), lam: +S('l').value, s: +S('s').value, ph: +S('p').value, avg: S('avg').checked });
        const GW = 200, GH = 140; let img = null, off = null;
        function sources(p, Wcm, Hcm) {
            /* fontes em cm. Fendas: barreira em y = 0,25 H, onda plana chega de cima; usa fontes de Huygens na abertura */
            if (p.mode === 'duas') return { list: [[Wcm / 2 - p.s / 2, Hcm * 0.15, 0], [Wcm / 2 + p.s / 2, Hcm * 0.15, p.ph * Math.PI]], wall: null };
            const wy = Hcm * 0.25, list = [], add = (x0, x1) => { const n = Math.max(2, Math.ceil((x1 - x0) / (p.lam / 3))); for (let i = 0; i < n; i++) list.push([x0 + (x1 - x0) * (i + 0.5) / n, wy, 0, 1 / n * Math.min(1, (x1 - x0) / p.lam) * 3.2]); };
            if (p.mode === 'fenda') add(Wcm / 2 - p.s / 2, Wcm / 2 + p.s / 2);
            else { const a = 0.5; add(Wcm / 2 - p.s / 2 - a / 2, Wcm / 2 - p.s / 2 + a / 2); add(Wcm / 2 + p.s / 2 - a / 2, Wcm / 2 + p.s / 2 + a / 2); }
            return { list, wall: wy };
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            const Wcm = 30, Hcm = Wcm * H / W, k = TAU / p.lam, w = TAU * 0.8;
            const src = sources(p, Wcm, Hcm);
            if (!off) { off = document.createElement('canvas'); off.width = GW; off.height = GH; img = off.getContext('2d').createImageData(GW, GH); }
            const gh = Math.round(GW * H / W), useH = Math.min(GH, gh), D = img.data;
            for (let j = 0; j < useH; j++) {
                const y = (j + 0.5) / useH * Hcm;
                for (let i = 0; i < GW; i++) {
                    const x = (i + 0.5) / GW * Wcm; let re = 0, im = 0, v;
                    if (src.wall !== null && y < src.wall) { /* onda plana chegando */ re = Math.cos(k * (y - src.wall)); im = Math.sin(k * (y - src.wall)); if (Math.abs(y - src.wall) < 0.15) { re = im = 0; } }
                    else for (const s of src.list) { const dx = x - s[0], dy = y - s[1], r = Math.sqrt(dx * dx + dy * dy) + 0.3, a = (s[3] || 1) / Math.sqrt(r) * 1.4, ph = k * r + s[2]; re += a * Math.cos(ph); im += a * Math.sin(ph); }
                    if (p.avg) v = Math.min(1, Math.sqrt(re * re + im * im) / 2) * 2 - 1;
                    else v = clamp((re * Math.cos(w * st.t) + im * Math.sin(w * st.t)) / 2, -1, 1);
                    const o = (j * GW + i) * 4, l = 0.5 + 0.5 * v;
                    D[o] = 10 + 60 * l; D[o + 1] = 40 + 140 * l; D[o + 2] = 80 + 175 * l; D[o + 3] = 255;
                }
            }
            off.getContext('2d').putImageData(img, 0, 0);
            c.imageSmoothingEnabled = true; c.drawImage(off, 0, 0, GW, useH, 0, 0, W, H);
            const X = x => x / Wcm * W, Y = y => y / Hcm * H;
            if (src.wall !== null) {
                c.fillStyle = '#334155';
                const gaps = p.mode === 'fenda' ? [[Wcm / 2 - p.s / 2, Wcm / 2 + p.s / 2]] : [[Wcm / 2 - p.s / 2 - 0.25, Wcm / 2 - p.s / 2 + 0.25], [Wcm / 2 + p.s / 2 - 0.25, Wcm / 2 + p.s / 2 + 0.25]];
                let x0 = 0; gaps.forEach(g => { c.fillRect(X(x0), Y(src.wall) - 4, X(g[0]) - X(x0), 8); x0 = g[1]; }); c.fillRect(X(x0), Y(src.wall) - 4, W - X(x0), 8);
            } else src.list.forEach(s => { c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(X(s[0]), Y(s[1]), 5, 0, TAU); c.fill(); });
            /* régua */
            c.strokeStyle = 'rgba(226,232,240,.6)'; c.lineWidth = 1; for (let x = 0; x <= Wcm; x++) { c.beginPath(); c.moveTo(X(x), H); c.lineTo(X(x), H - (x % 5 ? 4 : 9)); c.stroke(); if (x % 5 === 0 && x) label(c, x + ' cm', X(x), H - 16, '#e2e8f0', F(600, 9), 'center'); }
            if (num && p.mode !== 'fenda') {
                /* direções de máximo: d sen θ = mλ, desenhadas a partir do meio das fontes */
                const d = p.s, cx0 = Wcm / 2, cy0 = src.wall !== null ? src.wall : Hcm * 0.15;
                for (let m = -6; m <= 6; m++) { const sn = (m + (p.mode === 'duas' ? p.ph / 2 : 0)) * p.lam / d; if (Math.abs(sn) >= 1) continue; const th = Math.asin(sn), L = Hcm * 1.5; c.strokeStyle = 'rgba(253,224,71,.35)'; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(X(cx0), Y(cy0)); c.lineTo(X(cx0 + L * Math.sin(th)), Y(cy0 + L * Math.cos(th))); c.stroke(); c.setLineDash([]); }
            }
            if (num && p.mode === 'fenda' && p.s > p.lam) { const th = Math.asin(p.lam / p.s), cy0 = src.wall, L = Hcm * 1.5; [-1, 1].forEach(sg => { c.strokeStyle = 'rgba(244,114,182,.5)'; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(X(Wcm / 2), Y(cy0)); c.lineTo(X(Wcm / 2 + sg * L * Math.sin(th)), Y(cy0 + L * Math.cos(th))); c.stroke(); c.setLineDash([]); }); }
            readout(p);
        }
        function readout(p) {
            const num = S('num').checked, r = p.s / p.lam;
            S('lv').textContent = nf(p.lam, 2) + ' cm';
            S('slab').firstChild.textContent = p.mode === 'duas' ? 'Distância entre as fontes ' : p.mode === 'fenda' ? 'Largura da fenda ' : 'Distância entre as fendas ';
            S('sv').textContent = nf(p.s, 1) + ' cm'; S('pv').textContent = p.ph ? (p.ph === 1 ? 'oposto (meio ciclo)' : nf(p.ph * 180, 0) + '°') : 'juntas';
            S('pbox').hidden = p.mode !== 'duas';
            let lines = 0; for (let m = -20; m <= 20; m++) if (Math.abs(m + (p.mode === 'duas' ? p.ph / 2 : 0)) < r - 1e-9) lines++;
            S('out').innerHTML = p.mode === 'fenda'
                ? cell('Abertura ÷ comprimento de onda', nf(r, 1) + (r < 1 ? ' · a onda se espalha para todos os lados' : r < 3 ? ' · a onda se abre bastante' : ' · passa quase reta, com bordas abertas'), true) +
                  cell('Ângulo da primeira faixa escura', num ? (r > 1 ? 'sen θ = λ ÷ a → θ = ' + nf(Math.asin(1 / r) / D2R, 0) + '°' : 'não há: λ maior que a fenda') : 'ligue "mostrar números"', true)
                : cell('Faixas de máximo', num ? lines + ' direções (d sen θ = mλ)' : 'conte as faixas claras', true) +
                  cell('Distância ÷ comprimento de onda', nf(r, 1) + ' (mais distância ou λ menor → mais faixas)', true);
        }
        const anim = animator(cv, dt => { if (!S('freeze').checked && !P().avg) st.t += dt; draw(); });
        ['l', 's', 'p'].forEach(k => S(k).addEventListener('input', draw));
        root.querySelectorAll('input[name="cu-mode"]').forEach(r => r.addEventListener('change', () => { const m = radio(root, 'cu-mode'); S('s').value = m === 'duas' ? 4 : m === 'fenda' ? 3 : 3; draw(); }));
        ['freeze', 'avg', 'num'].forEach(k => S(k).addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       6. EFEITO DOPPLER (sirene que passa, com som opcional; cone de Mach)
       ===================================================================== */
    function initDoppler(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="dp-cv" aria-label="Fonte em movimento emitindo frentes de onda"></canvas></div>' +
              '<div class="lab-side">' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="dp-go" type="button"><i class="fa-solid fa-play"></i> Passar</button><button class="btn small" id="dp-snd" type="button"><i class="fa-solid fa-volume-xmark"></i> Som desligado</button></div>' +
                '<div class="ctl"><label>Velocidade da fonte <output id="dp-vv"></output></label><input type="range" id="dp-v" min="0" max="1.6" step="0.01" value="0.3"></div>' +
                '<div><span class="muted-p" style="font-size:.82rem">Fonte</span>' + seg('dp-src', [['amb', 'ambulância (no ar)'], ['jato', 'avião (no ar)'], ['barco', 'barco (na água)']], 'amb') + '</div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="dp-num"> mostrar números</label><label><input type="checkbox" id="dp-slow"> câmera lenta</label></div>' +
                '<div class="readout" id="dp-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Cada círculo é uma crista emitida pela fonte; ele cresce a partir do ponto onde a fonte estava naquele instante. À frente da fonte, as cristas se acumulam (som mais agudo); atrás, se espaçam (mais grave). As duas pessoas ouvem frequências diferentes ao mesmo tempo.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Ligue o som e passe a ambulância: ouça o tom cair quando ela passa por você (pessoa azul). Depois leve a velocidade além da velocidade da onda: as cristas se juntam num cone, a onda de choque do estrondo sônico, e o rastro em V de um barco.</div>' +
            '</div>';
        const S = k => $('#dp-' + k, root), cv = S('cv');
        const SRC = { amb: { c: 343, f: 700, vmax: 1.6, col: '#f8fafc' }, jato: { c: 343, f: 300, col: '#cbd5e1' }, barco: { c: 1.2, f: 1.5, col: '#fbbf24' } };
        const st = { run: false, x: -0.1, t: 0, crests: [], lastEmit: 0, snd: false, osc: null, gain: null };
        const P = () => ({ m: +S('v').value, src: radio(root, 'dp-src') });
        /* mundo: 0..1 em x (largura); velocidade da onda c = 0,12 larguras por segundo (visual); fonte v = m·c */
        const CV = 0.12, PER = 0.35; /* segundos entre cristas (visual) */
        function heard(p, ox) {
            /* frequência ouvida pelo observador em ox (no eixo da fonte): Doppler clássico, fonte em movimento */
            const s = SRC[p.src], dir = Math.sign(ox - st.x) || 1, vs = p.m * s.c;
            if (p.m >= 1 && dir > 0) return null; /* à frente de uma fonte supersônica: ainda não chegou nada */
            return s.f * s.c / (s.c - dir * vs);
        }
        function step(dt) {
            if (!st.run) return;
            const p = P(), slow = S('slow').checked ? 0.35 : 1; dt = Math.min(dt, 0.05) * slow;
            st.t += dt; st.x += p.m * CV * dt;
            if (st.t - st.lastEmit >= PER) { st.crests.push([st.x, st.t]); st.lastEmit = st.t; }
            st.crests = st.crests.filter(q => (st.t - q[1]) * CV < 1.6);
            if (st.x > 1.15) { st.run = false; S('go').innerHTML = '<i class="fa-solid fa-play"></i> Passar de novo'; }
            sound(p);
        }
        function sound(p) {
            if (!st.snd || !st.osc) return; const ac = getAudio(); if (!ac) return;
            const s = SRC[p.src], ox = 0.62; let f = null;
            if (st.run) { /* considera o atraso: frequência de quem emitiu o som que chega agora (aproximação: usa a posição atual) */ f = heard(p, ox); }
            const fa = p.src === 'barco' ? null : f;
            st.gain.gain.setTargetAtTime(fa ? 0.07 * Math.max(0.15, 1 - Math.abs(st.x - ox) * 1.4) : 0, ac.currentTime, 0.05);
            if (fa) st.osc.frequency.setTargetAtTime(Math.min(4000, fa), ac.currentTime, 0.03);
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked, s = SRC[p.src];
            const sc = W, mid = H * 0.48, X = x => x * sc;
            c.fillStyle = p.src === 'barco' ? '#0c4a6e' : '#0b1730'; c.fillRect(0, 0, W, H);
            if (p.src !== 'barco') { c.fillStyle = '#1f2937'; c.fillRect(0, mid + 16, W, 10); }
            c.lineWidth = 1.6;
            st.crests.forEach(q => { const r = (st.t - q[1]) * CV * sc, age = (st.t - q[1]) * CV; c.strokeStyle = 'rgba(147,197,253,' + Math.max(0.12, 0.85 - age * 0.5) + ')'; c.beginPath(); c.arc(X(q[0]), mid, r, 0, TAU); c.stroke(); });
            if (p.m > 1 && st.crests.length > 2) { const a = Math.asin(1 / p.m), L = W; c.strokeStyle = 'rgba(244,114,182,.8)'; c.lineWidth = 2; [-1, 1].forEach(sg => { c.beginPath(); c.moveTo(X(st.x), mid); c.lineTo(X(st.x) - L * Math.cos(a), mid + sg * L * Math.sin(a)); c.stroke(); }); }
            /* fonte */
            const fx = X(st.x);
            if (p.src === 'amb') { c.fillStyle = '#f8fafc'; c.fillRect(fx - 22, mid - 12, 44, 24); c.fillStyle = '#ef4444'; c.fillRect(fx - 4, mid - 18, 8, 6); c.fillRect(fx - 20, mid - 2, 40, 4); }
            else if (p.src === 'jato') { c.fillStyle = '#cbd5e1'; c.beginPath(); c.moveTo(fx + 24, mid); c.lineTo(fx - 18, mid - 5); c.lineTo(fx - 18, mid + 5); c.fill(); c.fillRect(fx - 6, mid - 16, 6, 32); }
            else { c.fillStyle = '#fbbf24'; c.beginPath(); c.moveTo(fx + 18, mid); c.lineTo(fx - 14, mid - 8); c.lineTo(fx - 14, mid + 8); c.fill(); }
            /* observadores */
            const obs = [[0.62, '#60a5fa', 'você'], [0.08, '#34d399', 'amiga']];
            obs.forEach(o => { const ox = X(o[0]), oy = mid + (p.src === 'barco' ? 60 : 44); c.fillStyle = o[1]; c.beginPath(); c.arc(ox, oy - 14, 7, 0, TAU); c.fill(); c.fillRect(ox - 5, oy - 7, 10, 16); label(c, o[2], ox, oy + 18, o[1], F(700, 10), 'center'); });
            readout(p);
        }
        function fmt(f, s) { return s.c < 10 ? nf(f, 2) + ' Hz' : nf(f, 0) + ' Hz'; }
        function readout(p) {
            const num = S('num').checked, s = SRC[p.src], vs = p.m * s.c;
            S('vv').textContent = nf(p.m * 100, 0) + '% da velocidade da onda' + (num ? ' (' + (s.c < 10 ? nf(vs, 2) + ' m/s' : nf(vs * 3.6, 0) + ' km/h') + ')' : '');
            const fY = heard(p, 0.62), fA = heard(p, 0.08);
            const word = f => f === null ? 'ainda não ouve nada' : f > s.f * 1.02 ? 'mais agudo' : f < s.f * 0.98 ? 'mais grave' : 'igual';
            S('out').innerHTML =
                cell('Você (azul) ouve', num && fY !== null ? fmt(fY, s) + ' (' + word(fY) + ')' : word(fY), true) +
                cell('Sua amiga (verde) ouve', num && fA !== null ? fmt(fA, s) + ' (' + word(fA) + ')' : word(fA), true) +
                cell('A fonte emite', num ? fmt(s.f, s) + (p.m >= 1 ? ' · número de Mach ' + nf(p.m, 2) : '') : (p.m >= 1 ? 'mais rápida que a própria onda' : 'sempre a mesma frequência'), true);
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('go').addEventListener('click', () => {
            if (st.run) { st.run = false; S('go').innerHTML = '<i class="fa-solid fa-play"></i> Continuar'; return; }
            if (st.x > 1.1 || !st.t) { st.x = -0.1; st.t = 0; st.crests = []; st.lastEmit = -PER; }
            st.run = true; S('go').innerHTML = '<i class="fa-solid fa-pause"></i> Pausar';
        });
        S('snd').addEventListener('click', () => {
            st.snd = !st.snd; S('snd').innerHTML = st.snd ? '<i class="fa-solid fa-volume-high"></i> Som ligado' : '<i class="fa-solid fa-volume-xmark"></i> Som desligado';
            const ac = getAudio(); if (!ac) return;
            if (st.snd && !st.osc) { st.osc = ac.createOscillator(); st.osc.type = 'triangle'; st.gain = ac.createGain(); st.gain.gain.value = 0; st.osc.connect(st.gain); st.gain.connect(ac.destination); st.osc.start(); }
            if (!st.snd && st.osc) { const o = st.osc, g = st.gain; st.osc = null; g.gain.setTargetAtTime(0, ac.currentTime, 0.03); setTimeout(() => { try { o.stop(); g.disconnect(); } catch (e) { /* */ } }, 200); }
        });
        const guard = () => { if (st.snd && (!visible(cv) || document.hidden)) S('snd').click(); };
        document.addEventListener('visibilitychange', guard); window.addEventListener('hashchange', () => setTimeout(guard, 50));
        S('v').addEventListener('input', draw); root.querySelectorAll('input[name="dp-src"]').forEach(r => r.addEventListener('change', () => { if (radio(root, 'dp-src') === 'jato' && +S('v').value < 0.8) S('v').value = 1.3; draw(); }));
        ['num', 'slow'].forEach(k => S(k).addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    return { init: { pendulo: initPendulo, ressonancia: initRessonancia, corda: initCorda, som: initSom, cuba: initCuba, doppler: initDoppler } };
})();
