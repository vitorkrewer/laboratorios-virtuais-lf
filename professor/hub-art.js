/* Animação decorativa do hub do Laboratório do Professor: alunos diferentes saem do mesmo plano de aula
   e chegam ao mesmo objetivo por caminhos diferentes (a ideia do Desenho Universal para a Aprendizagem). */
(function () {
    'use strict';
    const cv = document.getElementById('heroLab');
    if (!cv) return;
    const c = cv.getContext('2d');
    const light = () => document.documentElement.getAttribute('data-theme') === 'light';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COLS = ['#34d399', '#38bdf8', '#fbbf24', '#f472b6', '#a78bfa', '#fb923c', '#2dd4bf'];
    const ROUTES = [
        { label: 'texto', icon: 'Aa', dy: -0.34 },
        { label: 'imagem', icon: '▣', dy: -0.17 },
        { label: 'áudio', icon: '♪', dy: 0 },
        { label: 'mão na massa', icon: '✋', dy: 0.17 },
        { label: 'em grupo', icon: '●●', dy: 0.34 }
    ];
    let W = 0, H = 0, run = !reduce, visible = true;
    const dots = [];
    function size() {
        const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
        W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    }
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function spawn(now) {
        dots.push({ r: Math.floor(Math.random() * ROUTES.length), col: COLS[Math.floor(Math.random() * COLS.length)], t0: now, dur: 3200 + Math.random() * 1800, s: 4 + Math.random() * 3 });
    }
    function pos(route, f) {
        const x0 = W * 0.2, x1 = W * 0.8, y0 = H * 0.5, ym = H * (0.5 + ROUTES[route].dy);
        const x = x0 + (x1 - x0) * f;
        const y = f < 0.25 ? y0 + (ym - y0) * (1 - Math.cos(f / 0.25 * Math.PI)) / 2 : f > 0.75 ? ym + (y0 - ym) * (1 - Math.cos((f - 0.75) / 0.25 * Math.PI)) / 2 : ym;
        return [x, y];
    }
    let last = 0;
    function frame(now) {
        if (!W) size();
        c.clearRect(0, 0, W, H);
        /* caminhos */
        ROUTES.forEach((r, i) => {
            c.beginPath();
            for (let k = 0; k <= 60; k++) { const p = pos(i, k / 60); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }
            c.strokeStyle = 'rgba(148,163,184,.22)'; c.lineWidth = 2; c.setLineDash([4, 6]); c.stroke(); c.setLineDash([]);
            const m = pos(i, 0.5);
            rr(m[0] - 46, m[1] - 13, 92, 26, 13); c.fillStyle = light() ? 'rgba(255,255,255,.95)' : 'rgba(15,23,42,.92)'; c.fill(); c.strokeStyle = 'rgba(129,140,248,.35)'; c.stroke();
            c.fillStyle = light() ? '#3730a3' : '#c7d2fe'; c.font = '600 11px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(r.icon + '  ' + r.label, m[0], m[1] + 1);
        });
        /* plano e objetivo */
        const box = (x, y, t1, t2, col) => {
            rr(x - 52, y - 30, 104, 60, 14); c.fillStyle = light() ? '#ffffff' : 'rgba(15,23,42,.96)'; c.fill(); c.strokeStyle = col; c.lineWidth = 2; c.stroke();
            c.fillStyle = light() ? '#0b1220' : '#fff'; c.font = '700 13px Outfit, sans-serif'; c.fillText(t1, x, y - 7);
            c.fillStyle = light() ? '#64748b' : '#94a3b8'; c.font = '500 10px "Plus Jakarta Sans", sans-serif'; c.fillText(t2, x, y + 11);
        };
        /* alunos */
        if (run && now - last > 520) { spawn(now); last = now; }
        for (let i = dots.length - 1; i >= 0; i--) {
            const d = dots[i], f = Math.min(1, (now - d.t0) / d.dur);
            if (f >= 1) { dots.splice(i, 1); continue; }
            const p = pos(d.r, f);
            c.beginPath(); c.arc(p[0], p[1], d.s, 0, Math.PI * 2); c.fillStyle = d.col; c.globalAlpha = f < 0.08 ? f / 0.08 : f > 0.92 ? (1 - f) / 0.08 : 1; c.fill(); c.globalAlpha = 1;
        }
        box(W * 0.2, H * 0.5, 'Plano', 'um objetivo', '#818cf8');
        box(W * 0.8, H * 0.5, '★ Aprendeu', 'cada um do seu jeito', '#34d399');
        if (run && visible) requestAnimationFrame(frame); else looping = false;
    }
    let looping = false;
    function start() { if (run && visible && !looping) { looping = true; requestAnimationFrame(frame); } }
    window.addEventListener('resize', () => { size(); if (!run) frame(performance.now()); });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; start(); }).observe(cv);
    size();
    if (reduce) { for (let i = 0; i < 10; i++) dots.push({ r: i % 5, col: COLS[i % COLS.length], t0: -i * 300, dur: 3000, s: 5 }); frame(1500); }
    else start();
})();
