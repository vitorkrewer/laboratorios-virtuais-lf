/* Óptica: simuladores Cores e sombras, Espelhos, Refração, Lentes e olho, Fendas e Polarização.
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
    /* cor aproximada de um comprimento de onda visível (nm) */
    function wlRGB(nm) {
        let r = 0, g = 0, b = 0;
        if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
        else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else if (nm <= 780) r = 1;
        const f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (780 - nm) / 80 : 1;
        return [r, g, b].map(v => Math.round(255 * Math.pow(clamp(v * f, 0, 1), 0.8)));
    }

    /* =====================================================================
       1. CORES E SOMBRAS (luzes RGB, filtros e a cor dos objetos)
       ===================================================================== */
    function initCores(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="co2-cv" aria-label="Luzes coloridas, sombras e filtros"></canvas></div>' +
              '<div class="lab-side">' +
                seg('co2-mode', [['luzes', 'luzes e sombras'], ['filtros', 'filtros (tintas)'], ['objeto', 'cor dos objetos']], 'luzes') +
                '<div class="ctl seg" id="co2-lbox" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><span>Luzes:</span><label><input type="checkbox" id="co2-r" checked> vermelha</label><label><input type="checkbox" id="co2-g" checked> verde</label><label><input type="checkbox" id="co2-b" checked> azul</label></div>' +
                '<div class="ctl seg" id="co2-fbox" hidden style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><span>Filtros:</span><label><input type="checkbox" id="co2-c" checked> ciano</label><label><input type="checkbox" id="co2-m" checked> magenta</label><label><input type="checkbox" id="co2-y" checked> amarelo</label></div>' +
                '<div id="co2-obox" hidden><span class="muted-p" style="font-size:.82rem">Objeto</span>' + seg('co2-obj', [['vermelho', 'camiseta vermelha'], ['verde', 'folha verde'], ['azul', 'caneta azul'], ['amarelo', 'banana amarela'], ['branco', 'papel branco'], ['preto', 'tecido preto']], 'vermelho') + '</div>' +
                '<p class="muted-p" id="co2-hint" style="font-size:.82rem;margin:0">Arraste a bola para mudar as sombras.</p>' +
                '<div class="readout" id="co2-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Luzes se <em>somam</em>: vermelha + verde dá amarelo, as três juntas dão branco (é assim que telas funcionam). Filtros e tintas <em>tiram</em> cores da luz branca: ciano + magenta + amarelo, quase preto. Um objeto tem a cor da luz que ele reflete.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Com as três luzes, observe as sombras: cada uma tem a cor das luzes que <em>não</em> foram bloqueadas. Apague a verde e preveja as novas cores. Na cor dos objetos, ilumine a camiseta vermelha só com luz azul.</div>' +
            '</div>';
        const S = k => $('#co2-' + k, root), cv = S('cv');
        const st = { ball: { x: 0.5, y: 0.52 }, drag: false, off: null, img: null };
        const P = () => ({ mode: radio(root, 'co2-mode'), L: [S('r').checked, S('g').checked, S('b').checked], F: [S('c').checked, S('m').checked, S('y').checked], obj: radio(root, 'co2-obj') });
        const REFL = { vermelho: [0.9, 0.08, 0.06], verde: [0.1, 0.75, 0.12], azul: [0.06, 0.12, 0.85], amarelo: [0.92, 0.85, 0.08], branco: [0.92, 0.92, 0.92], preto: [0.04, 0.04, 0.04] };
        const NAME = c => { const [r, g, b] = c.map(v => v > 0.35); return r && g && b ? 'branco' : r && g ? 'amarelo' : r && b ? 'magenta' : g && b ? 'ciano' : r ? 'vermelho' : g ? 'verde' : b ? 'azul' : 'preto (escuro)'; };
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P();
            if (p.mode === 'luzes') drawLuzes(c, W, H, p);
            else if (p.mode === 'filtros') drawFiltros(c, W, H, p);
            else drawObjeto(c, W, H, p);
            readout(p);
        }
        function drawLuzes(c, W, H, p) {
            const wallY = H * 0.42, lampY = H * 0.92, lamps = [[W * 0.3, lampY, [255, 60, 60]], [W * 0.5, lampY, [60, 255, 90]], [W * 0.7, lampY, [80, 110, 255]]];
            const bx = st.ball.x * W, by = st.ball.y * H, br = Math.min(W, H) * 0.06;
            /* parede: cada ponto recebe as luzes cuja linha até ele não passa pela bola */
            const gw = 160, gh = Math.round(gw * wallY / W);
            if (!st.off || st.off.width !== gw || st.off.height !== gh) { st.off = document.createElement('canvas'); st.off.width = gw; st.off.height = gh; st.img = st.off.getContext('2d').createImageData(gw, gh); }
            const D = st.img.data;
            for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
                const x = (i + 0.5) / gw * W, y = (j + 0.5) / gh * wallY; let r = 0, g = 0, b = 0;
                lamps.forEach(([lx, ly, col], k) => {
                    if (!p.L[k]) return;
                    /* distância do centro da bola ao segmento lâmpada → ponto */
                    const dx = x - lx, dy = y - ly, t = clamp(((bx - lx) * dx + (by - ly) * dy) / (dx * dx + dy * dy), 0, 1), qx = lx + t * dx - bx, qy = ly + t * dy - by;
                    if (qx * qx + qy * qy > br * br) { r += col[0]; g += col[1]; b += col[2]; }
                });
                const o = (j * gw + i) * 4; D[o] = Math.min(255, r * 0.85); D[o + 1] = Math.min(255, g * 0.85); D[o + 2] = Math.min(255, b * 0.85); D[o + 3] = 255;
            }
            st.off.getContext('2d').putImageData(st.img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(st.off, 0, 0, W, wallY);
            label(c, 'parede branca', 10, wallY + 12, '#94a3b8', F(600, 10));
            /* feixes fracos até a parede e lâmpadas */
            c.save(); c.globalCompositeOperation = 'lighter';
            lamps.forEach(([lx, ly, col], k) => { if (!p.L[k]) return; const gr = c.createLinearGradient(lx, ly, lx, wallY); gr.addColorStop(0, rgba(col, 0.18)); gr.addColorStop(1, rgba(col, 0.03)); c.fillStyle = gr; c.beginPath(); c.moveTo(lx, ly); c.lineTo(0, wallY); c.lineTo(W, wallY); c.closePath(); c.fill(); });
            c.restore();
            lamps.forEach(([lx, ly, col], k) => { c.fillStyle = p.L[k] ? rgba(col) : '#334155'; c.beginPath(); c.arc(lx, ly, 12, 0, TAU); c.fill(); });
            const g2 = c.createRadialGradient(bx - br * 0.3, by - br * 0.3, 2, bx, by, br); g2.addColorStop(0, '#e2e8f0'); g2.addColorStop(1, '#64748b'); c.fillStyle = g2; c.beginPath(); c.arc(bx, by, br, 0, TAU); c.fill();
        }
        function drawFiltros(c, W, H, p) {
            c.fillStyle = '#fff'; c.fillRect(W * 0.08, H * 0.08, W * 0.84, H * 0.84);
            const R = Math.min(W, H) * 0.2, cx = W / 2, cy = H * 0.5, pos = [[cx, cy - R * 0.6], [cx - R * 0.6, cy + R * 0.45], [cx + R * 0.6, cy + R * 0.45]], cols = ['rgb(0,255,255)', 'rgb(255,0,255)', 'rgb(255,255,0)'];
            c.save(); c.globalCompositeOperation = 'multiply';
            pos.forEach(([x, y], k) => { if (!p.F[k]) return; c.fillStyle = cols[k]; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); });
            c.restore();
            ['ciano', 'magenta', 'amarelo'].forEach((n, k) => { if (p.F[k]) ink(c, n, pos[k][0] + (k === 0 ? 0 : k === 1 ? -R * 0.55 : R * 0.55), pos[k][1] + (k === 0 ? -R * 0.6 : R * 0.45), '#0f172a', F(700, 11)); });
            ink(c, 'luz branca atrás dos filtros', W / 2, H * 0.08 + 14, '#475569', F(600, 11));
        }
        function drawObjeto(c, W, H, p) {
            const light = p.L.map(v => v ? 1 : 0), rf = REFL[p.obj], seen = rf.map((v, i) => v * light[i]);
            c.fillStyle = rgba(light.map(v => v * 60)); c.fillRect(0, 0, W, H);
            const cx = W / 2, cy = H * 0.48, R = Math.min(W, H) * 0.22;
            c.fillStyle = rgba(seen.map(v => Math.round(255 * Math.pow(v, 0.7)))); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
            c.strokeStyle = 'rgba(148,163,184,.4)'; c.lineWidth = 1; c.stroke();
            /* barras: luz que chega, o que o objeto reflete, o que chega ao olho */
            const by = H * 0.82, bw = 26, names = ['vermelho', 'verde', 'azul'], cols = ['#ef4444', '#22c55e', '#3b82f6'];
            [['luz que chega', light], ['o objeto reflete', rf], ['chega ao olho', seen]].forEach(([nm, arr], g) => {
                const x0 = W * (0.12 + g * 0.3); label(c, nm, x0, by - 64, '#cbd5e1', F(600, 10));
                arr.forEach((v, i) => { c.fillStyle = cols[i]; c.fillRect(x0 + i * (bw + 4), by - 50 * v, bw, 50 * v); c.strokeStyle = '#334155'; c.strokeRect(x0 + i * (bw + 4), by - 50, bw, 50); });
            });
            label(c, 'objeto: ' + p.obj + ' sob luz ' + NAME(light), W / 2, 22, '#e2e8f0', F(700, 13), 'center');
        }
        function readout(p) {
            S('lbox').hidden = p.mode === 'filtros'; S('fbox').hidden = p.mode !== 'filtros'; S('obox').hidden = p.mode !== 'objeto'; S('hint').hidden = p.mode !== 'luzes';
            if (p.mode === 'luzes') { const on = p.L.filter(Boolean).length; S('out').innerHTML = cell('Onde as três luzes chegam', on === 3 ? 'branco' : NAME(p.L.map(v => v ? 1 : 0)), true) + cell('Sombra de uma luz', 'fica com a cor da soma das outras luzes', true) + cell('Somar luzes', 'vermelho + verde = amarelo; verde + azul = ciano; vermelho + azul = magenta', true); }
            else if (p.mode === 'filtros') S('out').innerHTML = cell('Cada filtro', 'ciano tira o vermelho; magenta tira o verde; amarelo tira o azul', true) + cell('Os três juntos', 'tiram quase toda a luz: escuro', true) + cell('Impressoras', 'usam ciano, magenta, amarelo e preto (CMYK)', true);
            else { const light = p.L.map(v => v ? 1 : 0), seen = REFL[p.obj].map((v, i) => v * light[i]); S('out').innerHTML = cell('O objeto parece', NAME(seen), true) + cell('Por quê', 'ele só devolve as partes da luz que reflete; o resto é absorvido e vira calor', true); }
        }
        const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
        cv.addEventListener('pointerdown', e => { if (P().mode !== 'luzes') return; const [x, y] = pos(e); if (Math.hypot(x - st.ball.x, y - st.ball.y) < 0.12) { st.drag = true; cv.setPointerCapture(e.pointerId); cv.style.touchAction = 'none'; } });
        cv.addEventListener('pointermove', e => { if (!st.drag) return; const [x, y] = pos(e); st.ball.x = clamp(x, 0.08, 0.92); st.ball.y = clamp(y, 0.5, 0.8); draw(); });
        cv.addEventListener('pointerup', () => { st.drag = false; cv.style.touchAction = 'auto'; });
        root.querySelectorAll('input').forEach(i => i.addEventListener('change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        draw();
        return () => draw();
    }

    /* =====================================================================
       2. ESPELHOS PLANOS E ESFÉRICOS (raios principais e imagem)
       ===================================================================== */
    function initEspelhos(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="es-cv" aria-label="Espelho, objeto, raios e imagem"></canvas></div>' +
              '<div class="lab-side">' +
                seg('es-type', [['plano', 'plano'], ['concavo', 'côncavo'], ['convexo', 'convexo']], 'plano') +
                '<div class="ctl"><label>Distância do objeto ao espelho <output id="es-pv"></output></label><input type="range" id="es-p" min="4" max="60" step="0.5" value="30"></div>' +
                '<div class="ctl" id="es-fbox" hidden><label>Distância focal <output id="es-fv"></output></label><input type="range" id="es-f" min="5" max="25" step="0.5" value="12"></div>' +
                '<div class="ctl seg" style="flex-wrap:wrap;gap:6px 12px;font-size:.84rem"><label><input type="checkbox" id="es-rays" checked> raios principais</label><label><input type="checkbox" id="es-num"> mostrar números</label></div>' +
                '<p class="muted-p" style="font-size:.82rem;margin:0">Você também pode arrastar a seta (objeto).</p>' +
                '<div class="readout" id="es-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> A seta amarela é o objeto; a azul, a imagem. Linhas cheias são raios de luz de verdade; tracejadas, prolongamentos que o olho "imagina" atrás do espelho. Imagem <em>real</em> se forma na frente do espelho e pode ser projetada numa tela; imagem <em>virtual</em> fica atrás e só se vê olhando no espelho.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> No plano, aproxime e afaste o objeto: a imagem acompanha, sempre do mesmo tamanho. No côncavo, comece longe e aproxime até passar do foco: a imagem real invertida cresce, some no foco e vira virtual, direita e ampliada (espelho de maquiagem). No convexo, a imagem é sempre menor (espelho de garagem).</div>' +
            '</div>';
        const S = k => $('#es-' + k, root), cv = S('cv');
        const st = { drag: false };
        const P = () => ({ type: radio(root, 'es-type'), p: +S('p').value, f: +S('f').value });
        function image(pp) {
            if (pp.type === 'plano') return { pi: -pp.p, A: 1 };
            const f = pp.type === 'concavo' ? pp.f : -pp.f;
            if (Math.abs(pp.p - f) < 1e-6) return { pi: Infinity, A: Infinity };
            const pi = 1 / (1 / f - 1 / pp.p); return { pi, A: -pi / pp.p };
        }
        let geo = null;
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            const xm = W * 0.62, ay = H * 0.5, sc = Math.min((xm - 30) / 62, 12), ho = 6; /* objeto de 6 cm */
            geo = { xm, sc };
            const X = d => xm - d * sc; /* d > 0: na frente (à esquerda) */
            c.strokeStyle = 'rgba(148,163,184,.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(10, ay); c.lineTo(W - 10, ay); c.stroke();
            /* espelho */
            const mh = Math.min(H * 0.4, 16 * sc);
            c.strokeStyle = '#cbd5e1'; c.lineWidth = 4;
            if (p.type === 'plano') { c.beginPath(); c.moveTo(xm, ay - mh); c.lineTo(xm, ay + mh); c.stroke(); }
            else { const R = 2 * p.f * sc, s = p.type === 'concavo' ? 1 : -1, a = Math.asin(Math.min(0.95, mh / R)); c.beginPath(); if (s > 0) c.arc(xm - R, ay, R, -a, a); else c.arc(xm + R, ay, R, Math.PI - a, Math.PI + a); c.stroke(); }
            c.fillStyle = 'rgba(148,163,184,.15)'; c.fillRect(xm + 3, ay - mh, 10, 2 * mh); label(c, 'atrás do espelho', xm + 16, ay - mh - 10, '#64748b', F(600, 9));
            if (p.type !== 'plano') { const f = p.type === 'concavo' ? p.f : -p.f; [[f, 'F'], [2 * f, 'C']].forEach(([d, n]) => { const x = X(d); if (x > 0 && x < W) { c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(x, ay, 3.5, 0, TAU); c.fill(); label(c, n, x, ay + 14, '#fbbf24', F(700, 11), 'center'); } }); }
            /* objeto */
            const xo = X(p.p); arrowPx(c, xo, ay, xo, ay - ho * sc, '#fbbf24', 3);
            const im = image(p);
            if (S('rays').checked) rays(c, p, im, X, ay, ho, sc, xm, W);
            if (isFinite(im.pi)) { const xi = X(im.pi), hi = ho * im.A * sc; if (xi > -50 && xi < W + 50 && Math.abs(hi) < H) { c.setLineDash(im.pi < 0 ? [5, 4] : []); arrowPx(c, xi, ay, xi, ay - hi, '#38bdf8', 3); c.setLineDash([]); label(c, im.pi > 0 ? 'imagem real' : 'imagem virtual', xi, ay - hi - (hi > 0 ? 12 : -14), '#38bdf8', F(700, 11), 'center'); } }
            else label(c, 'objeto no foco: os raios saem paralelos, sem imagem', W / 2, 22, '#fde68a', F(700, 12), 'center');
            readout(p, im, num);
        }
        function rays(c, p, im, X, ay, ho, sc, xm, W) {
            const ox = X(p.p), oy = ay - ho * sc, cols = ['#f472b6', '#34d399', '#a78bfa'];
            const virt = (x0, y0, x1, y1, col) => { c.strokeStyle = col; c.globalAlpha = 0.6; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; };
            const real = (x0, y0, x1, y1, col) => { c.strokeStyle = col; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
            const goOut = (x0, y0, dx, dy) => { const t = (x0 - 5) / Math.max(1e-6, -dx); return [x0 + dx * t, y0 + dy * t]; }; /* segue para a esquerda até a borda */
            if (p.type === 'plano') {
                /* dois raios saindo do topo do objeto e refletindo; prolongamentos atrás */
                [ay - ho * sc * 1.6, ay + ho * sc * 0.4].forEach((yh, k) => { real(ox, oy, xm, yh, cols[k]); const dx = -(xm - ox), dy = yh - oy; const e = goOut(xm, yh, dx, dy); real(xm, yh, e[0], e[1], cols[k]); virt(xm, yh, xm + (xm - ox), oy, cols[k]); });
                return;
            }
            const f = (p.type === 'concavo' ? p.f : -p.f) * sc, Fx = xm - f;
            /* 1: paralelo ao eixo → reflete passando pelo foco (ou parecendo vir dele) */
            real(ox, oy, xm, oy, cols[0]); { const dx = Fx - xm, dy = ay - oy, e = dx < 0 ? goOut(xm, oy, dx, dy) : goOut(xm, oy, -dx, -dy); real(xm, oy, e[0], e[1], cols[0]); if (p.type === 'convexo' || (isFinite(im.pi) && im.pi < 0)) { const ext = [xm + (xm - e[0]), oy - (e[1] - oy)]; virt(xm, oy, ext[0], ext[1], cols[0]); } }
            /* 2: pelo vértice → reflete simétrico */
            { real(ox, oy, xm, ay, cols[1]); const e = goOut(xm, ay, -(xm - ox), oy - ay); real(xm, ay, e[0], ay + (ay - oy) * (xm - e[0]) / (xm - ox), cols[1]); if (isFinite(im.pi) && im.pi < 0) virt(xm, ay, xm + (xm - ox), oy, cols[1]); }
        }
        function readout(p, im, num) {
            S('pv').textContent = nf(p.p, 1) + ' cm'; S('fv').textContent = nf(p.f, 1) + ' cm'; S('fbox').hidden = p.type === 'plano';
            const kind = !isFinite(im.pi) ? 'não se forma (objeto no foco)' : (im.pi > 0 ? 'real' : 'virtual') + ', ' + (im.A < 0 ? 'invertida' : 'direita') + ', ' + (Math.abs(im.A) > 1.02 ? 'maior' : Math.abs(im.A) < 0.98 ? 'menor' : 'do mesmo tamanho');
            S('out').innerHTML = cell('Imagem', kind, true) +
                (num && isFinite(im.pi) ? cell('Posição da imagem', 'p\' = ' + nf(im.pi, 1) + ' cm (' + (im.pi > 0 ? 'na frente' : 'atrás') + ' do espelho)', true) + cell('Aumento', 'A = −p\'/p = ' + nf(im.A, 2), true) : cell('Equação', num ? '1/f = 1/p + 1/p\' (f positivo no côncavo, negativo no convexo)' : 'ligue "mostrar números"', true));
        }
        const xToP = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left; return (geo.xm - x) / geo.sc; };
        cv.addEventListener('pointerdown', e => { if (!geo) return; const p = P(), r = cv.getBoundingClientRect(), x = e.clientX - r.left; if (Math.abs(x - (geo.xm - p.p * geo.sc)) < 20) { st.drag = true; cv.setPointerCapture(e.pointerId); cv.style.touchAction = 'none'; } });
        cv.addEventListener('pointermove', e => { if (!st.drag) return; S('p').value = clamp(Math.round(xToP(e) * 2) / 2, 4, 60); draw(); });
        cv.addEventListener('pointerup', () => { st.drag = false; cv.style.touchAction = 'auto'; });
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        draw();
        return () => draw();
    }

    /* =====================================================================
       3. REFRAÇÃO, REFLEXÃO TOTAL, PRISMA E PROFUNDIDADE APARENTE
       ===================================================================== */
    const MEDIA = { agua: { n: 'água', v: 1.333 }, vidro: { n: 'vidro', v: 1.5 }, acrilico: { n: 'acrílico', v: 1.49 }, diamante: { n: 'diamante', v: 2.42 } };
    function initRefracao(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="rf-cv" aria-label="Feixe de luz mudando de meio"></canvas></div>' +
              '<div class="lab-side">' +
                seg('rf-mode', [['laser', 'laser entre dois meios'], ['prisma', 'prisma e arco-íris'], ['piscina', 'piscina mais rasa']], 'laser') +
                '<div id="rf-lbox">' +
                  '<div><span class="muted-p" style="font-size:.82rem">Meio de baixo</span>' + seg('rf-med', Object.keys(MEDIA).map(k => [k, MEDIA[k].n]), 'agua') + '</div>' +
                  '<div class="ctl"><label>Ângulo de incidência <output id="rf-av"></output></label><input type="range" id="rf-a" min="0" max="89" step="0.5" value="40"></div>' +
                  '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="rf-inv"> laser dentro do meio, saindo para o ar</label></div>' +
                '</div>' +
                '<div class="ctl" id="rf-pbox" hidden><label>Rotação do prisma <output id="rf-rv"></output></label><input type="range" id="rf-r" min="-20" max="20" step="0.5" value="0"></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="rf-num"> mostrar números</label></div>' +
                '<div class="readout" id="rf-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Ao passar do ar para a água ou o vidro, a luz fica mais lenta e se aproxima da reta perpendicular à superfície (a <em>normal</em>, tracejada). Parte da luz sempre é refletida. Saindo do meio mais denso para o ar, ela se afasta da normal, e acima de um ângulo limite não sai mais: <em>reflexão total</em>.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Marque "laser dentro do meio" e aumente o ângulo até o feixe não sair mais. Compare o ângulo limite da água e do diamante. No prisma, veja a luz branca se abrir em cores. Na piscina, compare onde a moeda está e onde ela parece estar.</div>' +
            '</div>';
        const S = k => $('#rf-' + k, root), cv = S('cv');
        const P = () => ({ mode: radio(root, 'rf-mode'), med: radio(root, 'rf-med'), a: +S('a').value * D2R, inv: S('inv').checked, rot: +S('r').value * D2R });
        /* refletância de Fresnel (luz não polarizada) */
        function fresnel(n1, n2, ti) { const s = n1 / n2 * Math.sin(ti); if (s >= 1) return 1; const tt = Math.asin(s), ci = Math.cos(ti), ct = Math.cos(tt); const rs = ((n1 * ci - n2 * ct) / (n1 * ci + n2 * ct)) ** 2, rp = ((n1 * ct - n2 * ci) / (n1 * ct + n2 * ci)) ** 2; return (rs + rp) / 2; }
        function beam(c, x0, y0, x1, y1, col, a, w) { c.strokeStyle = col; c.globalAlpha = clamp(a, 0, 1); c.lineWidth = w || 4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.globalAlpha = 1; }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'laser') drawLaser(c, W, H, p, num); else if (p.mode === 'prisma') drawPrisma(c, W, H, p, num); else drawPiscina(c, W, H, p, num);
            readout(p);
        }
        function drawLaser(c, W, H, p, num) {
            const cx = W / 2, cy = H * 0.5, n = MEDIA[p.med].v, L = Math.min(W, H) * 0.45;
            c.fillStyle = 'rgba(56,189,248,.18)'; c.fillRect(0, cy, W, H - cy);
            label(c, p.inv ? MEDIA[p.med].n + ' (n = ' + nf(n, 2) + ')' : 'ar (n = 1,00)', 10, p.inv ? cy + 16 : 16, '#cbd5e1', F(700, 11));
            label(c, p.inv ? 'ar (n = 1,00)' : MEDIA[p.med].n + ' (n = ' + nf(n, 2) + ')', 10, p.inv ? 16 : cy + 16, '#cbd5e1', F(700, 11));
            c.strokeStyle = 'rgba(226,232,240,.35)'; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(cx, cy - L); c.lineTo(cx, cy + L); c.stroke(); c.setLineDash([]);
            const n1 = p.inv ? n : 1, n2 = p.inv ? 1 : n, sgn = p.inv ? 1 : -1; /* sgn: lado de onde vem o laser (−1 = de cima) */
            const sx = cx - L * Math.sin(p.a), sy = cy + sgn * L * Math.cos(p.a);
            c.fillStyle = '#64748b'; c.save(); c.translate(sx, sy); c.rotate(Math.atan2(cy - sy, cx - sx)); c.fillRect(-28, -7, 28, 14); c.restore();
            beam(c, sx, sy, cx, cy, '#ef4444', 1, 4);
            const R = fresnel(n1, n2, p.a), s = n1 / n2 * Math.sin(p.a);
            beam(c, cx, cy, cx + L * Math.sin(p.a), cy + sgn * L * Math.cos(p.a), '#ef4444', 0.15 + 0.85 * R, 1 + 3 * R);
            if (s < 1) { const t = Math.asin(s); beam(c, cx, cy, cx + L * Math.sin(t), cy - sgn * L * Math.cos(t), '#ef4444', 0.25 + 0.75 * (1 - R), 1 + 3 * (1 - R)); }
            else label(c, 'reflexão total: nenhuma luz sai', cx + 20, cy - sgn * 40, '#fde68a', F(800, 13));
            /* arcos dos ângulos */
            c.strokeStyle = '#fbbf24'; c.lineWidth = 1.5; const r = 40;
            c.beginPath(); if (sgn < 0) c.arc(cx, cy, r, -Math.PI / 2 - p.a, -Math.PI / 2); else c.arc(cx, cy, r, Math.PI / 2, Math.PI / 2 + p.a); c.stroke();
            if (num) label(c, nf(p.a / D2R, 1) + '°', cx - r * Math.sin(p.a / 2) - 22, cy + sgn * (r + 10) * Math.cos(p.a / 2), '#fbbf24', F(700, 11), 'center');
            if (s < 1) { const t = Math.asin(s); c.strokeStyle = '#34d399'; c.beginPath(); if (sgn < 0) c.arc(cx, cy, r, Math.PI / 2 - t, Math.PI / 2); else c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + t); c.stroke(); if (num) label(c, nf(t / D2R, 1) + '°', cx + (r + 18) * Math.sin(t / 2), cy - sgn * (r + 12) * Math.cos(t / 2), '#34d399', F(700, 11), 'center'); }
        }
        function drawPrisma(c, W, H, p, num) {
            const cx = W * 0.45, cy = H * 0.52, s = Math.min(W, H) * 0.42;
            const V = [[0, -s * 0.58], [-s / 2, s * 0.29], [s / 2, s * 0.29]].map(([x, y]) => [cx + x * Math.cos(p.rot) - y * Math.sin(p.rot), cy + x * Math.sin(p.rot) + y * Math.cos(p.rot)]);
            c.fillStyle = 'rgba(186,230,253,.18)'; c.strokeStyle = 'rgba(186,230,253,.6)'; c.lineWidth = 1.5; c.beginPath(); V.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); c.fill(); c.stroke();
            const start = [10, cy + s * 0.05], dir0 = [1, -0.12];
            const edges = [[V[0], V[1]], [V[1], V[2]], [V[2], V[0]]];
            const hit = (o, d, skip) => { let best = null; edges.forEach((e, k) => { if (k === skip) return; const ex = e[1][0] - e[0][0], ey = e[1][1] - e[0][1], den = d[0] * ey - d[1] * ex; if (Math.abs(den) < 1e-9) return; const t = ((e[0][0] - o[0]) * ey - (e[0][1] - o[1]) * ex) / den, u = ((e[0][0] - o[0]) * d[1] - (e[0][1] - o[1]) * d[0]) / den; if (t > 1e-6 && u >= 0 && u <= 1 && (!best || t < best.t)) best = { t, k, p: [o[0] + d[0] * t, o[1] + d[1] * t], nrm: [ey, -ex] }; }); return best; };
            const refr = (d, nrm, n1, n2) => { let nx = nrm[0], ny = nrm[1]; const ln = Math.hypot(nx, ny); nx /= ln; ny /= ln; let ci = -(d[0] * nx + d[1] * ny); if (ci < 0) { nx = -nx; ny = -ny; ci = -ci; } const r = n1 / n2, k = 1 - r * r * (1 - ci * ci); if (k < 0) return null; const ct = Math.sqrt(k); return [r * d[0] + (r * ci - ct) * nx, r * d[1] + (r * ci - ct) * ny]; };
            const ln0 = Math.hypot(dir0[0], dir0[1]), d0 = [dir0[0] / ln0, dir0[1] / ln0];
            const h1 = hit(start, d0, -1);
            beam(c, start[0], start[1], h1 ? h1.p[0] : W, h1 ? h1.p[1] : start[1] + d0[1] * W, '#f8fafc', 1, 4);
            if (!h1) return;
            const wls = [400, 430, 460, 490, 520, 550, 580, 610, 640, 680];
            c.save(); c.globalCompositeOperation = 'lighter';
            wls.forEach(nm => {
                const n = 1.5046 + 4200 / (nm * nm); /* vidro comum (Cauchy) */
                const d1 = refr(d0, h1.nrm, 1, n); if (!d1) return; const h2 = hit(h1.p, d1, h1.k); if (!h2) return;
                const col = rgba(wlRGB(nm));
                beam(c, h1.p[0], h1.p[1], h2.p[0], h2.p[1], col, 0.5, 2);
                const d2 = refr(d1, h2.nrm, n, 1); if (!d2) return;
                beam(c, h2.p[0], h2.p[1], h2.p[0] + d2[0] * W, h2.p[1] + d2[1] * W, col, 0.9, 3);
            });
            c.restore();
            label(c, 'luz branca', 14, start[1] - 14, '#e2e8f0', F(700, 11));
            if (num) label(c, 'n do vidro: cerca de 1,514 no vermelho e 1,531 no violeta', W - 10, H - 14, '#94a3b8', F(600, 10), 'right');
        }
        function drawPiscina(c, W, H, p, num) {
            const sy = H * 0.35, depth = H * 0.5, bx = W * 0.62, by = sy + depth, ex = W * 0.12, ey = H * 0.1, n = 1.333;
            c.fillStyle = 'rgba(56,189,248,.22)'; c.fillRect(W * 0.2, sy, W * 0.75, depth); c.strokeStyle = '#94a3b8'; c.strokeRect(W * 0.2, sy, W * 0.75, depth);
            /* raio da moeda ao olho: acha o ponto na superfície por bisseção (lei de Snell) */
            let lo = ex, hi = bx; for (let k = 0; k < 60; k++) { const xs = (lo + hi) / 2, ta = Math.atan2(xs - ex, sy - ey), tw = Math.atan2(bx - xs, by - sy); if (Math.sin(ta) > n * Math.sin(tw)) hi = xs; else lo = xs; }
            const xs = (lo + hi) / 2;
            beam(c, bx, by, xs, sy, '#fbbf24', 0.9, 2); beam(c, xs, sy, ex, ey, '#fbbf24', 0.9, 2);
            /* prolongamento até a posição aparente (na vertical da moeda) */
            const dxv = xs - ex, dyv = sy - ey, ty = (bx - xs) / dxv, ay2 = sy + dyv * ty;
            c.strokeStyle = 'rgba(251,191,36,.5)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xs, sy); c.lineTo(bx, ay2); c.stroke(); c.setLineDash([]);
            c.fillStyle = '#d4a017'; c.beginPath(); c.ellipse(bx, by - 4, 12, 4, 0, 0, TAU); c.fill(); label(c, 'moeda', bx + 16, by - 4, '#fde68a', F(700, 10));
            c.globalAlpha = 0.5; c.fillStyle = '#fde047'; c.beginPath(); c.ellipse(bx, ay2, 12, 4, 0, 0, TAU); c.fill(); c.globalAlpha = 1; label(c, 'onde parece estar', bx + 16, ay2, '#fde68a', F(700, 10));
            c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(ex, ey, 9, 0, TAU); c.fill(); label(c, 'olho', ex + 14, ey, '#e2e8f0', F(700, 10));
            if (num) label(c, 'profundidade aparente ≈ ' + nf((ay2 - sy) / depth * 100, 0) + '% da real (olhando de cima seria 75%)', W / 2, H - 14, '#94a3b8', F(600, 10), 'center');
        }
        function readout(p) {
            const num = S('num').checked, n = MEDIA[p.med].v;
            S('av').textContent = nf(p.a / D2R, 1) + '°'; S('rv').textContent = nf(p.rot / D2R, 1) + '°';
            S('lbox').hidden = p.mode !== 'laser'; S('pbox').hidden = p.mode !== 'prisma';
            if (p.mode === 'laser') {
                const n1 = p.inv ? n : 1, n2 = p.inv ? 1 : n, s = n1 / n2 * Math.sin(p.a), lim = Math.asin(1 / n) / D2R;
                S('out').innerHTML = cell('Ângulo de refração', s < 1 ? (num ? nf(Math.asin(s) / D2R, 1) + '° (n₁ sen θ₁ = n₂ sen θ₂)' : (p.inv ? 'se afasta da normal' : 'se aproxima da normal')) : 'não há: reflexão total', true) +
                    cell('Luz refletida', nf(fresnel(n1, n2, p.a) * 100, 0) + '%', true) + cell('Ângulo limite de ' + MEDIA[p.med].n + ' para o ar', num ? nf(lim, 1) + '°' : 'saindo do meio, acima dele a luz não escapa', true);
            } else if (p.mode === 'prisma') S('out').innerHTML = cell('Dispersão', 'o índice de refração do vidro é um pouco maior para o violeta que para o vermelho; o violeta desvia mais', true) + cell('Arco-íris', 'gotas de chuva fazem o mesmo com a luz do Sol', true);
            else S('out').innerHTML = cell('O que acontece', 'a luz da moeda se afasta da normal ao sair da água; o olho prolonga o raio em linha reta e "vê" a moeda mais alta', true) + cell('Na prática', 'a piscina parece mais rasa do que é: cuidado ao pular', true);
        }
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        draw();
        return () => draw();
    }

    /* =====================================================================
       4. LENTES E O OLHO (raios principais; miopia, hipermetropia e óculos)
       ===================================================================== */
    function initLentes(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="le-cv" aria-label="Lente, raios e imagem; olho humano"></canvas></div>' +
              '<div class="lab-side">' +
                seg('le-mode', [['lente', 'lente'], ['olho', 'olho e óculos']], 'lente') +
                '<div id="le-lbox">' +
                  seg('le-type', [['conv', 'convergente'], ['div', 'divergente']], 'conv') +
                  '<div class="ctl"><label>Distância focal <output id="le-fv"></output></label><input type="range" id="le-f" min="5" max="25" step="0.5" value="10"></div>' +
                  '<div class="ctl"><label>Distância do objeto <output id="le-pv"></output></label><input type="range" id="le-p" min="3" max="60" step="0.5" value="25"></div>' +
                '</div>' +
                '<div id="le-obox" hidden>' +
                  '<div><span class="muted-p" style="font-size:.82rem">Olho</span>' + seg('le-eye', [['normal', 'normal'], ['miope', 'míope'], ['hiper', 'hipermétrope'], ['presb', 'presbiopia (vista cansada)']], 'miope') + '</div>' +
                  '<div class="ctl"><label>Distância do objeto <output id="le-dv"></output></label><input type="range" id="le-d" min="0" max="1" step="0.01" value="1"></div>' +
                  '<div class="ctl"><label>Óculos (graus, em dioptrias) <output id="le-gv"></output></label><input type="range" id="le-g" min="-5" max="5" step="0.25" value="0"></div>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="le-num"> mostrar números</label></div>' +
                '<div class="readout" id="le-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Lentes convergentes (mais grossas no meio) juntam os raios num foco; divergentes (mais finas no meio) espalham. Três raios fáceis bastam para achar a imagem: o paralelo ao eixo, o que passa pelo centro e o que passa pelo foco. No olho, a imagem precisa cair exatamente na retina.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Com a convergente, aproxime o objeto até menos que a distância focal: a imagem vira virtual e ampliada (lupa). No olho míope, deixe o objeto longe e procure o grau negativo que faz a imagem cair na retina. No hipermétrope, aproxime o objeto para 25 cm e procure o grau positivo.</div>' +
            '</div>';
        const S = k => $('#le-' + k, root), cv = S('cv');
        const EYES = { normal: { L: 1 / 60, amp: 4, n: 'normal' }, miope: { L: 0.0175, amp: 4, n: 'míope (olho um pouco longo)' }, hiper: { L: 0.016, amp: 4, n: 'hipermétrope (olho um pouco curto)' }, presb: { L: 1 / 60, amp: 0.5, n: 'com presbiopia (cristalino endurecido)' } };
        const P = () => ({ mode: radio(root, 'le-mode'), type: radio(root, 'le-type'), f: +S('f').value, p: +S('p').value, eye: radio(root, 'le-eye'), du: +S('d').value, g: +S('g').value });
        const dOf = u => u >= 0.995 ? Infinity : 0.1 * Math.pow(60, u); /* 10 cm a 6 m, e infinito no fim */
        function lensImage(p) { const f = p.type === 'conv' ? p.f : -p.f; if (Math.abs(p.p - f) < 1e-6) return { pi: Infinity, A: Infinity }; const pi = 1 / (1 / f - 1 / p.p); return { pi, A: -pi / p.p }; }
        function eyeState(p) {
            const E = EYES[p.eye], d = dOf(p.du), vin = isFinite(d) ? 1 / d : 0;
            const need = 1 / E.L + vin - p.g, Pe = clamp(need, 60, 60 + E.amp); /* acomodação do cristalino: 60 a 60+amp dioptrias */
            const Ptot = Pe + p.g, di = Ptot - vin > 0 ? 1 / (Ptot - vin) : Infinity;
            const far = 60 + p.g - 1 / E.L, near = 60 + E.amp + p.g - 1 / E.L; /* vergências (D) do ponto remoto e do ponto próximo */
            return { E, d, Pe, di, blur: isFinite(di) ? (di - E.L) * 1000 : 99, far, near };
        }
        function lensShape(c, x, y, h, conv) {
            c.fillStyle = 'rgba(125,211,252,.25)'; c.strokeStyle = '#7dd3fc'; c.lineWidth = 2; c.beginPath();
            if (conv) { c.moveTo(x, y - h); c.quadraticCurveTo(x + 16, y, x, y + h); c.quadraticCurveTo(x - 16, y, x, y - h); }
            else { c.moveTo(x - 9, y - h); c.lineTo(x + 9, y - h); c.quadraticCurveTo(x + 2, y, x + 9, y + h); c.lineTo(x - 9, y + h); c.quadraticCurveTo(x - 2, y, x - 9, y - h); }
            c.fill(); c.stroke();
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), num = S('num').checked;
            if (p.mode === 'lente') drawLente(c, W, H, p, num); else drawOlho(c, W, H, p, num);
            readout(p);
        }
        function drawLente(c, W, H, p, num) {
            const xl = W * 0.5, ay = H * 0.5, sc = Math.min((W * 0.5 - 20) / 62, 9), ho = 7, f = (p.type === 'conv' ? 1 : -1) * p.f;
            c.strokeStyle = 'rgba(148,163,184,.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, ay); c.lineTo(W, ay); c.stroke();
            lensShape(c, xl, ay, Math.min(H * 0.38, 14 * sc), p.type === 'conv');
            [[-1, 'F'], [1, 'F\'']].forEach(([s, n]) => { const x = xl + s * p.f * sc; c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(x, ay, 3.5, 0, TAU); c.fill(); label(c, n, x, ay + 14, '#fbbf24', F(700, 11), 'center'); });
            const ox = xl - p.p * sc, oy = ay - ho * sc; arrowPx(c, ox, ay, ox, oy, '#fbbf24', 3);
            const im = lensImage(p), cols = ['#f472b6', '#34d399', '#a78bfa'];
            const seg2 = (x0, y0, x1, y1, col, dash) => { c.strokeStyle = col; c.lineWidth = dash ? 1.2 : 1.8; c.globalAlpha = dash ? 0.6 : 1; c.setLineDash(dash ? [4, 4] : []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; };
            const toEdge = (x0, y0, dx, dy) => { const t = (W - 5 - x0) / dx; return [W - 5, y0 + dy * t]; };
            const virt = im.pi < 0 && isFinite(im.pi), xi = xl + im.pi * sc, sg = f > 0 ? 1 : -1;
            const ray = (x0, y0, xa, ya, dx, dy, col) => { seg2(x0, y0, xa, ya, col); const e = toEdge(xa, ya, dx, dy); seg2(xa, ya, e[0], e[1], col); if (virt) { const k = (xi - xa) / dx; seg2(xa, ya, xi, ya + dy * k, col, true); } };
            /* 1: paralelo ao eixo → sai passando por F' (ou parecendo vir de F) */
            ray(ox, oy, xl, oy, sg * f * sc, sg * (ay - oy), cols[0]);
            /* 2: pelo centro, sem desviar */
            ray(ox, oy, xl, ay, xl - ox, ay - oy, cols[1]);
            /* 3: mirando o foco do lado do objeto → sai paralelo */
            if (Math.abs(p.p - f) > 0.3) { const fx = xl - f * sc, y3 = oy + (ay - oy) * (xl - ox) / (fx - ox); if (Math.abs(y3 - ay) < H * 0.48) ray(ox, oy, xl, y3, 1, 0, cols[2]); }
            if (isFinite(im.pi)) { const xi = xl + im.pi * sc, hi = ho * im.A * sc; if (xi > -40 && xi < W + 40 && Math.abs(hi) < H) { c.setLineDash(im.pi < 0 ? [5, 4] : []); arrowPx(c, xi, ay, xi, ay - hi, '#38bdf8', 3); c.setLineDash([]); label(c, im.pi > 0 ? 'imagem real' : 'imagem virtual', xi, ay - hi - (hi > 0 ? 12 : -14), '#38bdf8', F(700, 11), 'center'); } }
            else label(c, 'objeto no foco: sem imagem (raios saem paralelos)', W / 2, 20, '#fde68a', F(700, 12), 'center');
        }
        function drawOlho(c, W, H, p, num) {
            const es = eyeState(p), cx = W * 0.62, cy = H * 0.45, R = Math.min(W * 0.2, H * 0.3), Lpx = R * 2 * es.E.L / (1 / 60) * 0.98;
            /* globo ocular: córnea à esquerda, retina à direita */
            c.fillStyle = 'rgba(226,232,240,.06)'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx + Lpx / 2 - R, cy, Lpx / 2 + 4, R, 0, 0, TAU); c.fill(); c.stroke();
            const xl = cx - R + 6, xr = xl + Lpx;
            c.strokeStyle = '#f472b6'; c.lineWidth = 4; c.beginPath(); c.ellipse(cx + Lpx / 2 - R, cy, Lpx / 2 + 4, R, 0, -0.6, 0.6); c.stroke(); label(c, 'retina', xr + 10, cy - R * 0.7, '#f472b6', F(700, 10));
            lensShape(c, xl + 8, cy, R * 0.5, true); label(c, 'cristalino', xl + 8, cy + R * 0.62, '#7dd3fc', F(600, 9), 'center');
            /* óculos */
            const gx = xl - 50; if (Math.abs(p.g) > 0.01) { lensShape(c, gx, cy, R * 0.6, p.g > 0); label(c, (p.g > 0 ? '+' : '') + nf(p.g, 2) + ' D', gx, cy - R * 0.7, '#7dd3fc', F(700, 10), 'center'); }
            /* raios: de um ponto do objeto no eixo (ou paralelos, se infinito), até a lente e depois para o foco */
            const hs = [-0.42, -0.2, 0.2, 0.42].map(k => k * R), focusX = isFinite(es.di) ? xl + 8 + (Lpx - 8) * es.di / es.E.L : W * 2;
            const d = es.d, objX = isFinite(d) ? Math.max(10, gx - 30 - clamp(Math.log(d / 0.1) / Math.log(60), 0, 1) * (gx - 60)) : 0;
            hs.forEach(h => {
                const y1 = cy + h, x1 = xl + 8; c.strokeStyle = 'rgba(253,224,71,.85)'; c.lineWidth = 1.4;
                c.beginPath(); c.moveTo(isFinite(d) ? objX : 0, isFinite(d) ? cy : y1); c.lineTo(x1, y1);
                const t = (xr - x1) / (focusX - x1), ye = y1 + (cy - y1) * Math.min(t, 3); c.lineTo(Math.min(xr, x1 + (focusX - x1) * Math.min(t, 3)), ye); c.stroke();
            });
            if (isFinite(d)) { c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(objX, cy, 5, 0, TAU); c.fill(); label(c, 'objeto a ' + (d >= 1 ? nf(d, 1) + ' m' : nf(d * 100, 0) + ' cm'), objX, cy - 14, '#fde68a', F(700, 10), 'left'); }
            else label(c, 'objeto muito longe (raios paralelos)', 10, 16, '#fde68a', F(700, 11));
            if (isFinite(es.di) && Math.abs(focusX - xr) > 2 && focusX < W) { c.fillStyle = '#fde047'; c.beginPath(); c.arc(focusX, cy, 3.5, 0, TAU); c.fill(); }
            const ok = Math.abs(es.blur) < 0.08;
            label(c, ok ? 'imagem nítida na retina' : es.blur < 0 ? 'foco antes da retina: borrado' : 'foco depois da retina: borrado', W / 2, H - 22, ok ? '#34d399' : '#f87171', F(800, 13), 'center');
            /* simulação do que a pessoa vê */
            const bx = 14, by = H * 0.74, bs = Math.min(W * 0.18, 90), blurPx = Math.min(8, Math.abs(es.blur) * 18);
            c.fillStyle = '#f8fafc'; c.fillRect(bx, by, bs, bs * 0.6); c.save(); c.filter = 'blur(' + blurPx.toFixed(1) + 'px)'; ink(c, 'E F P', bx + bs / 2, by + bs * 0.3, '#0f172a', F(800, Math.round(bs / 5))); c.restore();
            label(c, 'o que a pessoa vê', bx, by - 8, '#94a3b8', F(600, 9));
        }
        function readout(p) {
            const num = S('num').checked;
            S('lbox').hidden = p.mode !== 'lente'; S('obox').hidden = p.mode !== 'olho';
            S('fv').textContent = nf(p.f, 1) + ' cm'; S('pv').textContent = nf(p.p, 1) + ' cm';
            const d = dOf(p.du); S('dv').textContent = isFinite(d) ? (d >= 1 ? nf(d, 1) + ' m' : nf(d * 100, 0) + ' cm') : 'muito longe'; S('gv').textContent = (p.g > 0 ? '+' : '') + nf(p.g, 2);
            if (p.mode === 'lente') {
                const im = lensImage(p), kind = !isFinite(im.pi) ? 'não se forma' : (im.pi > 0 ? 'real' : 'virtual') + ', ' + (im.A < 0 ? 'invertida' : 'direita') + ', ' + (Math.abs(im.A) > 1.02 ? 'maior' : Math.abs(im.A) < 0.98 ? 'menor' : 'do mesmo tamanho');
                S('out').innerHTML = cell('Imagem', kind, true) + (num && isFinite(im.pi) ? cell('Equação das lentes', '1/f = 1/p + 1/p\' → p\' = ' + nf(im.pi, 1) + ' cm; aumento ' + nf(im.A, 2), true) : '') + cell('Vergência da lente', num ? (p.type === 'conv' ? '+' : '−') + nf(100 / p.f, 1) + ' dioptrias (1 ÷ f em metros)' : 'quanto mais curta a distância focal, mais "forte" a lente', true);
            } else {
                const es = eyeState(p), fp = es.far > 1e-3 ? 1 / es.far : Infinity, npD = es.near;
                S('out').innerHTML = cell('Olho', es.E.n, true) +
                    cell('Enxerga nítido', !num ? 'ligue "mostrar números"' : npD <= 1e-3 ? 'em nenhuma distância: precisa de lente mais forte' : 'de ' + nf(100 / npD, 0) + ' cm até ' + (es.far <= 1e-3 ? 'o infinito' : nf(fp * 100, 0) + ' cm'), true) +
                    cell('Lente que corrige', es.E.n.startsWith('míope') ? 'divergente (grau negativo)' : es.E.n.startsWith('hiper') || es.E.n.startsWith('com presb') ? 'convergente (grau positivo), sobretudo para perto' : 'nenhuma', true);
            }
        }
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        draw();
        return () => draw();
    }

    /* =====================================================================
       5. FENDAS (uma fenda, fenda dupla de Young e rede de difração)
       ===================================================================== */
    function initFendas(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="fe-cv" aria-label="Padrão de luz num anteparo e gráfico de intensidade"></canvas></div>' +
              '<div class="lab-side">' +
                seg('fe-mode', [['uma', 'uma fenda'], ['duas', 'fenda dupla'], ['rede', 'rede de difração']], 'duas') +
                '<div class="ctl"><label>Cor da luz <output id="fe-lv"></output></label><input type="range" id="fe-l" min="400" max="700" step="5" value="550"></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="fe-w"> luz branca (todas as cores)</label></div>' +
                '<div class="ctl" id="fe-abox"><label>Largura da fenda <output id="fe-av"></output></label><input type="range" id="fe-a" min="20" max="200" step="5" value="60"></div>' +
                '<div class="ctl" id="fe-dbox"><label>Distância entre as fendas <output id="fe-dv"></output></label><input type="range" id="fe-d" min="0.1" max="1" step="0.01" value="0.3"></div>' +
                '<div class="ctl" id="fe-nbox" hidden><label>Linhas por milímetro <output id="fe-nv"></output></label><input type="range" id="fe-n" min="100" max="600" step="10" value="300"></div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="fe-num"> mostrar números</label></div>' +
                '<div class="readout" id="fe-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> A faixa de cima é o anteparo visto de frente, a 1 metro das fendas; o gráfico embaixo mostra quanta luz chega a cada ponto. Onde as ondas vindas de fendas diferentes chegam em fase, há claro; onde chegam em oposição, escuro.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Troque a cor do vermelho para o violeta e veja as franjas se apertarem. Afaste as fendas: as franjas também se apertam. Na rede, ligue a luz branca: cada ordem vira um pequeno arco-íris, com o violeta mais perto do centro.</div>' +
            '</div>';
        const S = k => $('#fe-' + k, root), cv = S('cv'), L = 1;
        const P = () => ({ mode: radio(root, 'fe-mode'), lam: +S('l').value, white: S('w').checked, a: +S('a').value * 1e-6, d: +S('d').value * 1e-3, n: +S('n').value, num: S('num').checked });
        const sinc2 = x => Math.abs(x) < 1e-9 ? 1 : Math.pow(Math.sin(x) / x, 2);
        function inten(p, s, lamM) {
            if (p.mode === 'uma') return sinc2(Math.PI * p.a * s / lamM);
            if (p.mode === 'duas') return sinc2(Math.PI * p.a * s / lamM) * Math.pow(Math.cos(Math.PI * p.d * s / lamM), 2);
            const N = 12, d = 1e-3 / p.n, ph = Math.PI * d * s / lamM, den = N * Math.sin(ph);
            const g = Math.abs(den) < 1e-9 ? 1 : Math.pow(Math.sin(N * ph) / den, 2);
            return g * sinc2(Math.PI * (d * 0.3) * s / lamM);
        }
        const range = p => p.mode === 'rede' ? 0.9 : 0.03; /* metros de cada lado do centro */
        const WL = []; for (let l = 390; l <= 700; l += 10) WL.push(l);
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P(), Y = range(p), x0 = 12, x1 = W - 12;
            const yOf = px => (px - (x0 + x1) / 2) / ((x1 - x0) / 2) * Y;
            const sOf = y => y / Math.hypot(y, L);
            /* anteparo visto de frente */
            const bt = 30, bh = Math.round(H * 0.32);
            label(c, 'anteparo (visto de frente), a 1 m das fendas', x0, 14, '#94a3b8', F(600, 10));
            const cols = []; let mx = 0;
            for (let px = x0; px < x1; px++) {
                const s = sOf(yOf(px)); let r = 0, g = 0, b = 0, I = 0;
                if (p.white) WL.forEach(l => { const k = inten(p, s, l * 1e-9), q = wlRGB(l); r += k * q[0]; g += k * q[1]; b += k * q[2]; I += k; });
                else { const k = inten(p, s, p.lam * 1e-9), q = wlRGB(p.lam); r = k * q[0]; g = k * q[1]; b = k * q[2]; I = k; }
                cols.push([r, g, b, I]); mx = Math.max(mx, r, g, b);
            }
            const gain = p.mode === 'rede' ? 1.6 : 1.15;
            cols.forEach((q, i) => { const f = k => Math.round(255 * Math.min(1, Math.pow(q[k] / mx * gain, 0.6))); c.fillStyle = 'rgb(' + f(0) + ',' + f(1) + ',' + f(2) + ')'; c.fillRect(x0 + i, bt, 1, bh); });
            c.strokeStyle = 'rgba(148,163,184,.35)'; c.strokeRect(x0 + 0.5, bt + 0.5, x1 - x0 - 1, bh - 1);
            /* gráfico de intensidade */
            const gt = bt + bh + 16, gb = H - 30; c.fillStyle = '#070b16'; c.fillRect(x0, gt, x1 - x0, gb - gt);
            c.strokeStyle = 'rgba(148,163,184,.25)'; c.beginPath(); c.moveTo(x0, gb); c.lineTo(x1, gb); c.moveTo((x0 + x1) / 2, gt); c.lineTo((x0 + x1) / 2, gb); c.stroke();
            const Imax = Math.max(...cols.map(q => q[3])) || 1, lc = p.white ? '#e2e8f0' : rgba(wlRGB(p.lam));
            c.strokeStyle = lc; c.lineWidth = 2; c.beginPath();
            cols.forEach((q, i) => { const y = gb - (q[3] / Imax) * (gb - gt - 8); i ? c.lineTo(x0 + i, y) : c.moveTo(x0 + i, y); }); c.stroke();
            if (p.mode === 'duas' && !p.white) { /* envelope da fenda única */
                c.strokeStyle = 'rgba(148,163,184,.55)'; c.setLineDash([4, 4]); c.lineWidth = 1.2; c.beginPath();
                for (let px = x0; px < x1; px += 2) { const y = gb - sinc2(Math.PI * p.a * sOf(yOf(px)) / (p.lam * 1e-9)) * (gb - gt - 8); px === x0 ? c.moveTo(px, y) : c.lineTo(px, y); } c.stroke(); c.setLineDash([]);
                label(c, 'tracejado: o que uma fenda sozinha daria', x1 - 4, gt + 10, '#94a3b8', F(600, 9), 'right');
            }
            label(c, 'quantidade de luz', x0 + 4, gt + 10, '#cbd5e1', F(700, 10));
            const unit = p.mode === 'rede' ? 'cm' : 'mm', uf = p.mode === 'rede' ? 100 : 1000;
            [-1, -0.5, 0, 0.5, 1].forEach(k => { const px = (x0 + x1) / 2 + k * (x1 - x0) / 2; label(c, nf(k * Y * uf, 0) + (k === 1 ? ' ' + unit : ''), clamp(px, x0 + 14, x1 - 20), gb + 12, '#64748b', F(500, 9, true), 'center'); });
            if (p.mode === 'rede' && !p.white) { const d = 1e-3 / p.n; for (let m = -3; m <= 3; m++) { const s = m * p.lam * 1e-9 / d; if (Math.abs(s) >= 1) continue; const y = L * Math.tan(Math.asin(s)); if (Math.abs(y) > Y) continue; const px = (x0 + x1) / 2 + y / Y * (x1 - x0) / 2; label(c, 'm=' + m, px, bt + bh + 9, '#fde68a', F(700, 9), 'center'); } }
            readout(p);
        }
        function readout(p) {
            S('lv').textContent = p.white ? 'branca' : p.lam + ' nm'; S('lv').style.color = p.white ? '' : rgba(wlRGB(p.lam));
            S('av').textContent = nf(p.a * 1e6) + ' µm'; S('dv').textContent = nf(p.d * 1e3, 2) + ' mm'; S('nv').textContent = p.n;
            S('abox').hidden = p.mode === 'rede'; S('dbox').hidden = p.mode !== 'duas'; S('nbox').hidden = p.mode !== 'rede';
            const lam = p.lam * 1e-9; let h = '';
            if (p.mode === 'uma') h = cell('O que se vê', 'uma faixa central larga e faixas laterais fracas', true) + cell('Largura da faixa central', p.num ? nf(2 * lam * L / p.a * 1000, 1) + ' mm (2λL/a)' : 'fenda mais estreita → faixa mais larga', true);
            else if (p.mode === 'duas') h = cell('O que se vê', 'franjas claras e escuras igualmente espaçadas', true) + cell('Distância entre franjas', p.num ? nf(lam * L / p.d * 1000, 2) + ' mm (λL/d)' : 'fendas mais próximas → franjas mais afastadas', true);
            else { const d = 1e-3 / p.n, s1 = lam / d; h = cell('O que se vê', 'pontos brilhantes e finos (ordens) bem separados', true) + cell('Ângulo da 1ª ordem', p.num ? (s1 < 1 ? nf(Math.asin(s1) / D2R, 1) + '° (d·sen θ = mλ)' : 'não existe') : 'mais linhas por mm → ordens mais abertas', true); }
            S('out').innerHTML = h + (p.white ? cell('Luz branca', p.mode === 'rede' ? 'cada ordem se abre num espectro: o vermelho desvia mais' : 'o centro fica branco e as franjas laterais ganham bordas coloridas', true) : '');
        }
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', draw));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        draw();
        return () => draw();
    }

    /* =====================================================================
       6. POLARIZAÇÃO (filtros polarizadores, lei de Malus e ângulo de Brewster)
       ===================================================================== */
    function initPolarizacao(root) {
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="lab-stage tall"><canvas id="po-cv" aria-label="Luz atravessando filtros polarizadores"></canvas></div>' +
              '<div class="lab-side">' +
                seg('po-mode', [['filtros', 'filtros'], ['reflexo', 'reflexo e óculos']], 'filtros') +
                '<div id="po-fbox">' +
                  '<div class="ctl"><label>Ângulo do último filtro <output id="po-bv"></output></label><input type="range" id="po-b" min="0" max="180" step="1" value="90"></div>' +
                  '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="po-mid"> filtro do meio</label></div>' +
                  '<div class="ctl" id="po-mbox" hidden><label>Ângulo do filtro do meio <output id="po-mv"></output></label><input type="range" id="po-m" min="0" max="180" step="1" value="45"></div>' +
                '</div>' +
                '<div id="po-rbox" hidden>' +
                  '<div class="ctl"><label>Ângulo de incidência <output id="po-iv"></output></label><input type="range" id="po-i" min="0" max="89" step="0.5" value="56"></div>' +
                  '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="po-sun" checked> óculos polarizados</label></div>' +
                '</div>' +
                '<div class="ctl seg" style="font-size:.84rem"><label><input type="checkbox" id="po-num"> mostrar números</label></div>' +
                '<div class="readout" id="po-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Leitura.</strong> Luz é uma onda transversal: o campo elétrico vibra de lado, perpendicular ao caminho. Na luz comum essa direção muda o tempo todo; um filtro polarizador só deixa passar a vibração alinhada com o seu eixo (as listras desenhadas no disco).</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Cruze dois filtros a 90°: escuro. Agora ligue o filtro do meio a 45°: volta a passar luz, embora você tenha <em>acrescentado</em> um filtro. No modo reflexo, procure o ângulo em que os óculos apagam o brilho da superfície.</div>' +
            '</div>';
        const S = k => $('#po-' + k, root), cv = S('cv');
        const P = () => ({ mode: radio(root, 'po-mode'), b: +S('b').value, mid: S('mid').checked, m: +S('m').value, i: +S('i').value, sun: S('sun').checked, num: S('num').checked });
        let t = 0;
        const anim = animator(cv, dt => { if (!(dt > 1e-4)) return; t += dt; draw(); });
        function stages(p) { /* ângulos (a partir da vertical) e intensidades após cada filtro */
            const ang = [0].concat(p.mid ? [p.m] : []).concat([p.b]), I = [0.5]; let prev = 0;
            for (let k = 1; k < ang.length; k++) { I.push(I[k - 1] * Math.pow(Math.cos((ang[k] - prev) * D2R), 2)); prev = ang[k]; }
            return { ang, I };
        }
        function fresnel(iDeg, n) {
            const ti = iDeg * D2R, st = Math.sin(ti) / n, tt = Math.asin(st), ci = Math.cos(ti), ct = Math.cos(tt);
            const rs = (ci - n * ct) / (ci + n * ct), rp = (n * ci - ct) / (n * ci + ct);
            return { Rs: rs * rs, Rp: rp * rp };
        }
        function draw() {
            const gg = canvas2d(cv, '#04060d'); if (!gg) return;
            const { c, W, H } = gg, p = P();
            if (p.mode === 'filtros') drawFiltros(c, W, H, p); else drawReflexo(c, W, H, p);
            readout(p);
        }
        function drawFiltros(c, W, H, p) {
            const cy = H * 0.46, A = Math.min(H * 0.2, 60), R = A * 1.25, st = stages(p), n = st.ang.length;
            const proj = (x, u, v) => [x + v * 0.45, cy - u - v * 0.32];
            const xs = st.ang.map((_, k) => W * (0.22 + 0.62 * (k + 0.5) / n)), xS = 26, xE = W - 18;
            c.strokeStyle = 'rgba(148,163,184,.25)'; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(xS, cy); c.lineTo(xE, cy); c.stroke(); c.setLineDash([]);
            /* fonte */
            c.fillStyle = '#fde68a'; c.beginPath(); c.arc(xS, cy, 9, 0, TAU); c.fill(); label(c, 'lâmpada', xS, cy + R + 14, '#fde68a', F(700, 10), 'center');
            const wave = (xa, xb, ang, amp, col) => {
                if (amp < 0.01) return; const ca = Math.cos(ang * D2R), sa = Math.sin(ang * D2R), k = TAU / 46;
                c.strokeStyle = col; c.lineWidth = 2; c.beginPath();
                for (let x = xa; x <= xb; x += 2) { const e = amp * A * Math.cos(k * x - 7 * t), q = proj(x, e * ca, e * sa); x === xa ? c.moveTo(q[0], q[1]) : c.lineTo(q[0], q[1]); } c.stroke();
            };
            /* luz não polarizada: várias direções sobrepostas */
            for (let j = 0; j < 6; j++) { const ang = (j * 30 + t * 40) % 180; c.globalAlpha = 0.45; wave(xS + 12, xs[0] - 4, ang, Math.sqrt(0.5) * 1.2, '#fde68a'); } c.globalAlpha = 1;
            for (let k = 0; k < n; k++) {
                const x = xs[k], ang = st.ang[k], ca = Math.cos(ang * D2R), sa = Math.sin(ang * D2R);
                /* disco do filtro com listras no eixo de transmissão */
                c.fillStyle = 'rgba(148,163,184,.13)'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.6; c.beginPath();
                for (let a = 0; a <= 64; a++) { const al = a / 64 * TAU, q = proj(x, R * Math.cos(al), R * Math.sin(al)); a ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.fill(); c.stroke();
                c.strokeStyle = 'rgba(203,213,225,.55)'; c.lineWidth = 1;
                for (let j = -4; j <= 4; j++) { const off = j * R / 5, h = Math.sqrt(Math.max(0, R * R - off * off)), pu = -sa, pv = ca; const q0 = proj(x, off * pu - h * ca, off * pv - h * sa), q1 = proj(x, off * pu + h * ca, off * pv + h * sa); c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(q1[0], q1[1]); c.stroke(); }
                label(c, (k === 0 ? '1º filtro' : k === n - 1 ? 'último' : 'meio') + (p.num ? ' · ' + ang + '°' : ''), x, cy + R + 14, '#cbd5e1', F(700, 10), 'center');
                const xb = k + 1 < n ? xs[k + 1] - 4 : xE, amp = Math.sqrt(st.I[k] * 2) * 0.85;
                wave(x + 4, xb, ang, amp, '#fde047');
            }
            /* tela final */
            const If = st.I[n - 1] / 0.5, gx = W - 40, gy = H * 0.8; c.fillStyle = 'rgba(253,224,71,' + (0.08 + 0.9 * If).toFixed(3) + ')'; c.fillRect(gx - 24, gy - 18, 48, 36); c.strokeStyle = '#64748b'; c.strokeRect(gx - 24, gy - 18, 48, 36);
            label(c, 'luz que sai', gx, gy + 30, '#94a3b8', F(600, 9), 'center');
            /* barras de intensidade */
            const bx = 16, bw = Math.min(W * 0.42, 220), by = H - 64; label(c, 'quanta luz resta após cada filtro', bx, by - 10, '#94a3b8', F(600, 9));
            st.I.forEach((v, k) => { const y = by + k * 15; c.fillStyle = 'rgba(148,163,184,.15)'; c.fillRect(bx, y, bw, 10); c.fillStyle = '#fde047'; c.fillRect(bx, y, bw * v, 10); if (p.num) label(c, nf(v * 100, 0) + '%', bx + bw + 6, y + 5, '#fde68a', F(700, 9, true)); });
        }
        function drawReflexo(c, W, H, p) {
            const nar = W < 560, SW = nar ? W : W * 0.64, SH = nar ? H * 0.56 : H, n = 1.5, fr = fresnel(p.i, n), sy = SH * 0.5, cx = SW * 0.5, L = Math.min(SW * 0.4, SH * 0.42), ti = p.i * D2R;
            c.fillStyle = 'rgba(56,189,248,.16)'; c.fillRect(0, sy, SW, SH - sy); label(c, 'vidro ou água (superfície lisa)', 10, sy + 16, '#7dd3fc', F(600, 10));
            c.strokeStyle = 'rgba(148,163,184,.4)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(cx, sy - L); c.lineTo(cx, sy + L * 0.6); c.stroke(); c.setLineDash([]);
            const ix = cx - L * Math.sin(ti), iy = sy - L * Math.cos(ti), rx = cx + L * Math.sin(ti), ry = iy;
            arrowPx(c, ix, iy, cx, sy, '#fde68a', 2.5); label(c, 'luz do sol (não polarizada)', ix, iy - 10, '#fde68a', F(600, 10), 'center');
            const Rtot = (fr.Rs + fr.Rp) / 2, pass = p.sun ? fr.Rp / 2 : Rtot; /* óculos com eixo vertical: barram a componente s (horizontal) */
            c.globalAlpha = clamp(0.25 + Rtot * 4, 0.25, 1); arrowPx(c, cx, sy, rx, ry, '#fde047', 2.5); c.globalAlpha = 1;
            /* marcas de polarização no raio refletido: pontos (s) e traços (p) */
            for (let k = 1; k <= 3; k++) { const u = k / 4, x = cx + (rx - cx) * u, y = sy + (ry - sy) * u; c.fillStyle = 'rgba(244,114,182,' + clamp(fr.Rs * 6, 0.15, 1) + ')'; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); const dx = Math.cos(ti), dy = Math.sin(ti); c.strokeStyle = 'rgba(52,211,153,' + clamp(fr.Rp * 6, 0, 1) + ')'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - dx * 8, y - dy * 8 * -1); c.lineTo(x + dx * 8, y + dy * 8 * -1); c.stroke(); }
            /* olho com óculos */
            const ex = Math.min(rx + 30, SW - 16), ey = Math.max(ry - 10, 30); c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(ex, ey, 12, 7, 0, 0, TAU); c.fill(); c.fillStyle = '#0f172a'; c.beginPath(); c.arc(ex, ey, 3.5, 0, TAU); c.fill();
            if (p.sun) { c.fillStyle = 'rgba(30,41,59,.75)'; c.strokeStyle = '#94a3b8'; c.beginPath(); c.ellipse(ex - 16, ey, 5, 13, 0, 0, TAU); c.fill(); c.stroke(); }
            const gl = clamp(pass / 0.1, 0, 1); label(c, gl < 0.08 ? 'sem brilho' : gl < 0.4 ? 'brilho fraco' : 'brilho forte', ex, ey - 22, gl < 0.08 ? '#34d399' : '#fde68a', F(800, 11), 'center');
            /* gráfico: reflexão das duas componentes */
            const GR = nar ? { x: 8, y: SH + 6, w: W - 16, h: H - SH - 46 } : { x: W * 0.66, y: 10, w: W * 0.34 - 10, h: H * 0.5 }, G = graphFrame(c, GR, 'ângulo (°)', 'quanto reflete', 90, 0, 1, { xstep: 15, xevery: 2, ystep: 0.2 });
            const ps = [], pp = []; for (let a = 0; a <= 89.5; a += 0.5) { const f = fresnel(a, n); ps.push([a, f.Rs]); pp.push([a, f.Rp]); }
            plotLine(c, G, ps, '#f472b6', 2); plotLine(c, G, pp, '#34d399', 2);
            c.strokeStyle = '#fde68a'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(G.X(p.i), G.y0); c.lineTo(G.X(p.i), G.y1); c.stroke(); c.setLineDash([]);
            label(c, '• vibração paralela à superfície', GR.x + 2, GR.y + GR.h + 14, '#f472b6', F(600, 9)); label(c, '— vibração no plano do raio', GR.x + 2, GR.y + GR.h + 28, '#34d399', F(600, 9));
            const B = Math.atan(n) / D2R; if (p.num) label(c, 'Brewster ≈ ' + nf(B, 1) + '°', G.X(B), G.y0 - 12, '#34d399', F(700, 9), 'center');
        }
        function readout(p) {
            S('fbox').hidden = p.mode !== 'filtros'; S('rbox').hidden = p.mode !== 'reflexo'; S('mbox').hidden = !p.mid;
            S('bv').textContent = p.b + '°'; S('mv').textContent = p.m + '°'; S('iv').textContent = nf(p.i, 1) + '°';
            if (p.mode === 'filtros') {
                const st = stages(p), If = st.I[st.I.length - 1];
                S('out').innerHTML = cell('Luz que atravessa tudo', If < 0.005 ? 'praticamente nenhuma' : p.num ? nf(If * 100, 1) + '% da luz da lâmpada' : If > 0.4 ? 'bastante' : 'um pouco', true) +
                    cell('Regra', p.num ? 'o 1º filtro deixa metade; cada filtro seguinte multiplica por cos²(diferença de ângulo) — lei de Malus' : 'quanto mais desalinhados dois filtros, menos luz passa', true);
            } else {
                const fr = fresnel(p.i, 1.5), B = Math.atan(1.5) / D2R;
                S('out').innerHTML = cell('Luz refletida', p.num ? nf((fr.Rs + fr.Rp) / 2 * 100, 1) + '% da luz que chega' : 'cresce muito perto do rasante', true) +
                    cell('Polarização do reflexo', Math.abs(p.i - B) < 2 ? 'quase toda paralela à superfície (ângulo de Brewster)' : 'parcial: mais vibração paralela à superfície', true) +
                    cell('Óculos polarizados', p.sun ? 'eixo vertical: barram a vibração horizontal do reflexo' : 'desligados', true);
            }
        }
        root.querySelectorAll('input').forEach(i => i.addEventListener(i.type === 'range' ? 'input' : 'change', () => { draw(); }));
        if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(cv);
        draw(); anim.start();
        return () => { draw(); anim.kick(); };
    }

    return { init: { cores: initCores, espelhos: initEspelhos, refracao: initRefracao, lentes: initLentes, fendas: initFendas, polarizacao: initPolarizacao } };
})();
