/* Animação decorativa do hub do Laboratório Jurídico: documentos percorrem as fases de um processo,
   da petição inicial ao recurso, e passam pela conferência antes de seguir. */
(function () {
    'use strict';
    const cv = document.getElementById('heroJur');
    if (!cv) return;
    const c = cv.getContext('2d');
    const light = () => document.documentElement.getAttribute('data-theme') === 'light';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STEPS = [['Inicial', 'Inicial'], ['Contestação', 'Defesa'], ['Réplica', 'Réplica'], ['Sentença', 'Sentença'], ['Recurso', 'Recurso']];
    const COLS = ['#38bdf8', '#34d399', '#fbbf24', '#a78bfa', '#f472b6'];
    const COLS_L = ['#0369a1', '#047857', '#b45309', '#6d28d9', '#be185d'];
    let W = 0, H = 0, dpr = 1;
    function size() { dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); }
    const narrow = () => W < 560;
    const yAt = t => narrow() ? H * (0.56 + 0.2 * Math.sin(t * Math.PI * 4 - Math.PI / 2) * -1) : H * (0.5 + 0.26 * Math.sin(t * Math.PI * 1.6 - 0.6));
    const pos = i => { const t = i / (STEPS.length - 1); return [W * (narrow() ? 0.13 + 0.74 * t : 0.12 + 0.76 * t), yAt(t)]; };
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    const docs = [];
    function frame(now) {
        c.clearRect(0, 0, W, H);
        const L = light(), cols = L ? COLS_L : COLS;
        /* caminho */
        c.beginPath();
        for (let k = 0; k <= 80; k++) { const t = k / 80, x = W * (narrow() ? 0.13 + 0.74 * t : 0.12 + 0.76 * t), y = yAt(t); k ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.strokeStyle = L ? 'rgba(71,85,105,.28)' : 'rgba(148,163,184,.25)'; c.lineWidth = 2; c.setLineDash([5, 7]); c.stroke(); c.setLineDash([]);
        /* documentos em movimento */
        if (!reduce && (!docs.length || now - docs[docs.length - 1].t0 > 1300)) docs.push({ t0: now, dur: 7000, col: Math.floor(Math.random() * cols.length) });
        for (let i = docs.length - 1; i >= 0; i--) {
            const d = docs[i], f = Math.min(1, (now - d.t0) / d.dur);
            if (f >= 1) { docs.splice(i, 1); continue; }
            const t = f * (STEPS.length - 1), a = Math.floor(t), b = Math.min(STEPS.length - 1, a + 1), u = t - a;
            const p0 = pos(a), p1 = pos(b), x = p0[0] + (p1[0] - p0[0]) * u, y = p0[1] + (p1[1] - p0[1]) * u;
            c.globalAlpha = f < 0.06 ? f / 0.06 : f > 0.94 ? (1 - f) / 0.06 : 1;
            rr(x - 7, y - 9, 14, 18, 3); c.fillStyle = L ? '#ffffff' : '#e2e8f0'; c.fill(); c.strokeStyle = cols[d.col]; c.lineWidth = 2; c.stroke();
            c.fillStyle = cols[d.col]; c.fillRect(x - 4, y - 4, 8, 1.6); c.fillRect(x - 4, y, 8, 1.6); c.fillRect(x - 4, y + 4, 5, 1.6);
            c.globalAlpha = 1;
        }
        /* fases */
        STEPS.forEach((s, i) => {
            const n = narrow(), lab = n ? s[1] : s[0];
            c.font = (n ? '700 10px' : '700 12px') + ' "Plus Jakarta Sans", sans-serif';
            const p = pos(i), w = n ? c.measureText(lab).width + 16 : Math.max(84, c.measureText(lab).width + 26), h = n ? 24 : 32;
            rr(p[0] - w / 2, p[1] - h / 2, w, h, h / 2); c.fillStyle = L ? 'rgba(255,255,255,.97)' : 'rgba(15,23,42,.94)'; c.fill();
            c.strokeStyle = cols[i]; c.lineWidth = 2; c.stroke();
            c.fillStyle = L ? '#0b1220' : '#f1f5f9'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lab, p[0], p[1] + 1);
        });
        /* selo de conferência */
        const sx = W * 0.5, sy = H * (narrow() ? 0.12 : 0.14);
        rr(sx - 92, sy - 15, 184, 30, 15); c.fillStyle = L ? 'rgba(79,70,229,.08)' : 'rgba(129,140,248,.14)'; c.fill();
        c.strokeStyle = L ? 'rgba(79,70,229,.45)' : 'rgba(129,140,248,.5)'; c.lineWidth = 1; c.stroke();
        c.font = '700 11px "Plus Jakarta Sans", sans-serif'; c.fillStyle = L ? '#3730a3' : '#c7d2fe'; c.textAlign = 'center'; c.fillText('✓ conferido na fonte oficial', sx, sy + 1);
        if (!reduce) requestAnimationFrame(frame);
    }
    size(); window.addEventListener('resize', size);
    if (reduce) frame(0); else requestAnimationFrame(frame);
})();
