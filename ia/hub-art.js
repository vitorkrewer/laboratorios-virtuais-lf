/* Animação decorativa do hub de IA e Prompts: o pedido vira tokens, atravessa uma rede de camadas
   e sai como a próxima palavra, escolhida entre candidatas com probabilidades diferentes. */
(function () {
    'use strict';
    const cv = document.getElementById('heroTokens');
    if (!cv) return;
    const c = cv.getContext('2d');
    const light = () => document.documentElement.getAttribute('data-theme') === 'light';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PROMPT = ['Sugira', ' um', ' jantar', ' rápido', ' para', ' quatro', ' pessoas'];
    const STEPS = [
        [['Que', 0.46], ['Aqui', 0.31], ['Uma', 0.15], ['Claro', 0.08]],
        [[' tal', 0.71], [' acha', 0.17], [' ótimo', 0.12]],
        [[' um', 0.52], [' uma', 0.29], [' macarrão', 0.19]],
        [[' omelete', 0.38], [' risoto', 0.34], [' wrap', 0.28]]
    ];
    const PICK = [0, 0, 0, 1];
    const DARK = ['#818cf8', '#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#2dd4bf'];
    const LIGHT = ['#4f46e5', '#0369a1', '#047857', '#b45309', '#be185d', '#6d28d9', '#0f766e'];
    const LAYERS = [4, 6, 6, 4];
    let W = 0, H = 0, run = !reduce, visible = true, t0 = performance.now();
    function size() {
        const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
        W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    }
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function frame(now) {
        if (!W) size();
        const t = ((now - t0) / 1000) % 16, s = Math.min(W / 520, H / 420, 1.25);
        c.clearRect(0, 0, W, H);
        c.font = '600 ' + Math.round(13 * s) + 'px "JetBrains Mono", monospace'; c.textBaseline = 'middle';
        /* rede: camadas de nós */
        const nx = (i) => W * (0.14 + 0.44 * i / (LAYERS.length - 1)), ny = (i, j) => H * 0.5 + (j - (LAYERS[i] - 1) / 2) * 34 * s;
        const pulse = (t * 0.9) % 1;
        for (let i = 0; i < LAYERS.length - 1; i++) for (let a = 0; a < LAYERS[i]; a++) for (let b = 0; b < LAYERS[i + 1]; b++) {
            const k = Math.abs(Math.sin(a * 3.1 + b * 1.7 + i));
            const lit = Math.max(0, 1 - Math.abs(pulse * (LAYERS.length - 1) - i - 0.5) * 2.2);
            c.strokeStyle = 'rgba(129,140,248,' + (0.05 + 0.3 * k * lit + 0.04).toFixed(3) + ')'; c.lineWidth = 1;
            c.beginPath(); c.moveTo(nx(i), ny(i, a)); c.lineTo(nx(i + 1), ny(i + 1, b)); c.stroke();
        }
        LAYERS.forEach((n, i) => { for (let j = 0; j < n; j++) { const lit = Math.max(0, 1 - Math.abs(pulse * (LAYERS.length - 1) - i) * 1.6); c.fillStyle = 'rgba(' + (lit > 0.1 ? (light() ? '67,56,202' : '199,210,254') : '99,102,241') + ',' + (0.55 + 0.45 * lit).toFixed(2) + ')'; c.beginPath(); c.arc(nx(i), ny(i, j), (4 + 3 * lit) * s, 0, Math.PI * 2); c.fill(); } });
        /* pedido em tokens, no alto */
        const shown = Math.min(PROMPT.length, Math.floor(t * 3));
        let x = 14 * s, y = 34 * s;
        const COLS = light() ? LIGHT : DARK;
        for (let i = 0; i < shown; i++) {
            const w = c.measureText(PROMPT[i]).width + 10 * s;
            if (x + w > W - 10) { x = 14 * s; y += 30 * s; }
            c.fillStyle = COLS[i % COLS.length] + '33'; rr(x, y - 11 * s, w, 22 * s, 6 * s); c.fill();
            c.fillStyle = COLS[i % COLS.length]; c.fillText(PROMPT[i], x + 5 * s, y);
            x += w + 4 * s;
        }
        /* resposta palavra a palavra, com as candidatas */
        const k = Math.max(0, Math.floor((t - 3) / 2.6)), ph = ((t - 3) % 2.6) / 2.6;
        const done = Math.min(k, STEPS.length);
        let resp = ''; for (let i = 0; i < done; i++) resp += STEPS[i][PICK[i]][0];
        const by = H - 40 * s;
        c.fillStyle = light() ? '#1e293b' : '#e5e7eb'; c.font = '600 ' + Math.round(15 * s) + 'px "Plus Jakarta Sans", sans-serif';
        c.fillText(resp + (t > 3 && Math.floor(now / 450) % 2 ? '▍' : ''), 14 * s, by);
        if (t > 3 && k < STEPS.length) {
            const cand = STEPS[k], bx = W * 0.68, bw = W * 0.3;
            c.font = '600 ' + Math.round(11 * s) + 'px "JetBrains Mono", monospace';
            cand.forEach(([w, p], i) => {
                const yy = H * 0.5 - (cand.length - 1) * 13 * s + i * 26 * s, grow = Math.min(1, ph * 2.5);
                const sel = ph > 0.7 && i === PICK[k];
                c.fillStyle = sel ? 'rgba(52,211,153,.85)' : 'rgba(148,163,184,.35)'; c.fillRect(bx, yy - 8 * s, bw * p * grow, 16 * s);
                c.fillStyle = sel ? (light() ? '#064e3b' : '#ecfdf5') : (light() ? '#334155' : '#cbd5e1'); c.fillText(w.trim() + ' ' + Math.round(p * 100) + '%', bx + 4 * s, yy);
            });
        }
        if (run && visible) requestAnimationFrame(frame);
    }
    window.addEventListener('resize', () => { size(); if (!run) frame(t0 + 9000); });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !visible && run) { visible = true; requestAnimationFrame(frame); } visible = v; }).observe(cv);
    size(); requestAnimationFrame(reduce ? () => frame(t0 + 9000) : frame);
})();
