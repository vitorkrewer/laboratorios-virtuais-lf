/* Eletromagnetismo: simuladores Cargas e campo, Circuitos, Capacitor, Ímãs, Indução e Onda eletromagnética.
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
    function heatCol(u, a) {
        u = clamp(u, 0, 1);
        const stops = [[0, [59, 130, 246]], [0.35, [125, 211, 252]], [0.55, [253, 224, 71]], [0.75, [251, 146, 60]], [1, [239, 68, 68]]];
        let i = 0; while (i < stops.length - 2 && u > stops[i + 1][0]) i++;
        const [u0, c0] = stops[i], [u1, c1] = stops[i + 1], k = (u - u0) / (u1 - u0);
        return rgba([0, 1, 2].map(j => Math.round(c0[j] + (c1[j] - c0[j]) * k)), a);
    }

    /* =====================================================================
       1. CARGAS, FORÇAS E CAMPO ELÉTRICO
       ===================================================================== */
    const KC = 8.99e9;
    function initCampo(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="ca-cv" aria-label="Cargas elétricas e o campo em volta delas"></canvas></div>' +
              '<div class="lab-side">' +
                seg('ca-mode', [['forca', 'duas cargas e a força'], ['campo', 'campo elétrico']], 'forca') +
                '<div id="ca-fbox">' +
                  '<div class="ctl"><label>Carga da esquerda <output id="ca-q1v"></output></label><input type="range" id="ca-q1" min="-5" max="5" step="0.5" value="2"></div>' +
                  '<div class="ctl"><label>Carga da direita <output id="ca-q2v"></output></label><input type="range" id="ca-q2" min="-5" max="5" step="0.5" value="-2"></div>' +
                  '<div class="ctl"><label>Distância <output id="ca-dv"></output></label><input type="range" id="ca-d" min="0.1" max="1" step="0.01" value="0.5"></div>' +
                '</div>' +
                '<div id="ca-cbox" hidden>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Clique no quadro para</span>' + seg('ca-tool', [['pos', 'pôr carga +'], ['neg', 'pôr carga −'], ['move', 'arrastar (duplo clique apaga)']], 'move') + '</div>' +
                  '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="ca-arr" checked> setas</label><label><input type="checkbox" id="ca-lines"> linhas de campo</label><label><input type="checkbox" id="ca-pot"> potencial (cores)</label></div>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="ca-test" type="button"><i class="fa-solid fa-circle-dot"></i> Soltar carga de prova</button><button class="btn small" id="ca-pre" type="button"><i class="fa-solid fa-shapes"></i> Exemplo seguinte</button><button class="btn small" id="ca-clr" type="button"><i class="fa-solid fa-eraser"></i> Limpar</button></div>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="ca-num"> mostrar números</label></div>' +
                '<div class="readout" id="ca-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Vermelho é carga positiva, azul é negativa. Cargas iguais se repelem e opostas se atraem, com forças de mesmo tamanho nas duas (ação e reação). O <em>campo</em> mostra, em cada ponto, para onde seria empurrada uma pequena carga positiva colocada ali.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Na força, dobre a distância e veja a seta cair para um quarto. Dobre uma das cargas: a força dobra. No campo, monte um dipolo (+ e −) e solte a carga de prova; depois ligue as linhas de campo e o potencial.</div>' +
            '</div>';
        const S = k => $('#ca-' + k, root), cv = S('cv');
        const st = { Q: [], drag: null, probe: null, trail: [], preset: 0, img: null, off: null };
        const PRESETS = [
            W => [{ x: 0.38, y: 0.5, q: 1 }, { x: 0.62, y: 0.5, q: -1 }],
            W => [{ x: 0.38, y: 0.5, q: 1 }, { x: 0.62, y: 0.5, q: 1 }],
            W => [{ x: 0.5, y: 0.5, q: 2 }, { x: 0.3, y: 0.3, q: -1 }, { x: 0.7, y: 0.7, q: -1 }],
            W => { const a = []; for (let i = 0; i < 9; i++) { a.push({ x: 0.15 + i * 0.0875, y: 0.3, q: 0.5 }); a.push({ x: 0.15 + i * 0.0875, y: 0.7, q: -0.5 }); } return a; }
        ];
        const P = () => ({ mode: radio(root, 'ca-mode'), q1: +S('q1').value, q2: +S('q2').value, d: +S('d').value, tool: radio(root, 'ca-tool') });
        function loadPreset(i) { st.preset = i % PRESETS.length; st.Q = PRESETS[st.preset]().map(q => Object.assign({}, q)); st.probe = null; st.trail = []; }
        /* campo num ponto (x, y em frações da largura e da altura); distâncias medidas em larguras do quadro.
           Devolve componentes físicas (mesma direção que em pixels) e o potencial; unidades arbitrárias */
        function field(x, y, W, H) {
            let ex = 0, ey = 0, v = 0; const asp = H / W;
            st.Q.forEach(c => { const dx = x - c.x, dy = (y - c.y) * asp, r2 = dx * dx + dy * dy + 1e-4, r = Math.sqrt(r2); ex += c.q * dx / (r2 * r); ey += c.q * dy / (r2 * r); v += c.q / r; });
            return { ex, ey, v };
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'forca') drawForca(c, W, H, p, num); else drawCampo(c, W, H, p, num);
            readout(p);
        }
        function drawCharge(c, x, y, q, r) {
            const col = q > 0 ? '#ef4444' : q < 0 ? '#3b82f6' : '#64748b';
            c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
            c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - r * 0.45, y); c.lineTo(x + r * 0.45, y); if (q > 0) { c.moveTo(x, y - r * 0.45); c.lineTo(x, y + r * 0.45); } c.stroke();
        }
        function drawForca(c, W, H, p, num) {
            const cy = H * 0.45, scale = (W - 120) / 1.0, x1 = W / 2 - p.d * scale / 2, x2 = W / 2 + p.d * scale / 2;
            /* régua */
            c.strokeStyle = '#334155'; c.lineWidth = 1; c.beginPath(); c.moveTo(60, H * 0.78); c.lineTo(W - 60, H * 0.78); c.stroke();
            for (let i = 0; i <= 10; i++) { const x = 60 + i * (W - 120) / 10; c.beginPath(); c.moveTo(x, H * 0.78); c.lineTo(x, H * 0.78 - 6); c.stroke(); if (i % 2 === 0) label(c, nf(i / 10, 1) + ' m', x, H * 0.78 + 12, '#64748b', F(500, 9), 'center'); }
            c.strokeStyle = 'rgba(148,163,184,.5)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x1, cy + 40); c.lineTo(x1, H * 0.78); c.moveTo(x2, cy + 40); c.lineTo(x2, H * 0.78); c.stroke(); c.setLineDash([]);
            const r1 = 12 + 3 * Math.abs(p.q1), r2 = 12 + 3 * Math.abs(p.q2);
            drawCharge(c, x1, cy, p.q1, r1); drawCharge(c, x2, cy, p.q2, r2);
            const Fn = KC * p.q1 * 1e-6 * p.q2 * 1e-6 / (p.d * p.d); /* > 0 repulsão */
            const L = Math.abs(Fn) < 1e-12 ? 0 : Math.min(W * 0.28, 4 + 150 * Math.abs(Fn) / 0.4); /* proporcional à força: 0,4 N ↔ 150 px */
            if (L) { const s = Fn > 0 ? 1 : -1; arrowPx(c, x1 - s * r1 * 0, cy, x1 - s * L, cy, '#fde047', 4); arrowPx(c, x2, cy, x2 + s * L, cy, '#fde047', 4); }
            label(c, Fn > 0 ? 'repulsão' : Fn < 0 ? 'atração' : 'sem força (uma carga é zero)', W / 2, 24, '#fde68a', F(800, 15), 'center');
            if (num) { label(c, nf(Math.abs(Fn), Math.abs(Fn) < 10 ? 2 : 0) + ' N', x1 - (Fn > 0 ? L / 2 : -L / 2), cy - 22, '#fde047', F(700, 11), 'center'); label(c, nf(Math.abs(Fn), Math.abs(Fn) < 10 ? 2 : 0) + ' N', x2 + (Fn > 0 ? L / 2 : -L / 2), cy - 22, '#fde047', F(700, 11), 'center'); }
        }
        function drawCampo(c, W, H, p, num) {
            if (!st.Q.length && st.preset === 0 && !st.cleared) loadPreset(0);
            if (S('pot').checked && st.Q.length) {
                const gw = 120, gh = Math.round(gw * H / W);
                if (!st.off || st.off.width !== gw || st.off.height !== gh) { st.off = document.createElement('canvas'); st.off.width = gw; st.off.height = gh; st.img = st.off.getContext('2d').createImageData(gw, gh); }
                const D = st.img.data;
                for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
                    const f = field((i + 0.5) / gw, (j + 0.5) / gh, W, H), u = Math.tanh(f.v / 12), o = (j * gw + i) * 4, band = Math.abs(((f.v / 3) % 1 + 1) % 1 - 0.5) < 0.04 ? 1.6 : 1;
                    D[o] = u > 0 ? 20 + 150 * u * band : 10; D[o + 1] = 14 + 10 * Math.abs(u); D[o + 2] = u < 0 ? 30 - 160 * u * band : 22; D[o + 3] = 255;
                }
                st.off.getContext('2d').putImageData(st.img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(st.off, 0, 0, W, H);
            }
            if (S('arr').checked && st.Q.length) {
                const step = 34;
                for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
                    const f = field(x / W, y / H, W, H), m = Math.hypot(f.ex, f.ey); if (!m) continue;
                    const len = Math.min(step * 0.8, 6 + 7 * Math.log10(1 + m * 0.05)), ux = f.ex / Math.hypot(f.ex, f.ey), uy = f.ey / Math.hypot(f.ex, f.ey);
                    arrowPx(c, x - ux * len / 2, y - uy * len / 2, x + ux * len / 2, y + uy * len / 2, heatCol(Math.log10(1 + m) / 3.2, 0.85), 1.4);
                }
            }
            if (S('lines').checked) traceLines(c, W, H);
            if (st.trail.length > 1) { c.strokeStyle = '#fde047'; c.lineWidth = 2; c.beginPath(); st.trail.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); }
            if (st.probe) { c.fillStyle = '#fde047'; c.beginPath(); c.arc(st.probe.x * W, st.probe.y * H, 6, 0, TAU); c.fill(); }
            st.Q.forEach(q => drawCharge(c, q.x * W, q.y * H, q.q, 10 + 4 * Math.sqrt(Math.abs(q.q))));
            if (!st.Q.length) label(c, 'clique para pôr cargas (escolha + ou − ao lado)', W / 2, H / 2, '#94a3b8', F(600, 13), 'center');
        }
        function traceLines(c, W, H) {
            c.strokeStyle = 'rgba(226,232,240,.55)'; c.lineWidth = 1.2;
            st.Q.forEach(src => {
                if (src.q <= 0) return; const n = Math.round(10 * Math.sqrt(src.q) + 4);
                for (let k = 0; k < n; k++) {
                    let x = src.x * W + 12 * Math.cos(k / n * TAU), y = src.y * H + 12 * Math.sin(k / n * TAU);
                    c.beginPath(); c.moveTo(x, y);
                    for (let s = 0; s < 500; s++) {
                        const f = field(x / W, y / H, W, H), m = Math.hypot(f.ex, f.ey); if (!m) break;
                        x += 4 * f.ex / m; y += 4 * f.ey / m; c.lineTo(x, y);
                        if (x < 0 || y < 0 || x > W || y > H) break;
                        if (st.Q.some(q => q.q < 0 && Math.hypot(q.x * W - x, q.y * H - y) < 10)) break;
                    }
                    c.stroke();
                }
            });
        }
        function readout(p) {
            const num = S('num').checked;
            S('q1v').textContent = nf(p.q1, 1) + ' µC'; S('q2v').textContent = nf(p.q2, 1) + ' µC'; S('dv').textContent = nf(p.d * 100, 0) + ' cm';
            S('fbox').hidden = p.mode !== 'forca'; S('cbox').hidden = p.mode !== 'campo';
            if (p.mode === 'forca') {
                const Fn = KC * p.q1 * 1e-6 * p.q2 * 1e-6 / (p.d * p.d);
                S('out').innerHTML = cell('Força em cada carga', num ? nf(Math.abs(Fn), 3) + ' N (lei de Coulomb)' : (Fn > 0 ? 'se empurram' : Fn < 0 ? 'se puxam' : 'nenhuma'), true) +
                    cell('As duas setas', 'sempre do mesmo tamanho, em sentidos opostos', true) + (num ? cell('Para comparar', '1 N é mais ou menos o peso de uma maçã pequena', true) : '');
            } else {
                const n = st.Q.length, tot = st.Q.reduce((s, q) => s + q.q, 0);
                S('out').innerHTML = cell('Cargas no quadro', n ? n + ' (carga total ' + (tot > 0 ? '+' : '') + nf(tot, 1) + ')' : 'nenhuma', true) +
                    cell('Carga de prova', st.probe ? 'segue o campo: sai das positivas e vai para as negativas' : 'solte uma para ver o caminho', true);
            }
        }
        function step(dt) {
            if (P().mode !== 'campo' || !st.probe) return; const gg = { W: cv.clientWidth, H: cv.clientHeight }; dt = Math.min(dt, 0.03);
            const pr = st.probe;
            for (let k = 0; k < 4; k++) {
                const f = field(pr.x, pr.y, gg.W, gg.H), h = dt / 4;
                pr.vx += f.ex * 0.02 * h; pr.vy += f.ey * 0.02 * h; pr.vx *= 0.995; pr.vy *= 0.995;
                const sp = Math.hypot(pr.vx, pr.vy), vmax = 0.6; if (sp > vmax) { pr.vx *= vmax / sp; pr.vy *= vmax / sp; }
                pr.x += pr.vx * h; pr.y += pr.vy * h * gg.W / gg.H;
            }
            st.trail.push([pr.x * gg.W, pr.y * gg.H]); if (st.trail.length > 600) st.trail.shift();
            if (pr.x < -0.1 || pr.x > 1.1 || pr.y < -0.1 || pr.y > 1.1 || st.Q.some(q => q.q < 0 && Math.hypot((q.x - pr.x) * gg.W, (q.y - pr.y) * gg.H) < 8)) st.probe = null;
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, r.width, r.height]; };
        cv.addEventListener('pointerdown', e => {
            if (P().mode !== 'campo') return; const [x, y, W, H] = pos(e), t = P().tool;
            const hit = st.Q.find(q => Math.hypot((q.x - x) * W, (q.y - y) * H) < 16);
            if (t === 'move' && hit) { st.drag = hit; cv.setPointerCapture(e.pointerId); }
            else if (t !== 'move') { st.Q.push({ x, y, q: t === 'pos' ? 1 : -1 }); st.trail = []; }
            else if (!hit) { st.probe = { x, y, vx: 0, vy: 0 }; st.trail = []; }
        });
        cv.addEventListener('pointermove', e => { if (!st.drag) return; const [x, y] = pos(e); st.drag.x = clamp(x, 0.02, 0.98); st.drag.y = clamp(y, 0.02, 0.98); st.trail = []; });
        cv.addEventListener('pointerup', () => { st.drag = null; });
        cv.addEventListener('dblclick', e => { if (P().mode !== 'campo') return; const [x, y, W, H] = pos(e); st.Q = st.Q.filter(q => Math.hypot((q.x - x) * W, (q.y - y) * H) > 16); });
        S('test').addEventListener('click', () => { const q = st.Q.find(c => c.q > 0); st.probe = q ? { x: q.x + 0.02, y: q.y - 0.03, vx: 0, vy: 0 } : { x: 0.1, y: 0.5, vx: 0, vy: 0 }; st.trail = []; });
        S('pre').addEventListener('click', () => { st.cleared = false; loadPreset(st.preset + 1); });
        S('clr').addEventListener('click', () => { st.Q = []; st.probe = null; st.trail = []; st.cleared = true; });
        ['q1', 'q2', 'd'].forEach(k => S(k).addEventListener('input', draw)); ['num', 'arr', 'lines', 'pot'].forEach(k => S(k).addEventListener('change', draw));
        root.querySelectorAll('input[name="ca-mode"],input[name="ca-tool"]').forEach(r => r.addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        loadPreset(0); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       2. CIRCUITOS: SÉRIE, PARALELO E A CASA
       ===================================================================== */
    const APPL = [
        { id: 'chuveiro', n: 'chuveiro', P: 5500, h: 0.5 }, { id: 'ar', n: 'ar-condicionado', P: 1000, h: 6 }, { id: 'micro', n: 'micro-ondas', P: 1300, h: 0.2 },
        { id: 'ferro', n: 'ferro de passar', P: 1000, h: 0.3 }, { id: 'geladeira', n: 'geladeira (média)', P: 150, h: 24 * 0.4 }, { id: 'tv', n: 'televisão', P: 100, h: 5 },
        { id: 'pc', n: 'computador', P: 200, h: 4 }, { id: 'luz', n: '8 lâmpadas LED', P: 80, h: 5 }, { id: 'carreg', n: 'carregador de celular', P: 10, h: 3 }
    ];
    function initCircuito(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="ci-cv" aria-label="Circuito com pilha e lâmpadas"></canvas></div>' +
              '<div class="lab-side">' +
                seg('ci-mode', [['serie', 'lâmpadas em série'], ['paralelo', 'lâmpadas em paralelo'], ['casa', 'a casa e o disjuntor']], 'serie') +
                '<div id="ci-sbox">' +
                  '<div class="ctl"><label>Tensão da bateria <output id="ci-vv"></output></label><input type="range" id="ci-v" min="1.5" max="12" step="0.5" value="6"></div>' +
                  '<div class="ctl"><label>Resistência da lâmpada do meio <output id="ci-rv"></output></label><input type="range" id="ci-r" min="5" max="40" step="1" value="10"></div>' +
                  '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><span>Chaves:</span><label><input type="checkbox" id="ci-s1" checked> 1</label><label><input type="checkbox" id="ci-s2" checked> 2</label><label><input type="checkbox" id="ci-s3" checked> 3</label></div>' +
                '</div>' +
                '<div id="ci-hbox" hidden>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Tensão da casa</span>' + seg('ci-net', [['127', '127 V'], ['220', '220 V']], '127') + '</div>' +
                  '<div class="ctl seg" style="flex-direction:column;align-items:flex-start;gap:4px;font-size:.84rem">' + APPL.map(a => '<label><input type="checkbox" data-ap="' + a.id + '"' + (['geladeira', 'tv', 'luz'].includes(a.id) ? ' checked' : '') + '> ' + a.n + '</label>').join('') + '</div>' +
                  '<button class="btn small" id="ci-reset" type="button"><i class="fa-solid fa-toggle-on"></i> Religar o disjuntor</button>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="ci-num"> mostrar números</label></div>' +
                '<div class="readout" id="ci-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Os pontinhos são elétrons andando pelo fio; quanto mais rápido, maior a corrente. O brilho de cada lâmpada mostra a potência dela. A pilha não "fabrica" elétrons: ela empurra os que já estão no fio, e a corrente só existe com o caminho fechado.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Em série, abra uma chave: tudo apaga. Em paralelo, só aquela apaga. Compare o brilho de três lâmpadas iguais em série e em paralelo. Na casa, ligue o chuveiro junto com o ar-condicionado e o micro-ondas e veja o disjuntor desarmar.</div>' +
            '</div>';
        const S = k => $('#ci-' + k, root), cv = S('cv');
        const st = { ph: [0, 0, 0, 0], trip: false, t: 0 };
        const R0 = 10, BREAKER = 40;
        const P = () => ({ mode: radio(root, 'ci-mode'), V: +S('v').value, R2: +S('r').value, sw: [S('s1').checked, S('s2').checked, S('s3').checked], net: +radio(root, 'ci-net'), on: APPL.filter(a => root.querySelector('[data-ap="' + a.id + '"]').checked) });
        function solve(p) {
            const R = [R0, p.R2, R0];
            if (p.mode === 'serie') { const closed = p.sw.every(Boolean), Rt = R[0] + R[1] + R[2], I = closed ? p.V / Rt : 0; return { I, b: R.map(r => ({ I, U: I * r, P: I * I * r })), Rt }; }
            const b = R.map((r, i) => { const I = p.sw[i] ? p.V / r : 0; return { I, U: p.sw[i] ? p.V : 0, P: I * I * r }; });
            const I = b.reduce((s, x) => s + x.I, 0); return { I, b, Rt: I ? p.V / I : Infinity };
        }
        function step(dt) {
            const p = P(); dt = Math.min(dt, 0.05); st.t += dt; if (p.mode === 'casa') return;
            const s = solve(p); st.ph[0] += s.I * dt * 60; s.b.forEach((x, i) => { st.ph[i + 1] += x.I * dt * 60; });
        }
        function bulb(c, x, y, Pw, Pmax, on) {
            const g = on ? Math.sqrt(clamp(Pw / Pmax, 0, 1)) : 0;
            if (g > 0.01) { const gr = c.createRadialGradient(x, y, 2, x, y, 40 + 30 * g); gr.addColorStop(0, 'rgba(253,224,71,' + (0.75 * g) + ')'); gr.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, 40 + 30 * g, 0, TAU); c.fill(); }
            c.fillStyle = g > 0.01 ? 'rgb(' + Math.round(120 + 135 * g) + ',' + Math.round(110 + 120 * g) + ',' + Math.round(60 + 40 * g) + ')' : '#334155'; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill();
            c.strokeStyle = '#94a3b8'; c.lineWidth = 1.5; c.stroke();
        }
        /* pontos ao longo de uma polilinha, deslocados pela fase */
        function dots(c, pts, phase, I) {
            if (!I) return; let L = 0; const segs = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); L += l; }
            const gap = 18; c.fillStyle = '#7dd3fc';
            for (let s = ((phase % gap) + gap) % gap; s < L; s += gap) { let r = s, i = 0; while (i < segs.length && r > segs[i]) { r -= segs[i]; i++; } if (i >= segs.length) break; const u = r / segs[i], x = lerp(pts[i][0], pts[i + 1][0], u), y = lerp(pts[i][1], pts[i + 1][1], u); c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); }
        }
        function sw(c, x, y, on, vertical) {
            c.strokeStyle = on ? '#34d399' : '#f87171'; c.lineWidth = 3; c.beginPath();
            if (vertical) { c.moveTo(x, y - 10); c.lineTo(on ? x : x + 12, y + 10); } else { c.moveTo(x - 10, y); c.lineTo(x + 10, on ? y : y - 12); } c.stroke();
            c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(vertical ? x : x - 10, vertical ? y - 10 : y, 3, 0, TAU); c.fill();
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'casa') { drawCasa(c, W, H, p, num); readout(p); return; }
            const s = solve(p), x0 = 60, x1 = W - 40, y0 = 60, y1 = H * 0.78, Pmax = (12 * 12) / R0;
            c.strokeStyle = '#64748b'; c.lineWidth = 3;
            /* bateria à esquerda */
            const by = (y0 + y1) / 2;
            c.fillStyle = '#0f172a'; c.fillRect(x0 - 16, by - 34, 32, 68); c.strokeStyle = '#fbbf24'; c.lineWidth = 2; c.strokeRect(x0 - 16, by - 34, 32, 68);
            label(c, '+', x0, by - 22, '#f87171', F(800, 14), 'center'); label(c, '−', x0, by + 22, '#60a5fa', F(800, 14), 'center'); label(c, nf(p.V, 1) + ' V', x0 - 22, by, '#fde68a', F(700, 11), 'right');
            c.strokeStyle = '#64748b'; c.lineWidth = 3;
            if (p.mode === 'serie') {
                c.beginPath(); c.moveTo(x0, by - 34); c.lineTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1, y1); c.lineTo(x0, y1); c.lineTo(x0, by + 34); c.stroke();
                /* elétrons saem do − e andam no sentido contrário ao da corrente convencional */
                dots(c, [[x0, by + 34], [x0, y1], [x1, y1], [x1, y0], [x0, y0], [x0, by - 34]], st.ph[0] * 6, s.I);
                [0, 1, 2].forEach(i => { const bx = x0 + (x1 - x0) * (i + 1) / 4; bulb(c, bx, y0, s.b[i].P, Pmax, s.I > 0); label(c, 'L' + (i + 1), bx, y0 - 26, '#cbd5e1', F(700, 11), 'center'); if (num) label(c, nf(s.b[i].U, 2) + ' V · ' + nf(s.b[i].P, 2) + ' W', bx, y0 + 30, '#fde68a', F(600, 10), 'center'); sw(c, bx, y1, p.sw[i], false); label(c, 'chave ' + (i + 1), bx, y1 + 18, '#94a3b8', F(600, 9), 'center'); });
            } else {
                c.beginPath(); c.moveTo(x0, by - 34); c.lineTo(x0, y0); c.lineTo(x1, y0); c.moveTo(x0, by + 34); c.lineTo(x0, y1); c.lineTo(x1, y1); c.stroke();
                [0, 1, 2].forEach(i => {
                    const bx = x0 + (x1 - x0) * (i + 1) / 3.4; c.strokeStyle = '#64748b'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, y0); c.lineTo(bx, y1); c.stroke();
                    dots(c, [[x0, y1], [bx, y1], [bx, y0], [x0, y0]], st.ph[i + 1] * 6, s.b[i].I);
                    bulb(c, bx, (y0 + y1) / 2 - 20, s.b[i].P, Pmax, s.b[i].I > 0); label(c, 'L' + (i + 1), bx + 22, (y0 + y1) / 2 - 20, '#cbd5e1', F(700, 11));
                    if (num) label(c, nf(s.b[i].I, 2) + ' A · ' + nf(s.b[i].P, 1) + ' W', bx, (y0 + y1) / 2 + 6, '#fde68a', F(600, 10), 'center');
                    sw(c, bx, y1 - 36, p.sw[i], true);
                });
            }
            label(c, s.I ? 'corrente total ' + (num ? nf(s.I, 2) + ' A' : '') : 'circuito aberto: sem corrente', W / 2, 22, s.I ? '#7dd3fc' : '#f87171', F(700, 13), 'center');
            readout(p, s);
        }
        function drawCasa(c, W, H, p, num) {
            const Ptot = p.on.reduce((s, a) => s + a.P, 0), I = Ptot / p.net;
            if (I > BREAKER && !st.trip) st.trip = true;
            const live = !st.trip, cols = 3, cw = (W - 40) / cols, ch = 64;
            APPL.forEach((a, i) => {
                const x = 20 + (i % cols) * cw, y = 70 + Math.floor(i / cols) * (ch + 12), on = live && p.on.includes(a);
                c.fillStyle = on ? 'rgba(52,211,153,.15)' : '#0f172a'; c.fillRect(x + 4, y, cw - 8, ch); c.strokeStyle = on ? '#34d399' : '#334155'; c.strokeRect(x + 4, y, cw - 8, ch);
                label(c, a.n, x + 12, y + 18, on ? '#e2e8f0' : '#64748b', F(700, 11)); label(c, nf(a.P, 0) + ' W', x + 12, y + 40, on ? '#fde68a' : '#475569', F(600, 11));
                if (num && on) label(c, nf(a.P / p.net, 1) + ' A', x + cw - 14, y + 40, '#7dd3fc', F(600, 10), 'right');
            });
            /* medidor de corrente e disjuntor */
            const my = H - 90, mw = W - 80, u = clamp(I / (BREAKER * 1.5), 0, 1);
            c.fillStyle = '#1f2937'; c.fillRect(40, my, mw, 22); c.fillStyle = I > BREAKER ? '#ef4444' : I > BREAKER * 0.8 ? '#f59e0b' : '#34d399'; c.fillRect(40, my, mw * (live ? u : 0), 22);
            const bx = 40 + mw * BREAKER / (BREAKER * 1.5); c.fillStyle = '#e2e8f0'; c.fillRect(bx - 1, my - 6, 2, 34); label(c, 'disjuntor ' + BREAKER + ' A', bx, my - 14, '#e2e8f0', F(700, 10), 'center');
            label(c, live ? 'corrente: ' + (num ? nf(I, 1) + ' A' : (I > BREAKER * 0.8 ? 'perto do limite' : 'tranquila')) : 'DISJUNTOR DESARMOU: corrente acima de ' + BREAKER + ' A', W / 2, my + 44, live ? '#cbd5e1' : '#f87171', F(800, 13), 'center');
        }
        function readout(p, s) {
            const num = S('num').checked;
            S('vv').textContent = nf(p.V, 1) + ' V'; S('rv').textContent = p.R2 + ' Ω'; S('sbox').hidden = p.mode === 'casa'; S('hbox').hidden = p.mode !== 'casa';
            if (p.mode === 'casa') {
                const Ptot = p.on.reduce((x, a) => x + a.P, 0), kwh = p.on.reduce((x, a) => x + a.P * a.h * 30 / 1000, 0);
                S('out').innerHTML = cell('Potência ligada agora', num ? nf(Ptot, 0) + ' W' : (Ptot > 4000 ? 'muito alta' : Ptot > 1500 ? 'alta' : 'baixa'), true) +
                    cell('Consumo no mês (uso típico)', num ? nf(kwh, 0) + ' kWh, uns R$ ' + nf(kwh * 0.9, 0) + ' a R$ 0,90/kWh (valor de exemplo)' : 'ligue "mostrar números"', true) +
                    cell('Corrente', num ? 'I = P ÷ U = ' + nf(Ptot, 0) + ' ÷ ' + p.net + ' = ' + nf(Ptot / p.net, 1) + ' A' : 'em 220 V, a mesma potência pede metade da corrente', true);
                return;
            }
            S('out').innerHTML = cell('Corrente na bateria', num ? nf(s.I, 3) + ' A' : (s.I ? 'passa' : 'zero: caminho aberto'), true) +
                cell('Resistência equivalente', num ? (isFinite(s.Rt) ? nf(s.Rt, 2) + ' Ω' : 'infinita (aberto)') : (p.mode === 'serie' ? 'em série, as resistências somam' : 'em paralelo, fica menor que a menor delas'), true) +
                cell('Potência total', num ? nf(s.b.reduce((x, b) => x + b.P, 0), 2) + ' W' : 'veja o brilho', true);
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        S('reset').addEventListener('click', () => { st.trip = false; });
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       3. CAPACITOR CARREGANDO E DESCARREGANDO (circuito RC)
       ===================================================================== */
    function initCapacitor(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="cp-cv" aria-label="Capacitor carregando e descarregando"></canvas></div>' +
              '<div class="lab-side">' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small primary" id="cp-ch" type="button"><i class="fa-solid fa-battery-full"></i> Ligar na bateria</button><button class="btn small" id="cp-dis" type="button"><i class="fa-solid fa-lightbulb"></i> Descarregar na lâmpada</button></div>' +
                '<div class="ctl"><label>Tensão da bateria <output id="cp-vv"></output></label><input type="range" id="cp-v" min="1" max="12" step="0.5" value="9"></div>' +
                '<div class="ctl"><label>Resistência <output id="cp-rv"></output></label><input type="range" id="cp-r" min="1" max="50" step="1" value="10"></div>' +
                '<div class="ctl"><label>Capacitância <output id="cp-cv2"></output></label><input type="range" id="cp-c" min="100" max="2000" step="50" value="500"></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="cp-num"> mostrar números</label></div>' +
                '<div class="readout" id="cp-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> O capacitor são duas placas separadas por um isolante. Ligado à bateria, elétrons saem de uma placa e se acumulam na outra: uma fica positiva, a outra negativa, e a tensão entre elas sobe. A corrente começa forte e vai diminuindo, porque a placa carregada empurra de volta.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Carregue e descarregue observando os gráficos. Dobre a resistência ou a capacitância e veja tudo ficar duas vezes mais lento: o tempo característico é R × C. Depois de um tempo igual a R × C, a carga chega a 63% do total.</div>' +
            '</div>';
        const S = k => $('#cp-' + k, root), cv = S('cv');
        const st = { q: 0, mode: 'idle', t: 0, hist: [], t0: 0, dots: 0 };
        const P = () => ({ V: +S('v').value, R: +S('r').value * 1000, C: +S('c').value * 1e-6 });
        const Vc = p => st.q / p.C;
        function current(p) { if (st.mode === 'charge') return (p.V - Vc(p)) / p.R; if (st.mode === 'dis') return -Vc(p) / p.R; return 0; }
        function step(dt) {
            const p = P(); dt = Math.min(dt, 0.05); const tau = p.R * p.C, n = Math.max(1, Math.ceil(dt / (tau / 50)));
            for (let k = 0; k < n; k++) st.q += current(p) * dt / n;
            st.t += dt; st.dots += current(p) * dt * 4000;
            if (st.mode !== 'idle') { st.hist.push([st.t - st.t0, Vc(p), current(p)]); if (st.hist.length > 3000) st.hist.shift(); }
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked, tau = p.R * p.C, I = current(p), frac = Vc(p) / 12;
            const sceneH = H * 0.42, cx = W * 0.58, cy = sceneH / 2 + 6;
            /* placas do capacitor */
            const ph = Math.min(110, sceneH * 0.7), gap = 26;
            c.fillStyle = '#94a3b8'; c.fillRect(cx - gap / 2 - 8, cy - ph / 2, 8, ph); c.fillRect(cx + gap / 2, cy - ph / 2, 8, ph);
            const nq = Math.round(Math.abs(st.q) / (12 * 2000e-6) * 40);
            for (let i = 0; i < nq; i++) { const y = cy - ph / 2 + 6 + (i * 37 % (ph - 12)); label(c, '+', cx - gap / 2 - 16, y, '#f87171', F(800, 10), 'center'); label(c, '−', cx + gap / 2 + 16, y, '#60a5fa', F(800, 10), 'center'); }
            /* campo entre as placas */
            if (frac > 0.02) for (let i = 0; i < 5; i++) { const y = cy - ph / 2 + (i + 0.5) * ph / 5; arrowPx(c, cx - gap / 2 + 2, y, cx + gap / 2 - 2, y, 'rgba(253,224,71,' + clamp(frac, 0.2, 1) + ')', 1.2); }
            label(c, 'capacitor', cx, cy + ph / 2 + 14, '#94a3b8', F(600, 10), 'center');
            /* fios, bateria e lâmpada */
            const bx = W * 0.16, lx = W * 0.86, top = cy - ph / 2 - 26, bot = cy + ph / 2 + 30;
            c.strokeStyle = '#64748b'; c.lineWidth = 3; c.beginPath();
            if (st.mode === 'charge' || st.mode === 'idle') { c.moveTo(cx - gap / 2 - 8, cy); c.lineTo(bx, cy); }
            if (st.mode === 'dis') { c.moveTo(cx - gap / 2 - 8, cy); c.lineTo(cx - gap / 2 - 30, cy); c.lineTo(cx - gap / 2 - 30, top); c.lineTo(lx, top); c.lineTo(lx, cy); }
            c.moveTo(cx + gap / 2 + 8, cy); c.lineTo(lx, cy); c.stroke();
            c.strokeStyle = st.mode === 'charge' ? '#fbbf24' : '#475569'; c.lineWidth = 2; c.strokeRect(bx - 16, cy - 30, 32, 60); label(c, nf(p.V, 1) + ' V', bx, cy + 44, '#fde68a', F(700, 11), 'center');
            const glow = st.mode === 'dis' ? clamp(Math.sqrt(I * I * p.R / (144 / 1000)), 0, 1) : 0;
            if (glow > 0.02) { const gr = c.createRadialGradient(lx, cy, 2, lx, cy, 50); gr.addColorStop(0, 'rgba(253,224,71,' + glow + ')'); gr.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gr; c.beginPath(); c.arc(lx, cy, 50, 0, TAU); c.fill(); }
            c.fillStyle = glow > 0.02 ? '#fde047' : '#334155'; c.beginPath(); c.arc(lx, cy, 12, 0, TAU); c.fill(); label(c, 'resistor e lâmpada', lx, cy + 24, '#94a3b8', F(600, 9), 'center');
            label(c, st.mode === 'charge' ? 'carregando' : st.mode === 'dis' ? 'descarregando' : 'desligado', 12, 16, '#fde68a', F(700, 12));
            /* gráficos */
            const R1 = { x: 0, y: sceneH + 8, w: W, h: (H - sceneH - 12) / 2 }, R2 = { x: 0, y: R1.y + R1.h + 4, w: W, h: R1.h };
            const tmax = Math.max(5 * tau, 1), g1 = graphFrame(c, R1, 'tempo (s)', 'tensão no capacitor (V)', tmax, 0, 12, { xstep: tmax / 10, xevery: 2, ystep: 3 });
            plotLine(c, g1, st.hist.filter(h => h[0] <= tmax).map(h => [h[0], h[1]]), '#fbbf24', 2);
            if (num) { [1, 2, 3].forEach(k => { const x = g1.X(k * tau); c.strokeStyle = 'rgba(167,139,250,.35)'; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x, g1.y0); c.lineTo(x, g1.y1); c.stroke(); c.setLineDash([]); label(c, k + 'RC', x + 2, g1.y1 + 6, '#a78bfa', F(600, 9)); }); }
            const im = Math.max(0.1, p.V / p.R * 1000 * 1.1), g2 = graphFrame(c, R2, 'tempo (s)', 'corrente (mA)', tmax, -im, im, { xstep: tmax / 10, xevery: 2, ystep: im / 2 });
            plotLine(c, g2, st.hist.filter(h => h[0] <= tmax).map(h => [h[0], h[2] * 1000]), '#7dd3fc', 2);
        }
        function readout() {
            const p = P(), num = S('num').checked, tau = p.R * p.C, E = p.C * Vc(p) ** 2 / 2;
            S('vv').textContent = nf(p.V, 1) + ' V'; S('rv').textContent = nf(p.R / 1000, 0) + ' kΩ'; S('cv2').textContent = nf(p.C * 1e6, 0) + ' µF';
            S('out').innerHTML = cell('Tempo característico R × C', num ? nf(tau, 2) + ' s' : 'mexa em R ou C e compare', true) +
                cell('Tensão no capacitor', num ? nf(Vc(p), 2) + ' V' : (Vc(p) > p.V * 0.95 ? 'quase cheio' : Vc(p) < 0.05 ? 'vazio' : 'no meio do caminho'), true) +
                cell('Energia guardada', num ? nf(E * 1000, 1) + ' mJ (C·U²/2)' : 'cresce com o quadrado da tensão', true);
        }
        const anim = animator(cv, dt => { step(dt); draw(); readout(); });
        S('ch').addEventListener('click', () => { st.mode = 'charge'; st.t0 = st.t; st.hist = []; });
        S('dis').addEventListener('click', () => { st.mode = 'dis'; st.t0 = st.t; st.hist = []; });
        ['v', 'r', 'c'].forEach(k => S(k).addEventListener('input', () => { draw(); readout(); })); S('num').addEventListener('change', () => { draw(); readout(); });
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       4. ÍMÃS, CORRENTES E O MOTOR ELÉTRICO
       ===================================================================== */
    function initIma(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="im-cv" aria-label="Ímã, bússolas e campo magnético"></canvas></div>' +
              '<div class="lab-side">' +
                seg('im-mode', [['ima', 'ímã e bússolas'], ['fio', 'corrente num fio'], ['bobina', 'eletroímã'], ['motor', 'motor elétrico']], 'ima') +
                '<div id="im-abox"><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small" id="im-rot" type="button"><i class="fa-solid fa-rotate"></i> Girar o ímã</button><button class="btn small" id="im-flip" type="button"><i class="fa-solid fa-right-left"></i> Inverter polos</button></div>' +
                  '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="im-lines"> linhas de campo</label><label><input type="checkbox" id="im-earth"> campo da Terra</label></div></div>' +
                '<div class="ctl" id="im-ibox" hidden><label>Corrente <output id="im-iv"></output></label><input type="range" id="im-i" min="-10" max="10" step="0.5" value="5"></div>' +
                '<div class="ctl" id="im-nbox" hidden><label>Voltas na bobina <output id="im-nv"></output></label><input type="range" id="im-n" min="10" max="200" step="10" value="50"></div>' +
                '<div class="ctl seg" id="im-cbox" hidden style="font-size:.84rem"><label><input type="checkbox" id="im-com" checked> comutador (inverte a corrente a cada meia volta)</label></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="im-num"> mostrar números</label></div>' +
                '<div class="readout" id="im-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Cada bússola aponta seu lado vermelho (norte da agulha) na direção do campo magnético naquele ponto. As linhas de campo saem do polo norte do ímã e entram no sul. Uma corrente elétrica também cria campo magnético, em círculos em volta do fio.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Arraste o ímã e veja as bússolas girarem. Ligue o campo da Terra: longe do ímã, todas apontam para o norte. No fio, inverta a corrente. No eletroímã, aumente as voltas e a corrente e conte os clipes. No motor, desligue o comutador e veja por que ele é necessário.</div>' +
            '</div>';
        const S = k => $('#im-' + k, root), cv = S('cv');
        const st = { mag: { x: 0.45, y: 0.5, a: 0, s: 1 }, drag: null, ang: 0.3, om: 0, t: 0 };
        const P = () => ({ mode: radio(root, 'im-mode'), I: +S('i').value, N: +S('n').value, com: S('com').checked, earth: S('earth').checked });
        /* campo de um ímã em barra: dois "polos" opostos; posições em frações da largura */
        function Bfield(x, y, W, H, p) {
            const m = st.mag, L = 0.09, asp = H / W, ca = Math.cos(m.a), sa = Math.sin(m.a);
            const poles = [[m.x + ca * L, m.y + sa * L / asp, m.s], [m.x - ca * L, m.y - sa * L / asp, -m.s]];
            let bx = 0, by = 0;
            poles.forEach(([px, py, q]) => { const dx = x - px, dy = (y - py) * asp, r2 = dx * dx + dy * dy + 4e-4, r = Math.sqrt(r2); bx += q * dx / (r2 * r); by += q * dy / (r2 * r); });
            if (p.earth) { bx += 0; by -= 6; } /* norte geográfico para cima do quadro */
            return [bx, by];
        }
        function needle(c, x, y, ang, len, alpha) {
            c.save(); c.translate(x, y); c.rotate(ang); c.globalAlpha = alpha === undefined ? 1 : alpha;
            c.fillStyle = '#ef4444'; c.beginPath(); c.moveTo(len, 0); c.lineTo(0, -3); c.lineTo(0, 3); c.fill();
            c.fillStyle = '#e2e8f0'; c.beginPath(); c.moveTo(-len, 0); c.lineTo(0, -3); c.lineTo(0, 3); c.fill(); c.restore();
        }
        function drawMagnet(c, W, H) {
            const m = st.mag, Lp = 0.13 * W, hw = 16;
            c.save(); c.translate(m.x * W, m.y * H); c.rotate(m.a);
            c.fillStyle = m.s > 0 ? '#ef4444' : '#3b82f6'; c.fillRect(0, -hw, Lp, 2 * hw); c.fillStyle = m.s > 0 ? '#3b82f6' : '#ef4444'; c.fillRect(-Lp, -hw, Lp, 2 * hw);
            c.restore();
            const ca = Math.cos(m.a), sa = Math.sin(m.a);
            ink(c, m.s > 0 ? 'N' : 'S', m.x * W + ca * Lp * 0.6, m.y * H + sa * Lp * 0.6, '#fff', F(800, 14)); ink(c, m.s > 0 ? 'S' : 'N', m.x * W - ca * Lp * 0.6, m.y * H - sa * Lp * 0.6, '#fff', F(800, 14));
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'ima') {
                if (S('lines').checked) {
                    c.strokeStyle = 'rgba(148,163,184,.45)'; c.lineWidth = 1.1; const m = st.mag, ca = Math.cos(m.a), sa = Math.sin(m.a), Lp = 0.09 * W;
                    for (let k = 0; k < 22; k++) {
                        let x = m.x * W + ca * Lp * m.s + 14 * Math.cos(k / 22 * TAU), y = m.y * H + sa * Lp * m.s + 14 * Math.sin(k / 22 * TAU); c.beginPath(); c.moveTo(x, y);
                        for (let s = 0; s < 600; s++) { const [bx, by] = Bfield(x / W, y / H, W, H, p), b = Math.hypot(bx, by); if (!b) break; x += 4 * bx / b; y += 4 * by / b; c.lineTo(x, y); if (x < 0 || y < 0 || x > W || y > H) break; if (Math.hypot(x - (m.x * W - ca * Lp * m.s), y - (m.y * H - sa * Lp * m.s)) < 12) break; }
                        c.stroke();
                    }
                }
                const step = 40;
                for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) { const [bx, by] = Bfield(x / W, y / H, W, H, p), b = Math.hypot(bx, by); needle(c, x, y, Math.atan2(by, bx), 12, clamp(0.35 + Math.log10(1 + b) / 3, 0.35, 1)); }
                drawMagnet(c, W, H);
                if (p.earth) label(c, '↑ norte geográfico', W - 10, 14, '#94a3b8', F(600, 10), 'right');
            } else if (p.mode === 'fio') {
                const cx = W / 2, cy = H / 2;
                for (let r = 50; r < Math.min(W, H) * 0.48; r += 44) { const n = Math.round(r / 10); for (let k = 0; k < n; k++) { const a = k / n * TAU, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); const dir = p.I >= 0 ? a + Math.PI / 2 : a - Math.PI / 2; needle(c, x, y, p.I === 0 ? -Math.PI / 2 : dir, 10, p.I === 0 ? 0.5 : clamp(Math.abs(p.I) / 10 * 60 / r * 2, 0.3, 1)); } }
                c.fillStyle = '#b45309'; c.beginPath(); c.arc(cx, cy, 16, 0, TAU); c.fill(); c.strokeStyle = '#fbbf24'; c.lineWidth = 2; c.stroke();
                if (p.I > 0) { c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, 4, 0, TAU); c.fill(); } else if (p.I < 0) { c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(cx - 7, cy - 7); c.lineTo(cx + 7, cy + 7); c.moveTo(cx + 7, cy - 7); c.lineTo(cx - 7, cy + 7); c.stroke(); }
                label(c, p.I > 0 ? 'corrente saindo da tela (•)' : p.I < 0 ? 'corrente entrando na tela (×)' : 'sem corrente: bússolas apontam para o norte', W / 2, 20, '#fde68a', F(700, 12), 'center');
            } else if (p.mode === 'bobina') {
                const cx = W * 0.4, cy = H * 0.45, Bs = Math.abs(p.I) * p.N / 500; /* intensidade relativa */
                c.fillStyle = '#64748b'; c.fillRect(cx - 90, cy - 18, 180, 36); /* núcleo de ferro */
                const turns = Math.min(30, Math.round(p.N / 6)); c.strokeStyle = '#d97706'; c.lineWidth = 3;
                for (let k = 0; k < turns; k++) { const x = cx - 84 + k * 168 / Math.max(1, turns - 1); c.beginPath(); c.ellipse(x, cy, 4, 26, 0, 0, TAU); c.stroke(); }
                if (p.I !== 0) { ink(c, p.I > 0 ? 'N' : 'S', cx + 104, cy, p.I > 0 ? '#ef4444' : '#3b82f6', F(800, 16)); ink(c, p.I > 0 ? 'S' : 'N', cx - 104, cy, p.I > 0 ? '#3b82f6' : '#ef4444', F(800, 16)); }
                const clips = Math.floor(Bs * 12), tx = cx + 140;
                for (let k = 0; k < Math.min(clips, 12); k++) { c.strokeStyle = '#cbd5e1'; c.lineWidth = 2; c.strokeRect(tx + (k % 4) * 22, cy - 30 + Math.floor(k / 4) * 22, 14, 8); }
                for (let k = clips; k < 12; k++) { c.strokeStyle = '#475569'; c.lineWidth = 2; c.strokeRect(tx + (k % 6) * 20, H * 0.82, 14, 8); }
                label(c, clips >= 12 ? 'segura todos os clipes!' : clips + ' clipes presos', tx, cy - 48, '#fde68a', F(700, 12));
                label(c, 'núcleo de ferro', cx, cy + 46, '#94a3b8', F(600, 10), 'center');
            } else drawMotor(c, W, H, p, num);
            readout(p);
        }
        function drawMotor(c, W, H, p, num) {
            const cx = W / 2, cy = H * 0.45, R = Math.min(W, H) * 0.22;
            c.fillStyle = '#ef4444'; c.fillRect(cx - R - 90, cy - 70, 60, 140); ink(c, 'N', cx - R - 60, cy, '#fff', F(800, 18));
            c.fillStyle = '#3b82f6'; c.fillRect(cx + R + 30, cy - 70, 60, 140); ink(c, 'S', cx + R + 60, cy, '#fff', F(800, 18));
            for (let y = cy - 50; y <= cy + 50; y += 25) arrowPx(c, cx - R - 26, y, cx + R + 26, y, 'rgba(148,163,184,.25)', 1);
            /* espira vista de lado: um retângulo que gira em torno do eixo vertical (projeção) */
            const a = st.ang, w = R * Math.cos(a), dir = Math.sign(Math.cos(a)) || 1;
            c.strokeStyle = '#f59e0b'; c.lineWidth = 5; c.beginPath(); c.moveTo(cx - w, cy - R * 0.9); c.lineTo(cx + w, cy - R * 0.9); c.lineTo(cx + w, cy + R * 0.9); c.lineTo(cx - w, cy + R * 0.9); c.closePath(); c.stroke();
            const curSign = p.com ? 1 : dir; /* com comutador, o sentido nos lados se mantém em relação ao campo */
            if (p.I) { const F0 = clamp(Math.abs(p.I) / 10, 0.2, 1) * 50, s = Math.sign(p.I) * curSign; arrowPx(c, cx + w, cy, cx + w, cy - s * F0 * Math.sign(Math.cos(a) || 1), '#34d399', 3); arrowPx(c, cx - w, cy, cx - w, cy + s * F0 * Math.sign(Math.cos(a) || 1), '#34d399', 3); }
            c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy - R - 20); c.lineTo(cx, cy + R + 30); c.stroke();
            label(c, 'eixo', cx + 6, cy + R + 26, '#94a3b8', F(600, 9));
            label(c, 'setas verdes: força magnética nos lados da espira', W / 2, H - 20, '#86efac', F(600, 10), 'center');
            label(c, nf(Math.abs(st.om) / TAU * 60, 0) + ' rpm', 12, 16, '#fde68a', F(700, 12));
        }
        function step(dt) {
            const p = P(); dt = Math.min(dt, 0.05); st.t += dt; if (p.mode !== 'motor') return;
            /* torque ∝ I·sen(ângulo); sem comutador, o sinal se inverte a cada meia volta e o motor só balança */
            const n = 8, h = dt / n;
            for (let k = 0; k < n; k++) { const sn = Math.sin(st.ang), tq = p.I * 2.0 * (p.com ? Math.abs(sn) : sn); st.om += (tq - 0.8 * st.om) * h; st.ang += st.om * h; }
        }
        function readout(p) {
            const num = S('num').checked;
            S('iv').textContent = nf(p.I, 1) + ' A'; S('nv').textContent = p.N;
            S('abox').hidden = p.mode !== 'ima'; S('ibox').hidden = p.mode === 'ima'; S('nbox').hidden = p.mode !== 'bobina'; S('cbox').hidden = p.mode !== 'motor';
            const T = {
                ima: [cell('Polos', 'opostos se atraem, iguais se repelem; a bússola é um pequeno ímã', true), cell('Um ímã partido', 'cada pedaço vira um ímã completo, com norte e sul', true)],
                fio: [cell('Campo em volta do fio', 'em círculos; inverte quando a corrente inverte', true), cell('Intensidade', num ? 'B = μ₀·I/(2π·r): a 1 cm de um fio com ' + nf(Math.abs(p.I), 1) + ' A, ' + nf(2e-7 * Math.abs(p.I) / 0.01 * 1e6, 0) + ' µT (a Terra tem uns 50 µT)' : 'cai com a distância', true)],
                bobina: [cell('Força do eletroímã', 'cresce com o número de voltas e com a corrente; o núcleo de ferro multiplica o efeito', true), cell('Desligar', 'corrente zero: o ímã some e os clipes caem', true)],
                motor: [cell('Como gira', 'o campo dos ímãs empurra os lados da espira em sentidos opostos', true), cell('Comutador', p.com ? 'inverte a corrente a cada meia volta e mantém o giro' : 'sem ele, a espira só balança e para na vertical', true)]
            }[p.mode];
            S('out').innerHTML = T.join('');
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
        cv.addEventListener('pointerdown', e => { if (P().mode !== 'ima') return; const [x, y] = pos(e); if (Math.abs(x - st.mag.x) < 0.16 && Math.abs(y - st.mag.y) < 0.1) { st.drag = [x - st.mag.x, y - st.mag.y]; cv.setPointerCapture(e.pointerId); cv.style.touchAction = 'none'; } });
        cv.addEventListener('pointermove', e => { if (!st.drag) return; const [x, y] = pos(e); st.mag.x = clamp(x - st.drag[0], 0.1, 0.9); st.mag.y = clamp(y - st.drag[1], 0.1, 0.9); });
        cv.addEventListener('pointerup', () => { st.drag = null; cv.style.touchAction = 'auto'; });
        S('rot').addEventListener('click', () => { st.mag.a += Math.PI / 4; }); S('flip').addEventListener('click', () => { st.mag.s *= -1; });
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       5. INDUÇÃO: ÍMÃ NA BOBINA, GERADOR E TRANSFORMADOR
       ===================================================================== */
    function initInducao(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="in-cv" aria-label="Indução eletromagnética"></canvas></div>' +
              '<div class="lab-side">' +
                seg('in-mode', [['ima', 'ímã na bobina'], ['gerador', 'gerador'], ['trafo', 'transformador']], 'ima') +
                '<div id="in-mbox"><p class="muted-p" style="font-size:.82rem;margin:0">Arraste o ímã para dentro e para fora da bobina, ou use o vaivém automático.</p>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn small" id="in-auto" type="button"><i class="fa-solid fa-arrows-left-right"></i> Vaivém automático</button></div>' +
                  '<div class="ctl"><label>Voltas da bobina <output id="in-nv"></output></label><input type="range" id="in-n" min="10" max="200" step="10" value="100"></div></div>' +
                '<div class="ctl" id="in-rbox" hidden><label>Rotação do gerador <output id="in-rv"></output></label><input type="range" id="in-r" min="0" max="3600" step="60" value="600"></div>' +
                '<div id="in-tbox" hidden>' +
                  '<div class="ctl"><label>Voltas no primário <output id="in-n1v"></output></label><input type="range" id="in-n1" min="50" max="1000" step="10" value="500"></div>' +
                  '<div class="ctl"><label>Voltas no secundário <output id="in-n2v"></output></label><input type="range" id="in-n2" min="10" max="2000" step="10" value="50"></div>' +
                  '<div>' + seg('in-src', [['ac', 'tomada (alternada, 127 V)'], ['dc', 'bateria (contínua, 12 V)']], 'ac') + '</div>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="in-num"> mostrar números</label></div>' +
                '<div class="readout" id="in-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Só aparece tensão na bobina quando o campo magnético que a atravessa <em>muda</em>. Ímã parado, ponteiro no zero. Ímã entrando, o ponteiro vai para um lado; saindo, para o outro. Quanto mais rápida a mudança, maior a tensão.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Mova o ímã devagar e depois depressa. No gerador, dobre a rotação: a tensão e a frequência dobram. No transformador, troque a tomada pela bateria e veja o secundário morrer: transformador só funciona com corrente alternada.</div>' +
            '</div>';
        const S = k => $('#in-' + k, root), cv = S('cv');
        const st = { x: 0.15, xPrev: 0.15, auto: false, t: 0, hist: [], drag: false, ang: 0, flux: 0, emf: 0, needle: 0 };
        const P = () => ({ mode: radio(root, 'in-mode'), N: +S('n').value, rpm: +S('r').value, n1: +S('n1').value, n2: +S('n2').value, src: radio(root, 'in-src') });
        const coilX = 0.62;
        /* fluxo pela bobina em função da posição do ímã (curva em sino; máximo com o ímã dentro) */
        const fluxAt = x => Math.exp(-Math.pow((x - coilX) / 0.09, 2));
        function step(dt) {
            const p = P(); dt = Math.min(dt, 0.05); if (!(dt > 1e-4)) return; st.t += dt;
            if (p.mode === 'ima') {
                if (st.auto) st.x = 0.42 + 0.3 * Math.sin(st.t * 2.2);
                const f = fluxAt(st.x), emf = -(f - st.flux) / dt * p.N / 100; /* unidades relativas */
                st.flux = f; st.emf = st.emf * 0.6 + emf * 0.4; st.needle += (clamp(st.emf / 8, -1, 1) - st.needle) * Math.min(1, dt * 12);
                st.hist.push([st.t, f, st.emf]); while (st.hist.length && st.t - st.hist[0][0] > 6) st.hist.shift();
            } else if (p.mode === 'gerador') st.ang += p.rpm / 60 * TAU * dt * 0.05; /* animação em câmera lenta (1/20) */
        }
        function galvanometer(c, x, y, r, u) {
            c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(x, y, r, Math.PI, TAU); c.fill(); c.fillStyle = '#0f172a'; c.fillRect(x - r, y, 2 * r, 6);
            for (let k = -4; k <= 4; k++) { const a = -Math.PI / 2 + k * Math.PI / 10; c.strokeStyle = '#334155'; c.lineWidth = k ? 1 : 2; c.beginPath(); c.moveTo(x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a)); c.lineTo(x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a)); c.stroke(); }
            const a = -Math.PI / 2 + u * Math.PI * 0.4; c.strokeStyle = '#dc2626'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r - 6) * Math.cos(a), y + (r - 6) * Math.sin(a)); c.stroke();
            label(c, 'galvanômetro', x, y + 16, '#94a3b8', F(600, 9), 'center');
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'ima') drawIma(c, W, H, p, num); else if (p.mode === 'gerador') drawGer(c, W, H, p, num); else drawTrafo(c, W, H, p, num);
            readout(p);
        }
        function drawIma(c, W, H, p, num) {
            const sceneH = H * 0.5, cy = sceneH * 0.5, cx = coilX * W;
            /* bobina */
            const turns = Math.min(24, Math.round(p.N / 8)), cw = 120;
            c.strokeStyle = '#d97706'; c.lineWidth = 2.5;
            for (let k = 0; k < turns; k++) { const x = cx - cw / 2 + k * cw / Math.max(1, turns - 1); c.beginPath(); c.ellipse(x, cy, 5, 40, 0, Math.PI / 2, Math.PI * 1.5); c.stroke(); }
            /* ímã */
            const mx = st.x * W, mw = 110;
            c.fillStyle = '#ef4444'; c.fillRect(mx, cy - 14, mw / 2, 28); c.fillStyle = '#3b82f6'; c.fillRect(mx - mw / 2, cy - 14, mw / 2, 28);
            ink(c, 'N', mx + mw / 4, cy, '#fff', F(800, 13)); ink(c, 'S', mx - mw / 4, cy, '#fff', F(800, 13));
            for (let k = 0; k < turns; k++) { const x = cx - cw / 2 + k * cw / Math.max(1, turns - 1); c.strokeStyle = '#d97706'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, cy, 5, 40, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); }
            /* fios até o galvanômetro */
            const gx = cx, gy = sceneH - 26; c.strokeStyle = '#64748b'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - cw / 2, cy + 40); c.lineTo(cx - cw / 2, gy); c.lineTo(gx - 40, gy); c.moveTo(cx + cw / 2, cy + 40); c.lineTo(cx + cw / 2, gy); c.lineTo(gx + 40, gy); c.stroke();
            galvanometer(c, gx, gy, 34, st.needle);
            const R1 = { x: 0, y: sceneH + 6, w: W, h: (H - sceneH - 10) / 2 }, R2 = { x: 0, y: R1.y + R1.h + 4, w: W, h: R1.h }, t0 = st.hist.length ? st.hist[0][0] : 0;
            const g1 = graphFrame(c, R1, 'tempo (s)', 'campo atravessando a bobina (fluxo)', 6, 0, 1.1, { xstep: 1, xevery: 1, ystep: 0.5 });
            plotLine(c, g1, st.hist.map(h => [h[0] - t0, h[1]]), '#a78bfa', 2);
            const em = 10, g2 = graphFrame(c, R2, 'tempo (s)', 'tensão induzida', 6, -em, em, { xstep: 1, xevery: 1, ystep: em / 2 });
            plotLine(c, g2, st.hist.map(h => [h[0] - t0, clamp(h[2], -em, em)]), '#fbbf24', 2);
        }
        function drawGer(c, W, H, p, num) {
            const sceneH = H * 0.5, cx = W / 2, cy = sceneH / 2 + 4, R = Math.min(W * 0.2, sceneH * 0.36);
            c.fillStyle = '#ef4444'; c.fillRect(cx - R - 70, cy - 50, 44, 100); ink(c, 'N', cx - R - 48, cy, '#fff', F(800, 16));
            c.fillStyle = '#3b82f6'; c.fillRect(cx + R + 26, cy - 50, 44, 100); ink(c, 'S', cx + R + 48, cy, '#fff', F(800, 16));
            const w = R * Math.cos(st.ang); c.strokeStyle = '#f59e0b'; c.lineWidth = 5; c.strokeRect(cx - Math.abs(w), cy - R * 0.8, 2 * Math.abs(w), R * 1.6);
            c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy - R - 10); c.lineTo(cx, cy + R + 10); c.stroke();
            const f = p.rpm / 60, Vpk = p.rpm / 3600 * 180, vNow = Vpk * Math.sin(st.ang);
            const glow = clamp(Math.abs(vNow) / 180, 0, 1), lx = W - 50, ly = 30;
            if (glow > 0.02) { const gr = c.createRadialGradient(lx, ly, 2, lx, ly, 40); gr.addColorStop(0, 'rgba(253,224,71,' + glow + ')'); gr.addColorStop(1, 'rgba(253,224,71,0)'); c.fillStyle = gr; c.beginPath(); c.arc(lx, ly, 40, 0, TAU); c.fill(); }
            c.fillStyle = glow > 0.02 ? '#fde047' : '#334155'; c.beginPath(); c.arc(lx, ly, 11, 0, TAU); c.fill();
            label(c, 'animação 20× mais lenta', 10, 14, '#94a3b8', F(600, 10));
            const R2 = { x: 0, y: sceneH + 6, w: W, h: H - sceneH - 10 }, span = 0.1;
            const g = graphFrame(c, R2, 'tempo (ms)', 'tensão gerada (V)', span * 1000, -200, 200, { xstep: 10, xevery: 2, ystep: 100 });
            const pts = []; for (let i = 0; i <= 400; i++) { const t = span * i / 400; pts.push([t * 1000, Vpk * Math.sin(TAU * f * t)]); } plotLine(c, g, pts, '#fbbf24', 2);
        }
        function drawTrafo(c, W, H, p, num) {
            const sceneH = H * 0.5, cy = sceneH / 2 + 4, cx = W / 2, cw = Math.min(W * 0.5, 300), ch = sceneH * 0.6;
            c.strokeStyle = '#64748b'; c.lineWidth = 18; c.strokeRect(cx - cw / 2, cy - ch / 2, cw, ch);
            const t1 = Math.min(20, Math.round(p.n1 / 40)), t2 = Math.min(30, Math.max(2, Math.round(p.n2 / 40)));
            c.lineWidth = 2.5; c.strokeStyle = '#d97706';
            for (let k = 0; k < t1; k++) { const y = cy - ch / 2 + 14 + k * (ch - 28) / Math.max(1, t1 - 1); c.beginPath(); c.ellipse(cx - cw / 2, y, 16, 4, 0, 0, TAU); c.stroke(); }
            c.strokeStyle = '#22d3ee'; for (let k = 0; k < t2; k++) { const y = cy - ch / 2 + 14 + k * (ch - 28) / Math.max(1, t2 - 1); c.beginPath(); c.ellipse(cx + cw / 2, y, 16, 4, 0, 0, TAU); c.stroke(); }
            label(c, 'primário', cx - cw / 2, cy + ch / 2 + 22, '#fbbf24', F(700, 11), 'center'); label(c, 'secundário', cx + cw / 2, cy + ch / 2 + 22, '#22d3ee', F(700, 11), 'center');
            label(c, 'núcleo de ferro', cx, cy, '#94a3b8', F(600, 10), 'center');
            const V1 = p.src === 'ac' ? 127 : 12, V2 = p.src === 'ac' ? V1 * p.n2 / p.n1 : 0;
            const R2 = { x: 0, y: sceneH + 6, w: W, h: H - sceneH - 10 }, ym = Math.max(V1, V2) * 1.5 * 1.1;
            const g = graphFrame(c, R2, 'tempo (ms)', 'tensão (V)', 50, -ym, ym, { xstep: 10, xevery: 1, ystep: ym / 2 });
            const a = [], b = []; for (let i = 0; i <= 300; i++) { const t = 0.05 * i / 300, s = p.src === 'ac' ? Math.sin(TAU * 60 * t) * Math.SQRT2 : 1; a.push([t * 1000, V1 * s]); b.push([t * 1000, V2 * (p.src === 'ac' ? s : 0)]); }
            plotLine(c, g, a, '#fbbf24', 2); plotLine(c, g, b, '#22d3ee', 2);
            if (p.src === 'dc') label(c, 'corrente contínua: o campo no núcleo não muda, e o secundário fica em zero', W / 2, R2.y + 20, '#f87171', F(700, 11), 'center');
        }
        function readout(p) {
            const num = S('num').checked;
            S('nv').textContent = p.N; S('rv').textContent = p.rpm + ' rpm'; S('n1v').textContent = p.n1; S('n2v').textContent = p.n2;
            S('mbox').hidden = p.mode !== 'ima'; S('rbox').hidden = p.mode !== 'gerador'; S('tbox').hidden = p.mode !== 'trafo';
            if (p.mode === 'ima') S('out').innerHTML = cell('Ponteiro', Math.abs(st.needle) < 0.03 ? 'no zero: o campo na bobina não está mudando' : st.needle > 0 ? 'para um lado' : 'para o outro lado', true) + cell('Mais voltas na bobina', 'mais tensão para o mesmo movimento', true);
            else if (p.mode === 'gerador') { const f = p.rpm / 60, Vpk = p.rpm / 3600 * 180; S('out').innerHTML = cell('Frequência da tensão', num ? nf(f, 1) + ' Hz (uma volta = um ciclo)' : 'igual ao número de voltas por segundo', true) + cell('Tensão máxima', num ? nf(Vpk, 0) + ' V' : 'cresce com a rotação', true) + cell('Rede elétrica brasileira', '60 Hz: 3 600 rpm num gerador de dois polos', true); }
            else { const V2 = p.src === 'ac' ? 127 * p.n2 / p.n1 : 0; S('out').innerHTML = cell('Tensão no secundário', num ? nf(V2, 1) + ' V (127 × ' + p.n2 + ' ÷ ' + p.n1 + ')' : (p.src === 'dc' ? 'zero' : V2 < 127 ? 'menor: transformador abaixador' : 'maior: transformador elevador'), true) + cell('Potência', 'num transformador ideal, a que entra é a que sai: se a tensão cai, a corrente sobe na mesma proporção', true); }
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        const pos = e => { const r = cv.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
        cv.addEventListener('pointerdown', e => { if (P().mode !== 'ima') return; if (Math.abs(pos(e) - st.x) < 0.12) { st.drag = true; st.auto = false; cv.setPointerCapture(e.pointerId); cv.style.touchAction = 'none'; } });
        cv.addEventListener('pointermove', e => { if (st.drag) st.x = clamp(pos(e), 0.05, 0.95); });
        cv.addEventListener('pointerup', () => { st.drag = false; cv.style.touchAction = 'auto'; });
        S('auto').addEventListener('click', () => { st.auto = !st.auto; });
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =====================================================================
       6. ONDA ELETROMAGNÉTICA E ESPECTRO
       ===================================================================== */
    const BANDS = [
        { n: 'rádio AM', f0: 3e5, f1: 3e6, col: '#64748b', ex: 'rádio AM' },
        { n: 'rádio FM, TV', f0: 3e7, f1: 3e8, col: '#94a3b8', ex: 'FM, TV aberta' },
        { n: 'micro-ondas', f0: 3e8, f1: 3e11, col: '#a78bfa', ex: 'celular, Wi-Fi, forno, radar' },
        { n: 'infravermelho', f0: 3e11, f1: 4e14, col: '#ef4444', ex: 'calor, controle remoto' },
        { n: 'luz visível', f0: 4e14, f1: 7.5e14, col: 'vis', ex: 'o que os olhos veem' },
        { n: 'ultravioleta', f0: 7.5e14, f1: 3e16, col: '#8b5cf6', ex: 'bronzeado, queimadura solar' },
        { n: 'raios X', f0: 3e16, f1: 3e19, col: '#22d3ee', ex: 'radiografia' },
        { n: 'raios gama', f0: 3e19, f1: 1e22, col: '#34d399', ex: 'núcleos atômicos, radioterapia' }
    ];
    function visColor(f) { const lam = 3e8 / f * 1e9; const h = clamp((700 - lam) / (700 - 400), 0, 1) * 270; return 'hsl(' + h + ',90%,60%)'; }
    function initOndaem(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="oe-cv" aria-label="Onda eletromagnética saindo de uma antena"></canvas></div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Frequência <output id="oe-fv"></output></label><input type="range" id="oe-f" min="5" max="21" step="0.01" value="8"></div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="oe-b" checked> campo magnético</label><label><input type="checkbox" id="oe-rx" checked> antena receptora</label><label><input type="checkbox" id="oe-num"> mostrar números</label></div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap">' + [['8', 'FM'], ['9.39', 'Wi-Fi'], ['14.75', 'luz verde'], ['18', 'raio X']].map(([v, n]) => '<button class="btn small" data-oef="' + v + '" type="button">' + n + '</button>').join('') + '</div>' +
                '<div class="readout" id="oe-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Na antena, elétrons sobem e descem. Isso cria um campo elétrico (amarelo) que varia, e campo elétrico variando cria campo magnético (azul) variando, que cria campo elétrico, e assim por diante: a onda se sustenta sozinha e viaja à velocidade da luz, mesmo no vácuo.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Suba a frequência e veja o comprimento de onda encolher. Rádio, micro-ondas, luz e raios X são a mesma coisa com frequências diferentes. Na antena receptora, os elétrons passam a balançar no mesmo ritmo da transmissora: é assim que o rádio capta a estação.</div>' +
            '</div>';
        const S = k => $('#oe-' + k, root), cv = S('cv');
        const st = { ph: 0 };
        const fOf = () => Math.pow(10, +S('f').value);
        function band(f) { return BANDS.find(b => f >= b.f0 && f < b.f1) || (f < 3e5 ? { n: 'ondas de rádio longas', col: '#475569', ex: 'navegação, submarinos' } : BANDS[BANDS.length - 1]); }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, f = fOf(), num = S('num').checked, b = band(f), col = b.col === 'vis' ? visColor(f) : b.col;
            const cy = H * 0.36, x0 = 60, x1 = W - 70, A = Math.min(70, H * 0.14), nW = 3; /* sempre 3 comprimentos de onda na tela: só a escala muda */
            /* antena transmissora */
            c.strokeStyle = '#cbd5e1'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 - 30, cy - 60); c.lineTo(x0 - 30, cy + 60); c.stroke();
            const ey = Math.sin(st.ph) * 40; c.fillStyle = '#7dd3fc'; for (let k = -1; k <= 1; k++) { c.beginPath(); c.arc(x0 - 30, cy + ey + k * 10, 3, 0, TAU); c.fill(); }
            label(c, 'antena', x0 - 30, cy + 76, '#94a3b8', F(600, 10), 'center');
            /* eixo de propagação */
            c.strokeStyle = 'rgba(148,163,184,.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, cy); c.lineTo(x1, cy); c.stroke(); arrowPx(c, x1 - 20, cy, x1, cy, '#94a3b8', 1.5);
            const k = nW * TAU / (x1 - x0);
            /* campo elétrico: plano vertical */
            c.strokeStyle = b.col === 'vis' ? col : '#fbbf24'; c.lineWidth = 2.5; c.beginPath();
            for (let x = x0; x <= x1; x += 2) { const y = cy - A * Math.sin(k * (x - x0) - st.ph); x === x0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
            for (let x = x0; x <= x1; x += 18) { const v = A * Math.sin(k * (x - x0) - st.ph); if (Math.abs(v) > 4) arrowPx(c, x, cy, x, cy - v, 'rgba(251,191,36,.45)', 1.2); }
            /* campo magnético: plano horizontal desenhado em perspectiva */
            if (S('b').checked) { c.strokeStyle = '#38bdf8'; c.lineWidth = 2; c.beginPath(); for (let x = x0; x <= x1; x += 2) { const v = A * 0.7 * Math.sin(k * (x - x0) - st.ph); const px = x + v * 0.5, py = cy + v * 0.35; x === x0 ? c.moveTo(px, py) : c.lineTo(px, py); } c.stroke(); }
            /* receptora */
            if (S('rx').checked) { const rx = x1 + 30, ph = st.ph - k * (x1 - x0), e2 = Math.sin(-ph) * 30; c.strokeStyle = '#cbd5e1'; c.lineWidth = 4; c.beginPath(); c.moveTo(rx, cy - 50); c.lineTo(rx, cy + 50); c.stroke(); c.fillStyle = '#7dd3fc'; for (let q = -1; q <= 1; q++) { c.beginPath(); c.arc(rx, cy - e2 + q * 10, 3, 0, TAU); c.fill(); } label(c, 'receptora', rx, cy + 66, '#94a3b8', F(600, 10), 'center'); }
            label(c, 'campo elétrico', x0 + 6, cy - A - 14, '#fbbf24', F(700, 11)); if (S('b').checked) label(c, 'campo magnético', x0 + 6, cy + A * 0.6 + 14, '#38bdf8', F(700, 11));
            const lam = 3e8 / f; label(c, 'na tela: 3 comprimentos de onda = ' + fmtLen(3 * lam), W / 2, 16, '#cbd5e1', F(600, 11), 'center');
            /* espectro (escala logarítmica de frequência) */
            const sy = H * 0.72, sh = 26, sx0 = 20, sx1 = W - 20, X = lf => sx0 + (lf - 5) / 16 * (sx1 - sx0);
            BANDS.forEach(bd => { const a = X(Math.log10(bd.f0)), z = X(Math.log10(bd.f1)); if (bd.col === 'vis') { const gr = c.createLinearGradient(a, 0, z, 0); gr.addColorStop(0, '#ef4444'); gr.addColorStop(0.5, '#22c55e'); gr.addColorStop(1, '#8b5cf6'); c.fillStyle = gr; } else c.fillStyle = bd.col; c.globalAlpha = bd === b ? 1 : 0.45; c.fillRect(a, sy, Math.max(2, z - a), sh); c.globalAlpha = 1; });
            c.fillStyle = '#475569'; c.fillRect(X(5), sy, X(Math.log10(3e5)) - X(5), sh);
            const mx = X(Math.log10(f)); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(mx, sy - 2); c.lineTo(mx - 6, sy - 12); c.lineTo(mx + 6, sy - 12); c.fill();
            [6, 9, 12, 15, 18, 21].forEach(e => label(c, '10' + sup(e) + ' Hz', X(e), sy + sh + 12, '#64748b', F(500, 9), 'center'));
            label(c, b.n, mx, sy - 22, '#e2e8f0', F(700, 12), 'center');
            const narrow = W < 560; label(c, narrow ? '← pouca energia' : '← ondas longas, pouca energia por fóton', sx0, sy + sh + 32, '#64748b', F(600, 9)); label(c, narrow ? 'muita energia →' : 'ondas curtas, muita energia por fóton →', sx1, sy + sh + 32, '#64748b', F(600, 9), 'right');
            readout(f, b, num);
        }
        function fmtLen(m) { if (m >= 1000) return nf(m / 1000, m >= 1e4 ? 0 : 1) + ' km'; if (m >= 1) return nf(m, m >= 10 ? 0 : 2) + ' m'; if (m >= 0.01) return nf(m * 100, 1) + ' cm'; if (m >= 1e-3) return nf(m * 1000, 1) + ' mm'; if (m >= 1e-6) return nf(m * 1e6, 1) + ' µm'; if (m >= 1e-9) return nf(m * 1e9, 0) + ' nm'; return sci(m, 1) + ' m'; }
        function readout(f, b, num) {
            const lam = 3e8 / f, E = 6.626e-34 * f / 1.602e-19;
            S('fv').textContent = f >= 1e9 ? sci(f, 2) + ' Hz' : f >= 1e6 ? nf(f / 1e6, 1) + ' MHz' : nf(f / 1e3, 0) + ' kHz';
            S('out').innerHTML = cell('Faixa', b.n + ': ' + b.ex, true) + cell('Comprimento de onda', (num ? 'λ = c ÷ f = ' : '') + fmtLen(lam), true) +
                cell('Velocidade no vácuo', 'sempre 300 000 km/s, qualquer que seja a frequência', true) + (num ? cell('Energia de cada fóton', E < 1e-3 ? sci(E, 1) + ' eV' : nf(E, E < 10 ? 2 : 0) + ' eV' + (E > 10 ? ' (ionizante: arranca elétrons dos átomos)' : ''), true) : '');
        }
        const anim = animator(cv, dt => { st.ph += Math.min(dt, 0.05) * 3.2; draw(); });
        S('f').addEventListener('input', draw); ['b', 'rx', 'num'].forEach(k => S(k).addEventListener('change', draw));
        root.querySelectorAll('[data-oef]').forEach(bt => bt.addEventListener('click', () => { S('f').value = bt.dataset.oef; draw(); }));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        anim.start();
        return () => { draw(); anim.kick(); };
    }

    return { init: { campo: initCampo, circuito: initCircuito, capacitor: initCapacitor, ima: initIma, inducao: initInducao, ondaem: initOndaem } };
})();
