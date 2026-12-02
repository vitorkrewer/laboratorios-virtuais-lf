/* Físico-Química: simuladores Entalpia, Colisões, Equilíbrio, pH e Pilhas.
   Usa o kit compartilhado MATH.qk (quimica/lab-kit.js). */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';
    const K = MATH.qk, { clamp, F, nf, sci, pretty, label, ink, cell, slider, select, check, button, frame, animator, observe, graphFrame, plotLine } = K;
    const TAU = Math.PI * 2, FARADAY = 96485, R = 8.314;
    const mode = (root, n) => K.radio(root, n);
    const showIf = (root, map, m) => Object.keys(map).forEach(k => { root.querySelector(map[k]).hidden = k !== m; });

    /* =================== ENTALPIA =================== */
    /* ΔH em kJ para a equação como escrita (25 °C); barreira apenas ilustrativa */
    const RX = [
        { n: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O(l) · gás natural', dh: -890.3, ea: 1.0 },
        { n: '2 H₂ + O₂ → 2 H₂O(l) · hidrogênio', dh: -571.6, ea: 0.8 },
        { n: 'C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O(l) · etanol', dh: -1366.7, ea: 1.0 },
        { n: '2 H₂O₂ → 2 H₂O + O₂ · água oxigenada', dh: -196.0, ea: 0.55 },
        { n: 'N₂ + 3 H₂ → 2 NH₃ · amônia', dh: -92.2, ea: 1.2 },
        { n: '2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe · termita', dh: -851.5, ea: 1.3 },
        { n: 'CaCO₃ → CaO + CO₂ · forno de cal', dh: 178.3, ea: 1.1 },
        { n: 'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq) · bolsa fria', dh: 25.7, ea: 0.3 },
        { n: '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ · fotossíntese', dh: 2803, ea: 1.0 }
    ];
    const FUEL = [['H₂', 2.016, -285.8, null], ['CH₄', 16.04, -890.3, null], ['C₈H₁₈ (gasolina)', 114.23, -5471, 0.70], ['C₂H₅OH (etanol)', 46.07, -1366.7, 0.789], ['C₆H₁₂O₆ (glicose)', 180.16, -2803, null]];
    function initEntalpia(root) {
        const S = frame(root, 'en-',
            K.seg('en-mode', [['dia', 'diagrama de energia'], ['hess', 'lei de Hess'], ['fuel', 'combustíveis']], 'dia') +
            '<div id="en-a">' + select('en-rx', 'Reação', RX.map((r, i) => [i, r.n]), 0) + check('en-cat', 'com catalisador', false) + '</div>',
            [['Leitura.', 'O desnível entre reagentes e produtos é o ΔH (valores de referência a 25 °C). A altura da "montanha" é a energia de ativação: aqui ela é só ilustrativa, para mostrar que o catalisador a baixa sem mudar o ΔH.'],
             ['Lei de Hess.', 'O caminho direto C → CO e o caminho C → CO₂ ← CO chegam ao mesmo lugar: as variações de entalpia se somam. Combustíveis: compare por grama, por mol e por litro.']], true);
        const cv = S('cv');
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, m = mode(root, 'en-mode');
            S('a').hidden = m !== 'dia';
            if (m === 'dia') {
                const r = RX[+S('rx').value], cat = S('cat').checked;
                const top = 50, bot = H - 60, span = Math.max(Math.abs(r.dh), 300);
                const scale = (bot - top) * 0.55 / span;
                const yR = r.dh < 0 ? top + (bot - top) * 0.35 : bot - (bot - top) * 0.15, yP = yR - r.dh * scale;
                const peak = Math.min(yR, yP) - (bot - top) * 0.32 * r.ea, peakC = Math.min(yR, yP) - (bot - top) * 0.32 * r.ea * 0.45;
                const x0 = 60, x1 = W - 40, xm = (x0 + x1) / 2;
                function path(pk, col, dash) {
                    c.strokeStyle = col; c.lineWidth = 3; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x0, yR); c.lineTo(x0 + 70, yR);
                    c.bezierCurveTo(xm - 90, yR, xm - 70, pk, xm, pk); c.bezierCurveTo(xm + 70, pk, xm + 90, yP, x1 - 70, yP); c.lineTo(x1, yP); c.stroke(); c.setLineDash([]);
                }
                path(peak, '#94a3b8', cat ? [6, 6] : null); if (cat) path(peakC, '#34d399');
                label(c, 'reagentes', x0, yR - 12, '#cbd5e1', F(700, 12)); label(c, 'produtos', x1, yP - 12, '#cbd5e1', F(700, 12), 'right');
                c.strokeStyle = r.dh < 0 ? '#f87171' : '#60a5fa'; K.arrowPx(c, x1 - 30, yR, x1 - 30, yP, r.dh < 0 ? '#f87171' : '#60a5fa', 2.5);
                c.setLineDash([3, 4]); c.strokeStyle = 'rgba(148,163,184,.4)'; c.beginPath(); c.moveTo(x0 + 70, yR); c.lineTo(x1 - 20, yR); c.stroke(); c.setLineDash([]);
                label(c, 'ΔH = ' + (r.dh > 0 ? '+' : '') + nf(r.dh, 1) + ' kJ', x1 - 38, (yR + yP) / 2, r.dh < 0 ? '#f87171' : '#60a5fa', F(800, 13), 'right');
                K.arrowPx(c, xm - 120, yR, xm - 120, (cat ? peakC : peak) + 4, '#facc15', 1.8); label(c, 'Eₐ' + (cat ? ' (com catalisador)' : ''), xm - 114, ((cat ? peakC : peak) + yR) / 2, '#facc15', F(700, 12));
                label(c, 'energia', 14, top - 20, '#64748b', F(600, 11)); label(c, 'caminho da reação →', W / 2, H - 22, '#64748b', F(600, 11), 'center');
                label(c, r.n, W / 2, 22, '#e2e8f0', F(700, 14), 'center');
                S('out').innerHTML = cell('ΔH', (r.dh > 0 ? '+' : '') + nf(r.dh, 1) + ' kJ') + cell('Tipo', r.dh < 0 ? '<span style="color:#f87171">exotérmica: libera calor</span>' : '<span style="color:#60a5fa">endotérmica: absorve calor</span>') +
                    cell('Catalisador', cat ? 'montanha mais baixa: mais rápida; ΔH igual' : 'sem catalisador', true);
            } else if (m === 'hess') {
                const lv = { C: 0, CO: -110.5, CO2: -393.5 }, top = 60, bot = H - 50, sc = (bot - top) / 420, Y = v => top - v * sc;
                const L = [[W * 0.15, 'C(grafite) + O₂', lv.C], [W * 0.5, 'CO + ½ O₂', lv.CO], [W * 0.82, 'CO₂', lv.CO2]];
                L.forEach(([x, t, v]) => { c.strokeStyle = '#e2e8f0'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 70, Y(v)); c.lineTo(x + 70, Y(v)); c.stroke(); label(c, t, x, Y(v) - 12, '#e2e8f0', F(700, 12), 'center'); label(c, nf(v, 1) + ' kJ', x, Y(v) + 14, '#64748b', F(600, 11, true), 'center'); });
                K.arrowPx(c, L[0][0] + 20, Y(0) + 4, L[1][0] - 20, Y(lv.CO) - 4, '#facc15', 2.5); label(c, 'ΔH = −110,5 (não dá para medir direto)', (L[0][0] + L[1][0]) / 2, (Y(0) + Y(lv.CO)) / 2 - 16, '#facc15', F(700, 11), 'center');
                K.arrowPx(c, L[0][0], Y(0) + 26, L[2][0] - 40, Y(lv.CO2) - 4, '#34d399', 2.5); label(c, 'ΔH₁ = −393,5 (medido)', (L[0][0] + L[2][0]) / 2 - 40, (Y(0) + Y(lv.CO2)) / 2 + 28, '#34d399', F(700, 11), 'center');
                K.arrowPx(c, L[1][0] + 20, Y(lv.CO) + 4, L[2][0] - 10, Y(lv.CO2) - 6, '#60a5fa', 2.5); label(c, 'ΔH₂ = −283,0 (medido)', (L[1][0] + L[2][0]) / 2 + 30, (Y(lv.CO) + Y(lv.CO2)) / 2 - 14, '#60a5fa', F(700, 11), 'center');
                S('out').innerHTML = cell('Caminho direto', 'C + ½ O₂ → CO', true) + cell('Pela lei de Hess', 'ΔH = ΔH₁ − ΔH₂ = −393,5 − (−283,0) = −110,5 kJ', true);
            } else {
                const rows = FUEL.map(f => ({ n: f[0], kJg: -f[2] / f[1], kJmol: -f[2], kJL: f[3] ? -f[2] / f[1] * f[3] * 1000 / 1000 : null }));
                const mx = Math.max(...rows.map(r => r.kJg)), bx = 170, bw = W - bx - 70, rh = (H - 80) / rows.length;
                label(c, 'Energia liberada na combustão completa (água líquida no fim), por grama', 16, 24, '#e2e8f0', F(700, 13));
                rows.forEach((r, i) => { const y = 50 + i * rh; label(c, r.n, bx - 10, y + rh * 0.35, '#cbd5e1', F(700, 12), 'right'); c.fillStyle = ['#38bdf8', '#34d399', '#f97316', '#a78bfa', '#facc15'][i]; c.fillRect(bx, y + rh * 0.15, bw * r.kJg / mx, rh * 0.4); label(c, nf(r.kJg, 1) + ' kJ/g', bx + bw * r.kJg / mx + 6, y + rh * 0.35, '#e2e8f0', F(700, 11, true)); label(c, nf(r.kJmol, 0) + ' kJ/mol' + (r.kJL ? ' · ' + nf(r.kJL, 1) + ' MJ/L' : ''), bx, y + rh * 0.72, '#64748b', F(500, 10, true)); });
                S('out').innerHTML = cell('Por grama', 'hidrogênio ' + nf(rows[0].kJg, 0) + ' kJ/g, o maior') + cell('Por litro', 'gasolina ' + nf(rows[2].kJL, 1) + ' · etanol ' + nf(rows[3].kJL, 1) + ' MJ/L') +
                    cell('Etanol ÷ gasolina, por litro', nf(rows[3].kJL / rows[2].kJL * 100, 0) + '%', true);
            }
        }
        root.addEventListener('input', draw); root.addEventListener('change', draw);
        observe(cv, draw);
        return draw;
    }

    /* =================== COLISÕES E CINÉTICA =================== */
    function initColisoes(root) {
        const S = frame(root, 'co-',
            K.seg('co-mode', [['part', 'partículas'], ['curv', 'curvas e meia-vida']], 'part') +
            '<div id="co-a">' + slider('co-t', 'Temperatura (K)', 200, 700, 10, 300) + slider('co-n', 'Partículas de A e de B (cada)', 10, 80, 5, 50) +
            check('co-cat', 'catalisador (barreira pela metade)', false) + '<div style="display:flex;gap:6px">' + button('co-go', 'fa-rotate-left', 'Recomeçar') + '</div></div>' +
            '<div id="co-b" hidden>' + select('co-o', 'Ordem da reação', [[0, 'ordem zero'], [1, 'primeira ordem'], [2, 'segunda ordem']], 1) +
            slider('co-k', 'k a 25 °C (unidades por hora)', 0.05, 1, 0.01, 0.12) + slider('co-T', 'Temperatura (°C)', 0, 60, 1, 25) + slider('co-ea', 'Energia de ativação (kJ/mol)', 10, 120, 1, 53) + '</div>',
            [['Leitura.', 'A (azul) e B (vermelha) só reagem se colidem com energia relativa acima da barreira; então viram C (verde). As velocidades seguem a distribuição de Maxwell-Boltzmann da temperatura escolhida. O gráfico conta as partículas de A ao longo do tempo.'],
             ['Curvas.', 'No modo curvas, a concentração de A parte de 1 mol/L. Na primeira ordem, cada meia-vida dura o mesmo tempo; na ordem zero, a queda é reta; na segunda, as meias-vidas ficam cada vez mais longas. A temperatura muda k pela equação de Arrhenius.']], true);
        const cv = S('cv'); let st = null;
        const P = () => ({ T: +S('t').value, n: +S('n').value, cat: S('cat').checked });
        function reset() {
            const r = cv.getBoundingClientRect(), W = r.width, H = r.height; if (!W) { st = null; return; }
            const p = P(), rnd = K.rng(11), box = { x0: 10, y0: 10, x1: W - 10, y1: H * 0.6 }, s0 = 60;
            const parts = []; for (let i = 0; i < 2 * p.n; i++) { const sg = s0 * Math.sqrt(p.T / 300); parts.push({ t: i % 2, x: box.x0 + 10 + rnd() * (box.x1 - box.x0 - 20), y: box.y0 + 10 + rnd() * (box.y1 - box.y0 - 20), vx: K.gauss(rnd) * sg, vy: K.gauss(rnd) * sg }); }
            st = { box, parts, s0, t: 0, hist: [[0, p.n]], col: 0, eff: 0, T: p.T, W, H };
        }
        function rescaleT(T) { if (!st || st.T === T) return; const f = Math.sqrt(T / st.T); st.parts.forEach(q => { q.vx *= f; q.vy *= f; }); st.T = T; }
        function step(dt) {
            if (!st) return; const p = P(); rescaleT(p.T); const b = st.box, rr = 5, Eth = (p.cat ? 1.5 : 3) * 4 * st.s0 * st.s0;
            const n = 2, h = Math.min(dt, 0.05) / n;
            for (let s = 0; s < n; s++) {
                st.parts.forEach(q => { q.x += q.vx * h; q.y += q.vy * h; if (q.x < b.x0 + rr) { q.x = b.x0 + rr; q.vx = Math.abs(q.vx); } if (q.x > b.x1 - rr) { q.x = b.x1 - rr; q.vx = -Math.abs(q.vx); } if (q.y < b.y0 + rr) { q.y = b.y0 + rr; q.vy = Math.abs(q.vy); } if (q.y > b.y1 - rr) { q.y = b.y1 - rr; q.vy = -Math.abs(q.vy); } });
                const A = st.parts.filter(q => q.t === 0), B = st.parts.filter(q => q.t === 1);
                A.forEach(a => { if (a.t !== 0) return; for (const bb of B) { if (bb.t !== 1) continue; const dx = bb.x - a.x, dy = bb.y - a.y, d2 = dx * dx + dy * dy; if (d2 > (2 * rr) ** 2) continue; const dvx = bb.vx - a.vx, dvy = bb.vy - a.vy, dot = dx * dvx + dy * dvy; if (dot >= 0) continue;
                    st.col++; const v2 = dvx * dvx + dvy * dvy;
                    if (v2 > Eth) { st.eff++; a.t = 2; a.vx = (a.vx + bb.vx) / 2; a.vy = (a.vy + bb.vy) / 2; bb.t = 3; break; }
                    const d = Math.sqrt(d2) || 1, nx = dx / d, ny = dy / d, pj = dvx * nx + dvy * ny; a.vx += pj * nx; a.vy += pj * ny; bb.vx -= pj * nx; bb.vy -= pj * ny; break; } });
                st.parts = st.parts.filter(q => q.t !== 3);
            }
            st.t += Math.min(dt, 0.05); const nA = st.parts.filter(q => q.t === 0).length;
            if (st.t - st.hist[st.hist.length - 1][0] > 0.2) st.hist.push([st.t, nA]);
        }
        function drawPart(c, W, H) {
            if (!st || Math.abs(st.W - W) > 2) reset(); if (!st) return; const p = P(), b = st.box;
            c.strokeStyle = 'rgba(148,163,184,.3)'; c.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
            st.parts.forEach(q => { c.fillStyle = ['#60a5fa', '#f87171', '#34d399'][q.t]; c.beginPath(); c.arc(q.x, q.y, q.t === 2 ? 6.5 : 5, 0, TAU); c.fill(); });
            const Rg = { x: 6, y: b.y1 + 10, w: W - 12, h: H - b.y1 - 16 }, tmax = Math.max(20, Math.ceil(st.t / 10) * 10);
            const g = graphFrame(c, Rg, 'tempo (s)', 'partículas de A', 0, tmax, 0, p.n, { xstep: tmax / 5, xd: 0, ystep: p.n / 4, yd: 0 });
            plotLine(c, g, st.hist, '#60a5fa', 2.2);
            const nA = st.parts.filter(q => q.t === 0).length, frac = st.col ? st.eff / st.col : 0;
            S('tv').textContent = p.T + ' K'; S('nv').textContent = p.n;
            S('out').innerHTML = cell('A restantes', nA + ' de ' + p.n) + cell('Produto C', String(p.n - nA)) + cell('Colisões A–B', String(st.col)) + cell('Eficazes', st.eff + ' (' + nf(frac * 100, 1) + '%)') +
                cell('Fração esperada com energia suficiente', nf(Math.exp(-(p.cat ? 1.5 : 3) * 300 / p.T) * 100, 1) + '% (modelo: e^(−Eₐ/RT))', true);
        }
        function drawCurv(c, W, H) {
            const o = +S('o').value, k25 = +S('k').value, Tc = +S('T').value, Ea = +S('ea').value * 1000;
            S('kv').textContent = nf(k25, 2); S('Tv').textContent = Tc + ' °C'; S('eav').textContent = nf(Ea / 1000, 0);
            const k = k25 * Math.exp(Ea / R * (1 / 298.15 - 1 / (Tc + 273.15)));
            const A0 = 1, tHalf = o === 0 ? A0 / (2 * k) : o === 1 ? Math.LN2 / k : 1 / (k * A0);
            const tmax = Math.min(400, Math.max(5, tHalf * (o === 2 ? 8 : 4.5)));
            const f = t => o === 0 ? Math.max(0, A0 - k * t) : o === 1 ? A0 * Math.exp(-k * t) : A0 / (1 + k * A0 * t);
            const g = graphFrame(c, { x: 6, y: 6, w: W - 12, h: H - 12 }, 'tempo (h)', '[A] (mol/L)', 0, tmax, 0, 1, { xstep: tmax / 5, xd: tmax < 10 ? 1 : 0, ystep: 0.25, yd: 2 });
            const pts = []; for (let i = 0; i <= 300; i++) { const t = tmax * i / 300; pts.push([t, f(t)]); } plotLine(c, g, pts, '#38bdf8', 2.6);
            let t = 0, lvl = 1, hs = [];
            for (let i = 0; i < 5; i++) { lvl /= 2; const th = o === 0 ? (A0 - lvl) / k : o === 1 ? Math.log(A0 / lvl) / k : (1 / lvl - 1 / A0) / k; if (th > tmax) break; hs.push(th - t); t = th;
                c.strokeStyle = 'rgba(250,204,21,.6)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(g.X(th), g.y0); c.lineTo(g.X(th), g.Y(lvl)); c.lineTo(g.x0, g.Y(lvl)); c.stroke(); c.setLineDash([]);
                label(c, '1/' + Math.pow(2, i + 1), g.X(th) + 4, g.Y(lvl) - 8, '#facc15', F(700, 10)); }
            S('out').innerHTML = cell('k na temperatura escolhida', nf(k, 3) + (o === 0 ? ' mol/(L·h)' : o === 1 ? ' por hora' : ' L/(mol·h)')) + cell('k(T) ÷ k(25 °C)', nf(k / k25, 2)) +
                cell('Primeira meia-vida', nf(tHalf, 2) + ' h') + cell('Meias-vidas seguintes', hs.slice(1, 4).map(x => nf(x, 2)).join(' · ') + ' h' + (o === 1 ? ' (constantes)' : o === 2 ? ' (crescentes)' : ' (decrescentes)'), true);
        }
        function draw() { const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const m = mode(root, 'co-mode'); S('a').hidden = m !== 'part'; S('b').hidden = m !== 'curv'; if (m === 'part') drawPart(gg.c, gg.W, gg.H); else drawCurv(gg.c, gg.W, gg.H); }
        const anim = animator(cv, dt => { if (mode(root, 'co-mode') === 'part') { step(dt); draw(); } });
        S('go').addEventListener('click', () => { reset(); draw(); }); S('n').addEventListener('change', () => { reset(); draw(); });
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); }); root.addEventListener('change', e => { if (e.target.name === 'co-mode') { draw(); anim.kick(); } });
        observe(cv, () => { st = null; draw(); }); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =================== EQUILÍBRIO =================== */
    function initEquilibrio(root) {
        const S = frame(root, 'eq-',
            slider('eq-t', 'Temperatura (K)', 260, 420, 5, 330) + slider('eq-v', 'Volume do recipiente (%)', 40, 100, 5, 100) +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + button('eq-add', 'fa-plus', '+ 10 N₂O₄') + button('eq-add2', 'fa-plus', '+ 20 NO₂') + button('eq-rem', 'fa-minus', '− 10 NO₂') + button('eq-z', 'fa-rotate-left', 'Recomeçar') + '</div>',
            [['Leitura.', 'N₂O₄ (incolor, partícula dupla) ⇌ 2 NO₂ (castanho). A dissociação é endotérmica; duas moléculas de NO₂ que colidem podem se unir de novo. A cor do fundo acompanha a quantidade de NO₂. Q é calculado com as contagens por área; K é a média de Q nos últimos segundos.'],
             ['Experimente.', 'Espere o gráfico estabilizar. Aqueça: mais NO₂, mais castanho. Reduza o volume: o lado com menos partículas (N₂O₄) é favorecido. Acrescente ou retire NO₂ e veja o sistema reagir até um novo equilíbrio, com K igual.']], true);
        const cv = S('cv'); let st = null;
        function reset() {
            const r = cv.getBoundingClientRect(), W = r.width, H = r.height; if (!W) { st = null; return; }
            const rnd = K.rng(5), parts = [];
            for (let i = 0; i < 50; i++) parts.push(mk(2, 20 + rnd() * (W - 40), 20 + rnd() * (H * 0.55 - 40), rnd));
            st = { parts, t: 0, hist: [], Qh: [], W, H, rnd, T: +S('t').value };
        }
        function mk(t, x, y, rnd, T) { const sg = 70 * Math.sqrt((T || +S('t').value) / 300) / Math.sqrt(t); return { t, x, y, vx: K.gauss(rnd) * sg, vy: K.gauss(rnd) * sg }; }
        const box = () => { const f = Math.sqrt(+S('v').value / 100); return { x0: 10, y0: 10, x1: 10 + (st.W - 20) * f, y1: 10 + (st.H * 0.56 - 10) * f }; };
        function step(dt) {
            if (!st) return; dt = Math.min(dt, 0.05); const T = +S('t').value, b = box();
            if (T !== st.T) { const f = Math.sqrt(T / st.T); st.parts.forEach(q => { q.vx *= f; q.vy *= f; }); st.T = T; }
            const kd = 0.25 * Math.exp(9 * (1 - 300 / T)), pa = 0.6, rr = 5;
            st.parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; if (q.x < b.x0 + rr) { q.x = b.x0 + rr; q.vx = Math.abs(q.vx); } if (q.x > b.x1 - rr) { q.x = b.x1 - rr; q.vx = -Math.abs(q.vx); } if (q.y < b.y0 + rr) { q.y = b.y0 + rr; q.vy = Math.abs(q.vy); } if (q.y > b.y1 - rr) { q.y = b.y1 - rr; q.vy = -Math.abs(q.vy); } });
            const add = [];
            st.parts.forEach(q => { if (q.t === 2 && st.rnd() < kd * dt) { q.t = 0; const a = mk(1, q.x - 3, q.y, st.rnd, T), c2 = mk(1, q.x + 3, q.y, st.rnd, T); c2.vx = -a.vx + q.vx * 2; c2.vy = -a.vy + q.vy * 2; add.push(a, c2); } });
            st.parts = st.parts.filter(q => q.t !== 0).concat(add);
            const N = st.parts.filter(q => q.t === 1);
            for (let i = 0; i < N.length; i++) { const a = N[i]; if (a.t !== 1) continue; for (let j = i + 1; j < N.length; j++) { const c2 = N[j]; if (c2.t !== 1) continue; const dx = c2.x - a.x, dy = c2.y - a.y; if (dx * dx + dy * dy > (2 * rr) ** 2) continue; const dot = dx * (c2.vx - a.vx) + dy * (c2.vy - a.vy); if (dot >= 0) continue;
                if (st.rnd() < pa) { a.t = 2; a.vx = (a.vx + c2.vx) / 2; a.vy = (a.vy + c2.vy) / 2; c2.t = 0; break; }
                const d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d, pj = (c2.vx - a.vx) * nx + (c2.vy - a.vy) * ny; a.vx += pj * nx; a.vy += pj * ny; c2.vx -= pj * nx; c2.vy -= pj * ny; break; } }
            st.parts = st.parts.filter(q => q.t !== 0);
            st.t += dt;
            const n1 = st.parts.filter(q => q.t === 1).length, n2 = st.parts.filter(q => q.t === 2).length, area = (b.x1 - b.x0) * (b.y1 - b.y0) / 10000;
            if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] > 0.25) { st.hist.push([st.t, n1, n2]); if (st.hist.length > 400) st.hist.shift(); if (n2) { st.Qh.push([st.t, (n1 / area) ** 2 / (n2 / area)]); } st.Qh = st.Qh.filter(q => q[0] > st.t - 8); }
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg;
            if (!st || Math.abs(st.W - W) > 2) reset(); if (!st) return; const b = box();
            const n1 = st.parts.filter(q => q.t === 1).length, n2 = st.parts.filter(q => q.t === 2).length, frac = n1 / Math.max(1, n1 + 2 * n2);
            c.fillStyle = 'rgba(180,83,9,' + (0.08 + 0.55 * frac) + ')'; c.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
            c.strokeStyle = 'rgba(203,213,225,.6)'; c.lineWidth = 2; c.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
            st.parts.forEach(q => { if (q.t === 2) { c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(q.x - 3.5, q.y, 5, 0, TAU); c.arc(q.x + 3.5, q.y, 5, 0, TAU); c.fill(); } else { c.fillStyle = '#d97706'; c.beginPath(); c.arc(q.x, q.y, 5, 0, TAU); c.fill(); } });
            const Rg = { x: 6, y: H * 0.6, w: W - 12, h: H * 0.4 - 6 }, t1 = st.hist.length ? st.hist[st.hist.length - 1][0] : 0, t0 = Math.max(0, t1 - 60);
            const ymax = Math.max(60, ...st.hist.map(h => Math.max(h[1], h[2])));
            const g = graphFrame(c, Rg, 'tempo (s)', 'quantidade de moléculas', t0, Math.max(t0 + 60, t1), 0, Math.ceil(ymax / 20) * 20, { xstep: 10, xd: 0, ystep: Math.ceil(ymax / 20) * 5, yd: 0 });
            plotLine(c, g, st.hist.filter(h => h[0] >= t0).map(h => [h[0], h[1]]), '#d97706', 2.2); plotLine(c, g, st.hist.filter(h => h[0] >= t0).map(h => [h[0], h[2]]), '#e2e8f0', 2.2);
            label(c, '— NO₂', g.x1 - 110, g.y1 + 6, '#d97706', F(700, 11)); label(c, '— N₂O₄', g.x1 - 54, g.y1 + 6, '#e2e8f0', F(700, 11));
            const area = (b.x1 - b.x0) * (b.y1 - b.y0) / 10000, Q = n2 ? (n1 / area) ** 2 / (n2 / area) : Infinity, Kav = st.Qh.length ? st.Qh.reduce((s, q) => s + q[1], 0) / st.Qh.length : NaN;
            S('tv').textContent = S('t').value + ' K'; S('vv').textContent = S('v').value + '%';
            S('out').innerHTML = cell('NO₂ (castanho)', String(n1)) + cell('N₂O₄ (incolor)', String(n2)) +
                cell('Q agora = [NO₂]² / [N₂O₄]', Number.isFinite(Q) ? nf(Q, 2) : '—') + cell('K (média dos últimos 8 s)', Number.isFinite(Kav) ? nf(Kav, 2) : '—') +
                cell('Átomos conservados', 'N₂O₄ + ½ NO₂ = ' + nf(n2 + n1 / 2, 1) + ' unidades', true);
        }
        const anim = animator(cv, dt => { step(dt); draw(); });
        const add = (t, k) => { if (!st) return; const b = box(); for (let i = 0; i < k; i++) st.parts.push(mk(t, b.x0 + 10 + st.rnd() * (b.x1 - b.x0 - 20), b.y0 + 10 + st.rnd() * (b.y1 - b.y0 - 20), st.rnd)); };
        S('add').addEventListener('click', () => add(2, 10)); S('add2').addEventListener('click', () => add(1, 20));
        S('rem').addEventListener('click', () => { if (!st) return; let k = 10; st.parts = st.parts.filter(q => !(q.t === 1 && k-- > 0)); });
        S('z').addEventListener('click', () => { reset(); });
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); });
        observe(cv, () => { st = null; draw(); }); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =================== pH =================== */
    const SUBS = {
        agua: { n: 'água pura', sys: () => ({}) },
        hcl: { n: 'ácido clorídrico (forte)', sys: C => ({ Ca: C }) },
        acet: { n: 'ácido acético (vinagre), pKa 4,76', sys: C => ({ weak: [{ kind: 'acid', C, pKa: 4.76 }] }), pKa: 4.76 },
        form: { n: 'ácido fórmico, pKa 3,75', sys: C => ({ weak: [{ kind: 'acid', C, pKa: 3.75 }] }), pKa: 3.75 },
        hocl: { n: 'ácido hipocloroso (cloro na água), pKa 7,5', sys: C => ({ weak: [{ kind: 'acid', C, pKa: 7.5 }] }), pKa: 7.5 },
        naoh: { n: 'hidróxido de sódio (forte)', sys: C => ({ Cb: C }) },
        nh3: { n: 'amônia (base fraca)', sys: C => ({ weak: [{ kind: 'base', C, pKa: 9.25 }] }), pKa: 9.25 },
        naac: { n: 'acetato de sódio (sal)', sys: C => ({ weak: [{ kind: 'acid', C, pKa: 4.76, salt: C }] }), pKa: 4.76 },
        nh4cl: { n: 'cloreto de amônio (sal)', sys: C => ({ weak: [{ kind: 'base', C, pKa: 9.25, saltNeg: C }] }), pKa: 9.25 },
        aas: { n: 'ácido acetilsalicílico, pKa 3,5', sys: C => ({ weak: [{ kind: 'acid', C, pKa: 3.5 }] }), pKa: 3.5 }
    };
    function initPH(root) {
        const S = frame(root, 'ph-',
            K.seg('ph-mode', [['sol', 'soluções'], ['tamp', 'tampão'], ['frac', 'fração ionizada'], ['sang', 'sangue']], 'sol') +
            '<div id="ph-a">' + select('ph-s', 'Substância', Object.keys(SUBS).map(k => [k, SUBS[k].n]), 'acet') + slider('ph-cc', 'Concentração (log₁₀ mol/L)', -6, 0, 0.1, -1) + '</div>' +
            '<div id="ph-b" hidden>' + slider('ph-ha', 'Ácido acético (mol/L)', 0, 0.5, 0.01, 0.1) + slider('ph-a2', 'Acetato de sódio (mol/L)', 0, 0.5, 0.01, 0.1) +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + button('ph-addh', 'fa-plus', 'pingar HCl') + button('ph-addo', 'fa-plus', 'pingar NaOH') + button('ph-r', 'fa-rotate-left', 'zerar') + '</div></div>' +
            '<div id="ph-c2" hidden>' + slider('ph-pk', 'pKa do ácido', 2, 12, 0.05, 4.76) + slider('ph-p', 'pH do meio', 0, 14, 0.1, 2) + '</div>' +
            '<div id="ph-d" hidden>' + slider('ph-hc', 'Bicarbonato (mmol/L)', 10, 40, 1, 24) + slider('ph-co', 'pCO₂ (mmHg)', 20, 80, 1, 40) + '</div>',
            [['Leitura.', 'O pH é calculado pelo balanço de cargas, sem aproximações, a 25 °C (no modo sangue, pela equação fisiológica a 37 °C). Os quadrados mostram a cor de três indicadores e do repolho roxo nesse pH.'],
             ['Experimente.', 'Compare HCl e ácido acético a 0,1 mol/L e dilua os dois: o fraco sobe meia unidade por diluição de 10 vezes. No tampão, pingue HCl e compare com a água pura. Em fração ionizada, ponha o ácido acetilsalicílico (pKa 3,5) no pH do estômago (2) e do sangue (7,4).']], true);
        const cv = S('cv'); let tamp = { h: 0, o: 0 };
        function scale(c, W, y, p) {
            const x0 = 30, x1 = W - 30; for (let i = 0; i < 140; i++) { const ph = i / 10; c.fillStyle = K.cabbage(ph); c.fillRect(x0 + (x1 - x0) * i / 140, y, (x1 - x0) / 140 + 1, 16); }
            for (let v = 0; v <= 14; v += 2) label(c, String(v), x0 + (x1 - x0) * v / 14, y + 28, '#64748b', F(600, 10, true), 'center');
            const x = x0 + (x1 - x0) * clamp(p, 0, 14) / 14; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x - 7, y - 14); c.lineTo(x + 7, y - 14); c.fill();
            label(c, 'pH ' + nf(p, 2), x, y - 24, '#e2e8f0', F(800, 14), 'center');
        }
        function swatches(c, W, y, p) {
            const items = [['repolho roxo', K.cabbage(p)], ['fenolftaleína', K.indColor('fenolftaleina', p)], ['bromotimol', K.indColor('bromotimol', p)], ['alaranjado de metila', K.indColor('metila', p)]];
            const w = (W - 60) / items.length; items.forEach((it, i) => { const x = 30 + i * w; c.fillStyle = it[1]; c.fillRect(x + 8, y, w - 16, 46); label(c, it[0], x + w / 2, y + 60, '#94a3b8', F(600, 10), 'center'); });
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, m = mode(root, 'ph-mode');
            showIf(root, { sol: '#ph-a', tamp: '#ph-b', frac: '#ph-c2', sang: '#ph-d' }, m);
            if (m === 'sol') {
                const sb = SUBS[S('s').value], C = Math.pow(10, +S('cc').value), p = K.pH(sb.sys(C));
                S('ccv').textContent = sci(C, 2) + ' mol/L';
                scale(c, W, 70, p); swatches(c, W, 140, p);
                const H3O = Math.pow(10, -p), alpha = sb.pKa !== undefined && /ácido|acetato/.test(sb.n) ? (Math.pow(10, -sb.pKa) / (Math.pow(10, -sb.pKa) + H3O)) : null;
                label(c, sb.n + ' · ' + sci(C, 2) + ' mol/L', W / 2, 24, '#e2e8f0', F(700, 14), 'center');
                S('out').innerHTML = cell('pH', nf(p, 2)) + cell('pOH', nf(14 - p, 2)) + cell('[H⁺]', sci(H3O, 3) + ' mol/L') + cell('[OH⁻]', sci(1e-14 / H3O, 3) + ' mol/L') +
                    (alpha !== null && S('s').value !== 'naac' ? cell('Fração ionizada (A⁻)', nf(alpha * 100, alpha < 0.1 ? 2 : 1) + '%', true) : '') +
                    cell('Caráter', p < 6.95 ? 'ácido' : p > 7.05 ? 'básico' : 'praticamente neutro', true);
            } else if (m === 'tamp') {
                const ha = +S('ha').value, a = +S('a2').value;
                const sysT = { Ca: tamp.h, Cb: tamp.o, weak: [{ kind: 'acid', C: ha + a, pKa: 4.76, salt: a }] }, p = K.pH(sysT), pw = K.pH({ Ca: tamp.h, Cb: tamp.o });
                S('hav').textContent = nf(ha, 2); S('a2v').textContent = nf(a, 2);
                const bw = (W - 90) / 2;
                [[0, 'tampão acetato', p], [1, 'água pura (mesmas gotas)', pw]].forEach(([i, t, v]) => { const x = 30 + i * (bw + 30), y = 60, h = H * 0.42; c.fillStyle = K.cabbage(v); c.globalAlpha = 0.85; c.fillRect(x, y, bw, h); c.globalAlpha = 1; c.strokeStyle = 'rgba(203,213,225,.6)'; c.lineWidth = 2; c.strokeRect(x, y, bw, h); label(c, t, x + bw / 2, y - 14, '#e2e8f0', F(700, 12), 'center'); ink(c, 'pH ' + nf(v, 2), x + bw / 2, y + h / 2, '#0f172a', F(800, 22)); });
                label(c, 'ácido forte acrescentado: ' + nf(tamp.h, 3) + ' mol/L · base forte: ' + nf(tamp.o, 3) + ' mol/L', W / 2, H * 0.62, '#94a3b8', F(600, 12), 'center');
                const hh = a > 0 && ha > 0 ? 4.76 + Math.log10(a / ha) : NaN;
                S('out').innerHTML = cell('pH do tampão', nf(p, 2)) + cell('pH da água com as mesmas gotas', nf(pw, 2)) +
                    cell('Henderson-Hasselbalch (antes das gotas)', Number.isFinite(hh) ? '4,76 + log(' + nf(a, 2) + '/' + nf(ha, 2) + ') = ' + nf(hh, 2) : 'precisa dos dois componentes', true) +
                    cell('Capacidade', (tamp.h > a * 0.9 || tamp.o > ha * 0.9) ? '<span style="color:#f87171">esgotada: um dos componentes acabou</span>' : 'ainda resiste', true);
            } else if (m === 'frac') {
                const pk = +S('pk').value, ph = +S('p').value; S('pkv').textContent = nf(pk, 2); S('pv').textContent = nf(ph, 1);
                const g = graphFrame(c, { x: 6, y: 6, w: W - 12, h: H - 60 }, 'pH', 'fração (%)', 0, 14, 0, 100, { xstep: 2, xd: 0, ystep: 25, yd: 0 });
                const ha = [], a = []; for (let x = 0; x <= 14; x += 0.05) { const f = 1 / (1 + Math.pow(10, x - pk)); ha.push([x, f * 100]); a.push([x, (1 - f) * 100]); }
                plotLine(c, g, ha, '#60a5fa', 2.6); plotLine(c, g, a, '#f472b6', 2.6);
                c.strokeStyle = 'rgba(250,204,21,.8)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(g.X(ph), g.y0); c.lineTo(g.X(ph), g.y1); c.stroke(); c.setLineDash([]);
                label(c, 'HA (não ionizada)', g.X(Math.max(0.3, pk - 3)), g.Y(92), '#60a5fa', F(700, 11)); label(c, 'A⁻ (ionizada)', g.X(Math.min(11, pk + 1.3)), g.Y(92), '#f472b6', F(700, 11));
                [['estômago', 2], ['sangue', 7.4], ['intestino', 6.5]].forEach(([t, v], i) => label(c, t, g.X(v), H - 40 + (i % 2) * 14, '#94a3b8', F(600, 10), 'center'));
                const f = 1 / (1 + Math.pow(10, ph - pk));
                S('out').innerHTML = cell('Não ionizada (HA)', nf(f * 100, 1) + '%') + cell('Ionizada (A⁻)', nf((1 - f) * 100, 1) + '%') + cell('pH − pKa', nf(ph - pk, 2) + ' → razão A⁻/HA = ' + sci(Math.pow(10, ph - pk), 2), true);
            } else {
                const hc = +S('hc').value, co = +S('co').value, p = 6.1 + Math.log10(hc / (0.03 * co));
                S('hcv').textContent = hc; S('cov').textContent = co;
                const x0 = 40, x1 = W - 40, Y = H * 0.35, X = v => x0 + (x1 - x0) * (v - 6.8) / (7.8 - 6.8);
                c.fillStyle = 'rgba(248,113,113,.25)'; c.fillRect(X(6.8), Y, X(7.35) - X(6.8), 30); c.fillStyle = 'rgba(52,211,153,.35)'; c.fillRect(X(7.35), Y, X(7.45) - X(7.35), 30); c.fillStyle = 'rgba(96,165,250,.25)'; c.fillRect(X(7.45), Y, X(7.8) - X(7.45), 30);
                label(c, 'acidose', (X(6.8) + X(7.35)) / 2, Y + 15, '#fca5a5', F(700, 12), 'center'); label(c, 'normal', (X(7.35) + X(7.45)) / 2, Y + 46, '#6ee7b7', F(700, 11), 'center'); label(c, 'alcalose', (X(7.45) + X(7.8)) / 2, Y + 15, '#93c5fd', F(700, 12), 'center');
                [6.8, 7.0, 7.2, 7.4, 7.6, 7.8].forEach(v => label(c, nf(v, 1), X(v), Y + 64, '#64748b', F(500, 10, true), 'center'));
                const xp = X(clamp(p, 6.8, 7.8)); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(xp, Y - 2); c.lineTo(xp - 8, Y - 16); c.lineTo(xp + 8, Y - 16); c.fill(); label(c, 'pH ' + nf(p, 2), xp, Y - 28, '#e2e8f0', F(800, 15), 'center');
                label(c, 'pH = 6,1 + log( [HCO₃⁻] / (0,03 × pCO₂) )', W / 2, H * 0.75, '#cbd5e1', F(600, 13, true), 'center');
                const st2 = p < 7.35 ? (co > 45 ? 'acidose, com CO₂ alto (componente respiratório)' : 'acidose, com bicarbonato baixo (componente metabólico)') : p > 7.45 ? (co < 35 ? 'alcalose, com CO₂ baixo (componente respiratório)' : 'alcalose, com bicarbonato alto (componente metabólico)') : 'dentro da faixa normal';
                S('out').innerHTML = cell('pH calculado', nf(p, 2)) + cell('Razão HCO₃⁻ / CO₂ dissolvido', nf(hc / (0.03 * co), 1) + ' : 1') + cell('Leitura química', st2, true) + cell('Aviso', 'modelo didático; gasometria é interpretada por profissionais de saúde', true);
            }
        }
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); }); root.addEventListener('change', e => { if (e.target.closest('.lab-side')) draw(); });
        S('addh').addEventListener('click', () => { tamp.h = +(tamp.h + 0.005).toFixed(4); draw(); }); S('addo').addEventListener('click', () => { tamp.o = +(tamp.o + 0.005).toFixed(4); draw(); }); S('r').addEventListener('click', () => { tamp = { h: 0, o: 0 }; draw(); });
        observe(cv, draw);
        return draw;
    }

    /* =================== PILHAS E ELETRÓLISE =================== */
    const MET = { Mg: [-2.37, 2, 24.305, 'Mg²⁺'], Al: [-1.66, 3, 26.982, 'Al³⁺'], Zn: [-0.76, 2, 65.38, 'Zn²⁺'], Fe: [-0.44, 2, 55.845, 'Fe²⁺'], Ni: [-0.25, 2, 58.693, 'Ni²⁺'], Sn: [-0.14, 2, 118.71, 'Sn²⁺'], Pb: [-0.13, 2, 207.2, 'Pb²⁺'], Cu: [0.34, 2, 63.546, 'Cu²⁺'], Ag: [0.80, 1, 107.87, 'Ag⁺'], Au: [1.50, 3, 196.97, 'Au³⁺'] };
    const ELEC = { Ag: 'prata (Ag⁺)', Cu: 'cobre (Cu²⁺)', Ni: 'níquel (Ni²⁺)', Zn: 'zinco (Zn²⁺)', Au: 'ouro (Au³⁺)', Al: 'alumínio (Al³⁺, eletrólise ígnea)', H2: 'hidrogênio (H₂ da água)' };
    const MCOL = { Mg: '#cbd5e1', Al: '#e2e8f0', Zn: '#94a3b8', Fe: '#78716c', Ni: '#a8a29e', Sn: '#d4d4d8', Pb: '#64748b', Cu: '#d97706', Ag: '#f1f5f9', Au: '#facc15' };
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    function initPilha(root) {
        const MO = Object.keys(MET).map(k => [k, k + ' (E° = ' + (MET[k][0] > 0 ? '+' : '') + nf(MET[k][0], 2) + ' V)']);
        const S = frame(root, 'pi-',
            K.seg('pi-mode', [['pil', 'pilha'], ['ele', 'eletrólise']], 'pil') +
            '<div id="pi-a">' + select('pi-m1', 'Metal da esquerda', MO, 'Zn') + select('pi-m2', 'Metal da direita', MO, 'Cu') + '</div>' +
            '<div id="pi-b" hidden>' + select('pi-x', 'O que depositar ou produzir', Object.keys(ELEC).map(k => [k, ELEC[k]]), 'Cu') + slider('pi-i', 'Corrente (A)', 0.1, 10, 0.1, 2) + slider('pi-t', 'Tempo (min)', 1, 240, 1, 30) + slider('pi-e', 'Eficiência de corrente (%)', 50, 100, 1, 100) + '</div>',
            [['Leitura.', 'Na pilha, o metal de menor potencial de redução é o ânodo: ele oxida e manda elétrons pelo fio até o cátodo. A tensão é E°(cátodo) − E°(ânodo), em condições padrão (25 °C, 1 mol/L). A ponte salina fecha o circuito com íons.'],
             ['Eletrólise.', 'A fonte força a reação. A massa formada vem de Faraday: m = M · I · t / (n · F), vezes a eficiência. Compare metais com cargas diferentes: Ag⁺ precisa de 1 elétron por átomo; Al³⁺, de 3.']], true);
        const cv = S('cv'); let t = 0;
        function drawPilha(c, W, H) {
            const a = S('m1').value, b = S('m2').value, Ea = MET[a][0], Eb = MET[b][0];
            const same = a === b, [an, ca] = Ea <= Eb ? [a, b] : [b, a], E = MET[ca][0] - MET[an][0];
            const xL = W * 0.27, xR = W * 0.73, by = H * 0.42, bw = Math.min(170, W * 0.3), bh = H * 0.38;
            [[xL, a], [xR, b]].forEach(([x, m]) => {
                c.fillStyle = 'rgba(56,189,248,.18)'; c.fillRect(x - bw / 2, by + bh * 0.15, bw, bh * 0.85);
                c.strokeStyle = 'rgba(203,213,225,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - bw / 2, by); c.lineTo(x - bw / 2, by + bh); c.lineTo(x + bw / 2, by + bh); c.lineTo(x + bw / 2, by); c.stroke();
                c.fillStyle = MCOL[m]; c.fillRect(x - 12, by - 30, 24, bh * 0.85 + 10);
                ink(c, m, x, by - 44, '#e2e8f0', F(800, 14)); label(c, 'solução de ' + MET[m][3], x, by + bh + 18, '#94a3b8', F(600, 11), 'center');
                if (!same) label(c, m === an ? 'ânodo (−) · oxidação' : 'cátodo (+) · redução', x, by + bh + 36, m === an ? '#f87171' : '#60a5fa', F(700, 11), 'center');
            });
            /* ponte salina */
            c.strokeStyle = 'rgba(250,204,21,.55)'; c.lineWidth = 12; c.beginPath(); c.moveTo(xL + bw * 0.25, by + bh * 0.5); c.lineTo(xL + bw * 0.25, by - 10); c.lineTo(xR - bw * 0.25, by - 10); c.lineTo(xR - bw * 0.25, by + bh * 0.5); c.stroke();
            label(c, 'ponte salina', W / 2, by - 24, '#facc15', F(600, 11), 'center');
            /* fio e voltímetro */
            const wy = 46; c.strokeStyle = '#cbd5e1'; c.lineWidth = 2; c.beginPath(); c.moveTo(xL, by - 30); c.lineTo(xL, wy); c.lineTo(xR, wy); c.lineTo(xR, by - 30); c.stroke();
            c.fillStyle = '#0f172a'; c.strokeStyle = '#cbd5e1'; c.beginPath(); c.arc(W / 2, wy, 24, 0, TAU); c.fill(); c.stroke(); ink(c, same ? '0,00 V' : nf(E, 2) + ' V', W / 2, wy, '#34d399', F(800, 12, true));
            if (!same) { const dir = an === a ? 1 : -1, xs = dir > 0 ? xL : xR; for (let k = 0; k < 6; k++) { const u = ((t * 0.4 + k / 6) % 1); const path = u; let x, y; const L1 = by - 30 - wy, L2 = xR - xL, tot = 2 * L1 + L2, d = path * tot; if (d < L1) { x = xs; y = by - 30 - d; } else if (d < L1 + L2) { x = xs + dir * (d - L1); y = wy; } else { x = xs + dir * L2; y = wy + (d - L1 - L2); } if (Math.abs(x - W / 2) < 26 && Math.abs(y - wy) < 26) continue; c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(x, y, 3.5, 0, TAU); c.fill(); } label(c, 'e⁻', (xL + xR) / 2 + dir * 60, wy - 14, '#38bdf8', F(700, 12), 'center'); }
            const za = MET[an][1], zc = MET[ca][1], n = za * zc / gcd(za, zc), dG = -n * FARADAY * E / 1000;
            S('out').innerHTML = same ? cell('Mesmo metal', 'sem diferença de potencial: 0 V', true) :
                cell('Ânodo (oxida)', an + ' → ' + MET[an][3] + ' + ' + za + 'e⁻') + cell('Cátodo (reduz)', MET[ca][3] + ' + ' + zc + 'e⁻ → ' + ca) +
                cell('E° da pilha', nf(MET[ca][0], 2) + ' − (' + nf(MET[an][0], 2) + ') = ' + nf(E, 2) + ' V', true) +
                cell('ΔG° = −n F E°', nf(dG, 0) + ' kJ (n = ' + n + ' elétrons): espontânea', true);
        }
        function drawEle(c, W, H) {
            const x = S('x').value, I = +S('i').value, tm = +S('t').value, eff = +S('e').value / 100;
            S('iv').textContent = nf(I, 1) + ' A'; S('tv').textContent = tm + ' min'; S('ev').textContent = S('e').value + '%';
            const n = x === 'H2' ? 2 : MET[x][1], M = x === 'H2' ? 2.016 : MET[x][2], Q = I * tm * 60, ne = Q / FARADAY, mol = ne / n * eff, m = mol * M;
            const cx = W / 2, by = H * 0.18, bw = Math.min(360, W * 0.7), bh = H * 0.55;
            c.fillStyle = x === 'Al' ? 'rgba(251,146,60,.22)' : 'rgba(56,189,248,.18)'; c.fillRect(cx - bw / 2, by + 20, bw, bh - 20);
            c.strokeStyle = 'rgba(203,213,225,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - bw / 2, by); c.lineTo(cx - bw / 2, by + bh); c.lineTo(cx + bw / 2, by + bh); c.lineTo(cx + bw / 2, by); c.stroke();
            const thick = clamp(Math.sqrt(m) * 4, 0, 26);
            c.fillStyle = '#64748b'; c.fillRect(cx - bw / 2 + 40, by - 20, 14, bh * 0.85); c.fillStyle = x === 'H2' ? '#64748b' : MCOL[x] || '#94a3b8'; c.fillRect(cx - bw / 2 + 54, by + 20, thick, bh * 0.65);
            c.fillStyle = '#475569'; c.fillRect(cx + bw / 2 - 54, by - 20, 14, bh * 0.85);
            label(c, 'cátodo (−)', cx - bw / 2 + 47, by - 34, '#60a5fa', F(700, 11), 'center'); label(c, 'ânodo (+)', cx + bw / 2 - 47, by - 34, '#f87171', F(700, 11), 'center');
            for (let k = 0; k < 14; k++) { const u = (t * 0.3 + k / 14) % 1, y = by + 40 + (k * 37 % (bh - 70)); c.fillStyle = '#93c5fd'; c.beginPath(); c.arc(cx + bw / 2 - 70 - u * (bw - 150), y, 4, 0, TAU); c.fill(); }
            if (x === 'H2') for (let k = 0; k < 10; k++) { const u = (t * 0.6 + k / 10) % 1; c.strokeStyle = '#e2e8f0'; c.beginPath(); c.arc(cx - bw / 2 + 62 + (k % 3) * 6, by + bh * 0.75 - u * bh * 0.6, 3, 0, TAU); c.stroke(); }
            label(c, 'fonte de corrente contínua: ' + nf(I, 1) + ' A', cx, by - 58, '#facc15', F(700, 12), 'center');
            label(c, x === 'H2' ? 'H₂ no cátodo' : 'depósito de ' + x + ' no cátodo: ' + nf(m, m < 1 ? 3 : 2) + ' g', cx, by + bh + 22, '#e2e8f0', F(700, 13), 'center');
            S('out').innerHTML = cell('Carga Q = I · t', nf(Q, 0) + ' C') + cell('Elétrons', sci(ne, 3) + ' mol') +
                cell('Elétrons por ' + (x === 'H2' ? 'H₂' : 'átomo'), String(n)) + cell('Massa', nf(m, m < 1 ? 4 : 3) + ' g') +
                (x === 'H2' ? cell('Volume a 25 °C e 1 atm', nf(mol * 24.5, 3) + ' L', true) : '') +
                cell('Conta', 'm = ' + nf(M, 2) + ' × ' + nf(I, 1) + ' × ' + nf(tm * 60, 0) + ' / (' + n + ' × 96 485)' + (eff < 1 ? ' × ' + nf(eff, 2) : ''), true);
        }
        function draw() { const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const m = mode(root, 'pi-mode'); S('a').hidden = m !== 'pil'; S('b').hidden = m !== 'ele'; if (m === 'pil') drawPilha(gg.c, gg.W, gg.H); else drawEle(gg.c, gg.W, gg.H); }
        const anim = animator(cv, dt => { t += dt; draw(); });
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); }); root.addEventListener('change', e => { if (e.target.closest('.lab-side')) draw(); });
        observe(cv, draw); anim.start();
        return () => { draw(); anim.kick(); };
    }

    return { init: { entalpia: initEntalpia, colisoes: initColisoes, equilibrio: initEquilibrio, ph: initPH, pilha: initPilha } };
})();
