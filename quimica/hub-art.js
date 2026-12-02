/* Animação decorativa do hub de Química: moléculas em bolas e varetas girando em 3D
   (água, gás carbônico, metano, amônia e etanol), com geometrias e ângulos reais. */
(function () {
    'use strict';
    const cv = document.getElementById('heroQui');
    if (!cv) return;
    const c = cv.getContext('2d');
    const light = () => document.documentElement.getAttribute('data-theme') === 'light';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COL = { H: '#e5e7eb', C: '#475569', O: '#ef4444', N: '#3b82f6' };
    const RAD = { H: 0.32, C: 0.5, O: 0.48, N: 0.48 };
    const s3 = 1 / Math.sqrt(3), T4 = [[s3, s3, s3], [-s3, -s3, s3], [-s3, s3, -s3], [s3, -s3, -s3]];
    const sc = (v, k) => v.map(x => x * k), add = (a, b) => a.map((x, i) => x + b[i]);
    function mol(atoms, bonds) { return { atoms, bonds }; }
    const MOLS = [
        mol([['O', [0, 0, 0]], ['H', sc(T4[2], 0.96)], ['H', sc(T4[3], 0.96)]], [[0, 1, 1], [0, 2, 1]]),
        mol([['C', [0, 0, 0]], ['O', [1.16, 0, 0]], ['O', [-1.16, 0, 0]]], [[0, 1, 2], [0, 2, 2]]),
        mol([['C', [0, 0, 0]]].concat(T4.map(v => ['H', sc(v, 1.09)])), [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]),
        mol([['N', [0, 0, 0]]].concat(T4.slice(1).map(v => ['H', sc(v, 1.01)])), [[0, 1, 1], [0, 2, 1], [0, 3, 1]]),
        (function () {
            /* etanol: H3C–CH2–OH; em cada átomo, ligações nas direções de um tetraedro */
            const neg = v => v.map(x => -x), c1 = [0, 0, 0], c2 = sc(T4[0], 1.53), o = add(c2, sc(neg(T4[1]), 1.43));
            const A = [['C', c1], ['C', c2], ['O', o],
                ['H', add(c1, sc(T4[1], 1.09))], ['H', add(c1, sc(T4[2], 1.09))], ['H', add(c1, sc(T4[3], 1.09))],
                ['H', add(c2, sc(neg(T4[2]), 1.09))], ['H', add(c2, sc(neg(T4[3]), 1.09))], ['H', add(o, sc(T4[2], 0.96))]];
            return mol(A, [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]]);
        })()
    ];
    /* centraliza cada molécula */
    MOLS.forEach(m => { const n = m.atoms.length, cen = [0, 1, 2].map(k => m.atoms.reduce((s, a) => s + a[1][k], 0) / n); m.atoms.forEach(a => { a[1] = a[1].map((x, k) => x - cen[k]); }); });
    const PLACE = [[0.3, 0.32, 1.15], [0.74, 0.22, 0.9], [0.62, 0.68, 1.05], [0.25, 0.76, 0.85], [0.52, 0.47, 0.75]];
    let W = 0, H = 0, run = !reduce, visible = true, t0 = performance.now();
    function size() {
        const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
        W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    }
    function rot(v, a, b) { const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); const x = v[0] * ca + v[2] * sa, z = -v[0] * sa + v[2] * ca; return [x, v[1] * cb - z * sb, v[1] * sb + z * cb]; }
    function frame(now) {
        if (!W) size();
        const t = (now - t0) / 1000, U = Math.min(W, H) / 6.5;
        c.clearRect(0, 0, W, H);
        /* fundo: grade discreta lembrando a tabela periódica */
        const cols = 18, cw = W / cols;
        for (let i = 0; i < cols; i++) for (let j = 0; j < 7; j++) {
            if ((j === 0 && i > 0 && i < 17) || (j < 3 && i > 1 && i < 12)) continue;
            c.strokeStyle = light() ? 'rgba(71,85,105,.08)' : 'rgba(148,163,184,.06)'; c.strokeRect(i * cw + 2, j * (H / 7) + 2, cw - 4, H / 7 - 4);
        }
        const items = [];
        MOLS.forEach((m, k) => {
            const [px, py, s] = PLACE[k], cx = px * W, cy = py * H + Math.sin(t * 0.5 + k) * 6, a = t * (0.35 + k * 0.07) + k, b = 0.5 * Math.sin(t * 0.3 + k);
            const P = m.atoms.map(([el, v]) => { const r = rot(v, a, b); return { el, x: cx + r[0] * U * s, y: cy - r[1] * U * s, z: r[2] }; });
            m.bonds.forEach(([i, j, o]) => items.push({ z: (P[i].z + P[j].z) / 2 - 0.01, f: () => {
                const A = P[i], B = P[j], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
                c.strokeStyle = light() ? 'rgba(71,85,105,.55)' : 'rgba(203,213,225,.55)'; c.lineWidth = 2.4;
                for (let q = 0; q < o; q++) { const off = (q - (o - 1) / 2) * 5; c.beginPath(); c.moveTo(A.x + nx * off, A.y + ny * off); c.lineTo(B.x + nx * off, B.y + ny * off); c.stroke(); }
            } }));
            P.forEach(p => items.push({ z: p.z, f: () => {
                const r = RAD[p.el] * U * s * 0.55 * (1 + p.z * 0.08), g = c.createRadialGradient(p.x - r * 0.35, p.y - r * 0.35, r * 0.1, p.x, p.y, r);
                g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.3, COL[p.el]); g.addColorStop(1, light() ? '#64748b' : '#0f172a');
                c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, Math.PI * 2); c.fill();
            } }));
        });
        items.sort((a, b) => a.z - b.z).forEach(it => it.f());
        if (run && visible) requestAnimationFrame(frame);
    }
    window.addEventListener('resize', () => { size(); if (!run) frame(performance.now()); });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !visible && run) { visible = true; requestAnimationFrame(frame); } visible = v; }).observe(cv);
    size(); requestAnimationFrame(frame);
})();
