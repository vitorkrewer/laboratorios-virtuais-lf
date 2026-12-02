/* Química Geral: simuladores Átomo, Propriedades periódicas, Ligações, Geometria e Balanceamento.
   Usa o kit compartilhado MATH.qk (quimica/lab-kit.js). */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';
    const K = MATH.qk, { clamp, F, nf, sup, pretty, label, ink, ball, cell, seg, radio, slider, select, check, button, frame, animator, observe, graphFrame, EL, CCOL, CAT, CPK } = K;
    const TAU = Math.PI * 2;
    const elZ = z => EL[z - 1];
    const bySym = s => EL.find(e => e.s === s);

    /* distribuição de átomos e íons: cátions perdem primeiro os elétrons da camada mais externa */
    const EXC = { 24: [['4s', 1], ['3d', 5]], 29: [['4s', 1], ['3d', 10]] };
    function neutral(Z) {
        const c = K.config(Z);
        if (EXC[Z]) { const base = c.filter(([s]) => s !== '4s' && s !== '3d'); return base.concat(EXC[Z]); }
        return c;
    }
    function ionConfig(Z, e) {
        if (e <= 0) return [];
        if (e >= Z) return e === Z ? neutral(Z) : K.config(e);
        const c = neutral(Z).map(x => x.slice());
        let rem = Z - e;
        const L = { s: 0, p: 1, d: 2, f: 3 };
        while (rem > 0) {
            let best = -1;
            c.forEach((x, i) => { if (!x[1]) return; if (best < 0) { best = i; return; } const a = c[best][0], b = x[0]; if (+b[0] > +a[0] || (+b[0] === +a[0] && L[b[1]] > L[a[1]])) best = i; });
            c[best][1]--; rem--;
        }
        return c.filter(x => x[1] > 0);
    }
    const cfgStr = c => c.map(([s, k]) => s + sup(k)).join(' ');
    function shellsOf(c) { const sh = []; c.forEach(([s, k]) => { const i = +s[0] - 1; sh[i] = (sh[i] || 0) + k; }); for (let i = 0; i < sh.length; i++) sh[i] = sh[i] || 0; return sh; }

    /* =================== ÁTOMO =================== */
    function initAtomo(root) {
        const PRE = [['', 'escolha...'], ['1,0,1', 'Hidrogênio-1'], ['1,1,1', 'Deutério (H-2)'], ['6,6,6', 'Carbono-12'], ['6,8,6', 'Carbono-14'], ['8,8,10', 'Íon óxido O²⁻'], ['11,12,10', 'Íon sódio Na⁺'], ['17,18,18', 'Íon cloreto Cl⁻'], ['26,30,26', 'Ferro-56'], ['26,30,24', 'Íon Fe²⁺'], ['26,30,23', 'Íon Fe³⁺'], ['29,34,29', 'Cobre-63']];
        const S = frame(root, 'at-',
            select('at-pre', 'Exemplos', PRE, '') +
            slider('at-p', 'Prótons (Z)', 1, 36, 1, 6) + slider('at-n', 'Nêutrons', 0, 50, 1, 6) + slider('at-e', 'Elétrons', 0, 40, 1, 6) +
            check('at-sub', 'mostrar subníveis (s, p, d)', true),
            [['Leitura.', 'O número de prótons decide o elemento. Nêutrons mudam só a massa (isótopos). Elétrons a mais ou a menos dão um íon. As camadas são o modelo de Bohr simplificado; na tabela ao lado está a distribuição por subníveis, na ordem de Pauling.'],
             ['Experimente.', 'Monte o carbono-12 e depois acrescente 2 nêutrons: ainda é carbono? Tire um elétron do sódio e veja a camada de fora sumir. No ferro, tire 2 e depois 3 elétrons: quais saem primeiro, os do 4s ou os do 3d?']], true);
        const cv = S('cv');
        let rot = 0;
        const P = () => ({ p: +S('p').value, n: +S('n').value, e: +S('e').value, sub: S('sub').checked });
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, p = P();
            const el = elZ(p.p), cfg = ionConfig(p.p, p.e), sh = shellsOf(cfg);
            const cx = W * 0.5, cy = H * 0.5, Rmax = Math.min(W, H) * 0.44, nSh = Math.max(sh.length, 1);
            /* camadas */
            for (let i = 0; i < Math.max(nSh, 1); i++) {
                const r = Rmax * (0.3 + 0.7 * (i + 1) / Math.max(4, nSh));
                c.strokeStyle = 'rgba(148,163,184,.22)'; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
                const k = sh[i] || 0;
                label(c, 'KLMN'[i] + ' · ' + k, cx + r * 0.71 + 4, cy - r * 0.71 - 4, '#64748b', F(600, 10, true));
                for (let j = 0; j < k; j++) {
                    const a = rot * (0.9 - i * 0.15) + j / k * TAU + i;
                    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
                    c.fillStyle = 'rgba(56,189,248,.25)'; c.beginPath(); c.arc(x, y, 6, 0, TAU); c.fill();
                    c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(x, y, 3.2, 0, TAU); c.fill();
                }
            }
            /* núcleo: prótons e nêutrons em espiral */
            const N = p.p + p.n, rN = Math.min(Rmax * 0.3, 9 + Math.sqrt(N) * 5), rb = clamp(rN / Math.sqrt(N + 1) * 1.2, 4.5, 11);
            const kinds = []; for (let i = 0; i < N; i++) kinds.push(Math.floor((i + 1) * p.p / N) > Math.floor(i * p.p / N) ? 1 : 0);
            for (let i = N - 1; i >= 0; i--) { const t = i / Math.max(1, N - 1), r = rN * Math.sqrt(t) * 0.9, a = i * 2.39996; ball(c, cx + r * Math.cos(a), cy + r * Math.sin(a), rb, kinds[i] ? '#ef4444' : '#94a3b8'); }
            /* legenda */
            const ch = p.p - p.e, A = p.p + p.n;
            label(c, el.s + (ch ? sup(Math.abs(ch) === 1 ? '' : Math.abs(ch)) + (ch > 0 ? '⁺' : '⁻') : ''), 16, 22, CCOL[el.cat], F(800, 22));
            label(c, el.name + ' · A = ' + A, 16, 46, '#cbd5e1', F(600, 12));
            label(c, '● próton  ● nêutron  ● elétron', 16, H - 16, '#94a3b8', F(600, 11));
            c.fillStyle = '#ef4444'; c.beginPath(); c.arc(16, H - 16, 4, 0, TAU); c.fill();
            c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(78, H - 16, 4, 0, TAU); c.fill();
            c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(151, H - 16, 4, 0, TAU); c.fill();
            readout(p, el, cfg, sh);
        }
        function readout(p, el, cfg, sh) {
            S('pv').textContent = p.p + ' (' + el.s + ')'; S('nv').textContent = p.n; S('ev').textContent = p.e;
            const ch = p.p - p.e, A = p.p + p.n, stable = el.iso.includes(A);
            const tipo = ch === 0 ? 'átomo neutro' : ch > 0 ? 'cátion (perdeu ' + ch + ' elétron' + (ch > 1 ? 's' : '') + ')' : 'ânion (ganhou ' + (-ch) + ' elétron' + (ch < -1 ? 's' : '') + ')';
            const big = ch > 2 || ch < -3;
            S('out').innerHTML = cell('Elemento', el.name + ' (' + el.s + '), Z = ' + p.p) + cell('Número de massa', 'A = ' + p.p + ' + ' + p.n + ' = ' + A) +
                cell('Carga', (ch > 0 ? '+' : '') + ch + ' · ' + tipo, true) +
                cell('Isótopo ' + el.s + '-' + A, stable ? 'estável (presente na natureza)' : 'instável (radioativo) ou não encontrado na natureza', true) +
                cell(p.sub ? 'Distribuição por subníveis' : 'Elétrons por camada', p.e ? (p.sub ? cfgStr(cfg) : sh.map((k, i) => 'KLMN'[i] + ' = ' + k).join(', ')) : 'nenhum elétron (núcleo nu)', true) +
                cell('Massa atômica do elemento (média natural)', nf(el.m, 3) + ' u', true) +
                (big ? cell('Atenção', 'íons com carga tão grande não se formam em reações comuns', true) : '');
        }
        const anim = animator(cv, dt => { rot += dt * 0.6; draw(); });
        ['p', 'n', 'e'].forEach(k => S(k).addEventListener('input', () => { S('pre').value = ''; draw(); }));
        S('sub').addEventListener('change', draw);
        S('pre').addEventListener('change', () => { const v = S('pre').value; if (!v) return; const [p, n, e] = v.split(',').map(Number); S('p').value = p; S('n').value = n; S('e').value = e; draw(); });
        observe(cv, draw); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =================== PROPRIEDADES PERIÓDICAS =================== */
    function initPeriodicas(root) {
        const PROPS = { rc: { name: 'Raio atômico (raio covalente, pm)', short: 'raio (pm)', max: 220, step: 50, d: 0 }, ie: { name: '1ª energia de ionização (kJ/mol)', short: 'E.I. (kJ/mol)', max: 2500, step: 500, d: 0 }, en: { name: 'Eletronegatividade (Pauling)', short: 'χ', max: 4, step: 1, d: 2 } };
        const S = frame(root, 'pe-',
            select('pe-prop', 'Propriedade', Object.keys(PROPS).map(k => [k, PROPS[k].name]), 'rc') +
            slider('pe-z', 'Elemento selecionado (Z)', 1, 36, 1, 11) +
            check('pe-lin', 'ligar os pontos em ordem de Z', true),
            [['Leitura.', 'No gráfico, cada ponto é um elemento, em ordem de número atômico; as cores são as famílias. Embaixo, a mesma propriedade colorida na tabela (períodos 1 a 4): quanto mais clara a célula, maior o valor.'],
             ['Experimente.', 'Escolha o raio e ache os picos: são os metais alcalinos. Troque para energia de ionização: os picos viram vales e os gases nobres ficam no alto. Procure as pequenas quedas entre Be e B e entre N e O. Clique num ponto ou numa célula para selecionar o elemento.']], true);
        const cv = S('cv'); let geo = null;
        const P = () => ({ prop: S('prop').value, z: +S('z').value, lin: S('lin').checked });
        const val = (e, k) => k === 'en' ? (e.en || null) : e[k];
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, p = P(), pr = PROPS[p.prop];
            const R = { x: 6, y: 6, w: W - 12, h: H * 0.52 };
            const g = graphFrame(c, R, 'número atômico Z', pr.short, 0, 37, 0, pr.max, { xstep: 5, xd: 0, ystep: pr.step, yd: p.prop === 'en' ? 0 : 0 });
            /* faixas dos períodos */
            [[0.5, 2.5], [2.5, 10.5], [10.5, 18.5], [18.5, 36.5]].forEach((b, i) => { if (i % 2) { c.fillStyle = 'rgba(148,163,184,.05)'; c.fillRect(g.X(b[0]), g.y1, g.X(b[1]) - g.X(b[0]), g.y0 - g.y1); } label(c, 'período ' + (i + 1), (g.X(b[0]) + g.X(b[1])) / 2, g.y1 + 8, '#475569', F(600, 9), 'center'); });
            const pts = EL.map(e => [e.Z, val(e, p.prop), e]).filter(q => q[1] !== null);
            if (p.lin) { c.strokeStyle = 'rgba(148,163,184,.45)'; c.lineWidth = 1.4; c.beginPath(); let started = false; EL.forEach(e => { const v = val(e, p.prop); if (v === null) { started = false; return; } const x = g.X(e.Z), y = g.Y(v); if (started) c.lineTo(x, y); else { c.moveTo(x, y); started = true; } }); c.stroke(); }
            pts.forEach(([z, v, e]) => { c.fillStyle = CCOL[e.cat]; c.beginPath(); c.arc(g.X(z), g.Y(v), z === p.z ? 6 : 3.6, 0, TAU); c.fill(); if (z === p.z) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); } if (e.g === 1 || e.g === 18 || z === p.z) label(c, e.s, g.X(z), g.Y(v) - 11, '#e2e8f0', F(700, 10), 'center'); });
            /* mini tabela */
            const T = { x: 10, y: R.y + R.h + 14, w: W - 20, h: H - R.h - 46 }, cw = T.w / 18, chh = Math.min(T.h / 4, cw * 1.05);
            const vals = pts.map(q => q[1]), lo = Math.min(...vals), hi = Math.max(...vals);
            EL.forEach(e => {
                const x = T.x + (e.g - 1) * cw, y = T.y + (e.p - 1) * chh, v = val(e, p.prop);
                const u = v === null ? null : (v - lo) / (hi - lo);
                c.fillStyle = u === null ? '#111827' : 'rgb(' + Math.round(30 + 200 * u) + ',' + Math.round(40 + 150 * u) + ',' + Math.round(90 + 130 * u) + ')';
                c.fillRect(x + 1, y + 1, cw - 2, chh - 2);
                if (e.Z === p.z) { c.strokeStyle = '#fbbf24'; c.lineWidth = 2.5; c.strokeRect(x + 1, y + 1, cw - 2, chh - 2); }
                ink(c, e.s, x + cw / 2, y + chh / 2, u !== null && u > 0.55 ? '#0f172a' : '#e2e8f0', F(700, Math.max(8, Math.min(12, cw * 0.38))));
            });
            label(c, v0(p.prop) + ' · sem valor: célula escura', T.x, T.y + 4 * chh + 12, '#64748b', F(500, 10));
            geo = { g, T, cw, chh, pts };
            readout(p);
        }
        const v0 = k => k === 'en' ? 'gases nobres leves não têm eletronegatividade de Pauling' : 'valores de referência';
        function readout(p) {
            const e = elZ(p.z); S('zv').textContent = p.z + ' (' + e.s + ')';
            S('out').innerHTML = cell('Elemento', e.name + ' (' + e.s + ')') + cell('Grupo e período', e.g + ' · ' + e.p) +
                cell('Família', CAT[e.cat], true) + cell('Raio covalente', e.rc + ' pm') + cell('1ª energia de ionização', nf(e.ie) + ' kJ/mol') +
                cell('Eletronegatividade', e.en ? nf(e.en, 2) : 'não definida') + cell('Massa atômica', nf(e.m, 3) + ' u');
        }
        cv.addEventListener('click', ev => {
            if (!geo) return; const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
            const { T, cw, chh, g, pts } = geo;
            if (y > T.y) { const col = Math.floor((x - T.x) / cw) + 1, row = Math.floor((y - T.y) / chh) + 1; const e = EL.find(q => q.g === col && q.p === row); if (e) { S('z').value = e.Z; draw(); } return; }
            let best = null, bd = 400; pts.forEach(([z, v]) => { const d = (g.X(z) - x) ** 2 + (g.Y(v) - y) ** 2; if (d < bd) { bd = d; best = z; } });
            if (best) { S('z').value = best; draw(); }
        });
        S('prop').addEventListener('change', draw); S('z').addEventListener('input', draw); S('lin').addEventListener('change', draw);
        observe(cv, draw);
        return draw;
    }

    /* =================== LIGAÇÕES =================== */
    const ION = { 1: [1], 2: [2], 13: [3], 15: [-3], 16: [-2], 17: [-1] };
    const TMION = { Sc: [3], Ti: [4], V: [3], Cr: [3], Mn: [2], Fe: [2, 3], Co: [2], Ni: [2], Cu: [2, 1], Zn: [2], Ga: [3] };
    const VAL = { H: 1, B: 3, C: 4, N: 3, O: 2, F: 1, Si: 4, P: 3, S: 2, Cl: 1, Ge: 4, As: 3, Se: 2, Br: 1 };
    const KNOWN = { 'C,O': 'CO₂ (e CO, monóxido)', 'O,S': 'SO₂ e SO₃', 'N,O': 'vários: NO, NO₂, N₂O', 'O,P': 'P₄O₁₀ (e P₄O₆)', 'O,Si': 'SiO₂, sólido em rede (quartzo)', 'Cl,P': 'PCl₃ e PCl₅', 'F,S': 'SF₆ (e SF₄)', 'Cl,O': 'vários óxidos instáveis (ClO₂...)', 'Cl,S': 'SCl₂ e S₂Cl₂', 'B,H': 'B₂H₆ (diborano)', 'H,Si': 'SiH₄', 'Br,Cl': 'BrCl', 'Cl,F': 'ClF, ClF₃', 'O,Se': 'SeO₂', 'F,O': 'OF₂', 'C,S': 'CS₂', 'C,N': 'cianogênio (CN)₂ e íon cianeto' };
    const metal = e => ['alk', 'ae', 'tm', 'pt'].includes(e.cat);
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    function formula(a, b) {
        const ca = (TMION[a.s] || ION[a.g] || [])[0], cb = (TMION[b.s] || ION[b.g] || [])[0];
        if (ca === undefined || cb === undefined || Math.sign(ca) === Math.sign(cb)) return null;
        const [cat, an, qc, qa] = ca > 0 ? [a, b, ca, -cb] : [b, a, cb, -ca], d = gcd(qc, qa);
        return { f: cat.s + (qa / d > 1 ? K.sub(qa / d) : '') + an.s + (qc / d > 1 ? K.sub(qc / d) : ''), ions: cat.s + (qc > 1 ? sup(qc) : '') + '⁺ e ' + an.s + (qa > 1 ? sup(qa) : '') + '⁻' };
    }
    function covFormula(a, b) {
        const key = [a.s, b.s].sort().join(',');
        if (a.s === b.s) return { H: 'H₂', N: 'N₂ (ligação tripla)', O: 'O₂ (ligação dupla)', F: 'F₂', Cl: 'Cl₂', Br: 'Br₂', C: 'rede covalente (diamante, grafite)', Si: 'rede covalente', S: 'S₈ (anel)', P: 'P₄', B: 'rede covalente', Se: 'cadeias Seₙ' }[a.s] || a.s + '₂';
        if (KNOWN[key]) return KNOWN[key];
        const va = VAL[a.s], vb = VAL[b.s]; if (!va || !vb) return null;
        const l = va * vb / gcd(va, vb), na = l / va, nb = l / vb;
        const [x, nx, y, ny] = va >= vb ? [a, na, b, nb] : [b, nb, a, na];
        return x.s + (nx > 1 ? K.sub(nx) : '') + y.s + (ny > 1 ? K.sub(ny) : '');
    }
    function initLigacoes(root) {
        const OPTS = EL.filter(e => e.cat !== 'ng').map(e => [e.s, e.s + ' · ' + e.name]);
        const S = frame(root, 'li-',
            select('li-a', 'Primeiro elemento', OPTS, 'Na') + select('li-b', 'Segundo elemento', OPTS, 'Cl') +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + [['H', 'O', 'H–O'], ['C', 'H', 'C–H'], ['Na', 'Cl', 'Na–Cl'], ['Ca', 'O', 'Ca–O'], ['H', 'Cl', 'H–Cl'], ['Cu', 'Cu', 'Cu–Cu'], ['Al', 'O', 'Al–O']].map(q => '<button class="btn small" type="button" data-pair="' + q[0] + ',' + q[1] + '">' + q[2] + '</button>').join('') + '</div>',
            [['Leitura.', 'A barra mostra a escala de eletronegatividade e a diferença Δχ entre os dois. Metal com metal: ligação metálica. Diferença grande entre um metal e um não metal: iônica, com transferência de elétrons. Diferença pequena ou média entre não metais: covalente, apolar ou polar, com a nuvem de elétrons puxada para o mais eletronegativo.'],
             ['Cuidado.', 'Os limites 0,4 e 1,7 são uma regra prática, não uma fronteira exata. As fórmulas iônicas usam as cargas mais comuns; as covalentes, a valência mais comum (e alguns casos conhecidos).']], false);
        const cv = S('cv'); let t = 0;
        const P = () => ({ a: bySym(S('a').value), b: bySym(S('b').value) });
        function classify(a, b) {
            if (metal(a) && metal(b)) return { k: 'metálica', col: '#60a5fa' };
            const d = Math.abs(a.en - b.en);
            if ((metal(a) || metal(b)) && d >= 1.7) return { k: 'iônica', col: '#f87171' };
            if (d < 0.4) return { k: 'covalente apolar', col: '#34d399' };
            if (d < 1.7) return { k: 'covalente polar', col: '#facc15' };
            return { k: 'predominantemente iônica', col: '#f87171' };
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, { a, b } = P(), cl = classify(a, b), d = Math.abs(a.en - b.en);
            const cy = H * 0.42, sep = Math.min(W * 0.23, 170), xa = W / 2 - sep, xb = W / 2 + sep;
            const ra = clamp(a.rc * 0.3, 16, 58), rb = clamp(b.rc * 0.3, 16, 58);
            if (cl.k === 'metálica') {
                for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = W / 2 + (i - 1.5) * 70, y = cy + (j - 1) * 62; ball(c, x, y, 20, (i + j) % 2 ? CCOL[b.cat] : CCOL[a.cat]); ink(c, ((i + j) % 2 ? b.s : a.s) + '⁺', x, y, '#0f172a', F(800, 12)); }
                for (let k = 0; k < 40; k++) { const ph = k * 2.1 + t * (0.6 + (k % 5) * 0.15); const x = W / 2 + Math.sin(ph * 1.3 + k) * 150, y = cy + Math.cos(ph * 0.9 + k * 0.7) * 95; c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); }
                label(c, 'cátions num "mar" de elétrons livres', W / 2, cy + 120, '#94a3b8', F(600, 12), 'center');
            } else if (cl.k.includes('iônica')) {
                const [m, nm, xm, xn, rm, rn] = a.en < b.en ? [a, b, xa, xb, ra, rb] : [b, a, xb, xa, rb, ra];
                const u = (Math.sin(t * 0.8) + 1) / 2;
                ball(c, xm, cy, rm * 0.8, CCOL[m.cat]); ball(c, xn, cy, rn * 1.2, CCOL[nm.cat]);
                ink(c, m.s + '⁺', xm, cy, '#0f172a', F(800, 14)); ink(c, nm.s + '⁻', xn, cy, '#0f172a', F(800, 14));
                const ex = xm + (xn - xm) * u, ey = cy - 60 - Math.sin(u * Math.PI) * 30;
                c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(ex, ey, 5, 0, TAU); c.fill();
                K.arrowPx(c, xm, cy - rm - 10, xn, cy - rn - 14, 'rgba(56,189,248,.5)', 1.6);
                label(c, 'elétron transferido', W / 2, cy - 104, '#38bdf8', F(600, 12), 'center');
                label(c, 'cátion', xm, cy + rm + 20, '#cbd5e1', F(600, 11), 'center'); label(c, 'ânion', xn, cy + rn * 1.2 + 20, '#cbd5e1', F(600, 11), 'center');
            } else {
                /* nuvem compartilhada deslocada para o mais eletronegativo */
                const shift = a.s === b.s ? 0 : clamp((b.en - a.en) / 2, -0.9, 0.9);
                const mx = W / 2 + shift * sep * 0.9;
                const gr = c.createRadialGradient(mx, cy, 4, mx, cy, sep * 1.2); gr.addColorStop(0, 'rgba(56,189,248,.55)'); gr.addColorStop(1, 'rgba(56,189,248,0)');
                c.fillStyle = gr; c.beginPath(); c.ellipse(mx, cy, sep * 1.25, sep * 0.75, 0, 0, TAU); c.fill();
                ball(c, xa, cy, ra, CPK[a.s] || CCOL[a.cat]); ball(c, xb, cy, rb, CPK[b.s] || CCOL[b.cat]);
                ink(c, a.s, xa, cy, '#0f172a', F(800, 14)); ink(c, b.s, xb, cy, '#0f172a', F(800, 14));
                for (let k = 0; k < 2; k++) { const a1 = t * 2 + k * Math.PI; c.fillStyle = '#e0f2fe'; c.beginPath(); c.arc(mx + Math.cos(a1) * 10, cy + Math.sin(a1) * 18, 3.5, 0, TAU); c.fill(); }
                if (shift !== 0 && d >= 0.4) { const neg = shift > 0 ? xb : xa, pos = shift > 0 ? xa : xb; label(c, 'δ⁻', neg, cy - 58, '#f87171', F(800, 16), 'center'); label(c, 'δ⁺', pos, cy - 58, '#60a5fa', F(800, 16), 'center'); }
                label(c, 'par de elétrons compartilhado', W / 2, cy + 82, '#94a3b8', F(600, 12), 'center');
            }
            /* escala de eletronegatividade */
            const bx = 40, bw = W - 80, by = H - 48;
            const X = v => bx + (v - 0.7) / (4.1 - 0.7) * bw;
            const gr2 = c.createLinearGradient(bx, 0, bx + bw, 0); gr2.addColorStop(0, '#f87171'); gr2.addColorStop(0.5, '#facc15'); gr2.addColorStop(1, '#34d399');
            c.fillStyle = 'rgba(148,163,184,.18)'; c.fillRect(bx, by, bw, 8);
            [a, b].forEach((e, i) => { const x = X(e.en); c.fillStyle = i ? '#f472b6' : '#a78bfa'; c.beginPath(); c.moveTo(x, by - 2); c.lineTo(x - 6, by - 12); c.lineTo(x + 6, by - 12); c.fill(); label(c, e.s + ' ' + nf(e.en, 2), x, by - 22, '#e2e8f0', F(700, 11), 'center'); });
            c.strokeStyle = cl.col; c.lineWidth = 3; c.beginPath(); c.moveTo(X(Math.min(a.en, b.en)), by + 4); c.lineTo(X(Math.max(a.en, b.en)), by + 4); c.stroke();
            [1, 2, 3, 4].forEach(v => label(c, String(v), X(v), by + 22, '#64748b', F(500, 10, true), 'center'));
            label(c, 'eletronegatividade (Pauling)', bx, by + 22, '#64748b', F(500, 10));
            readout(a, b, cl, d);
        }
        function readout(a, b, cl, d) {
            let f = null, extra = '';
            if (cl.k.includes('iônica')) { const r = formula(a, b); if (r) { f = r.f; extra = r.ions; } }
            else if (cl.k !== 'metálica') { f = covFormula(a, b); }
            else f = a.s === b.s ? 'metal puro (' + a.name.toLowerCase() + ')' : 'liga metálica';
            S('out').innerHTML = cell('Δχ', nf(d, 2) + ' (' + nf(a.en, 2) + ' e ' + nf(b.en, 2) + ')') + cell('Ligação provável', '<span style="color:' + cl.col + '">' + cl.k + '</span>') +
                (extra ? cell('Íons', extra, true) : '') + (f ? cell(cl.k.includes('iônica') ? 'Fórmula' : 'Substância', pretty(f), true) : '') +
                cell('Quem puxa os elétrons', a.s === b.s ? 'ninguém: os dois iguais' : (a.en > b.en ? a.name : b.name) + ' (mais eletronegativo)', true);
        }
        const anim = animator(cv, dt => { t += dt; draw(); });
        S('a').addEventListener('change', draw); S('b').addEventListener('change', draw);
        root.querySelectorAll('[data-pair]').forEach(bt => bt.addEventListener('click', () => { const [x, y] = bt.dataset.pair.split(','); S('a').value = x; S('b').value = y; draw(); }));
        observe(cv, draw); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =================== GEOMETRIA =================== */
    const T4 = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(v => v.map(x => x / Math.sqrt(3)));
    const T3 = [0, 1, 2].map(i => [Math.cos(i * TAU / 3 + Math.PI / 2), Math.sin(i * TAU / 3 + Math.PI / 2), 0]);
    const at = (el, v, L) => ({ el, x: v[0] * L, y: v[1] * L, z: v[2] * L });
    const MOL = {
        H2: { name: 'H₂ · hidrogênio', atoms: [at('H', [-1, 0, 0], 0.37), at('H', [1, 0, 0], 0.37)], bonds: [[0, 1, 1]], lp: [], geo: 'linear', ang: '—', bp: '−253 °C', forces: 'dispersão de London' },
        HCl: { name: 'HCl · cloreto de hidrogênio', atoms: [at('Cl', [0, 0, 0], 0), at('H', [1, 0, 0], 1.27)], bonds: [[0, 1, 1]], lp: [], geo: 'linear (diatômica)', ang: '—', bp: '−85 °C', forces: 'dipolo-dipolo e dispersão' },
        CO2: { name: 'CO₂ · gás carbônico', atoms: [at('C', [0, 0, 0], 0), at('O', [1, 0, 0], 1.16), at('O', [-1, 0, 0], 1.16)], bonds: [[0, 1, 2], [0, 2, 2]], lp: [], geo: 'linear', ang: '180°', bp: 'sublima a −78 °C (gelo seco)', forces: 'dispersão de London' },
        HCN: { name: 'HCN · cianeto de hidrogênio', atoms: [at('C', [0, 0, 0], 0), at('H', [-1, 0, 0], 1.07), at('N', [1, 0, 0], 1.16)], bonds: [[0, 1, 1], [0, 2, 3]], lp: [], geo: 'linear', ang: '180°', bp: '26 °C', forces: 'dipolo-dipolo e dispersão' },
        BF3: { name: 'BF₃ · trifluoreto de boro', atoms: [at('B', [0, 0, 0], 0)].concat(T3.map(v => at('F', v, 1.31))), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp: [], geo: 'trigonal plana', ang: '120°', bp: '−100 °C', forces: 'dispersão de London' },
        SO2: { name: 'SO₂ · dióxido de enxofre', atoms: [at('S', [0, 0, 0], 0), at('O', T3[1], 1.43), at('O', T3[2], 1.43)], bonds: [[0, 1, 2], [0, 2, 2]], lp: [T3[0]], geo: 'angular', ang: 'cerca de 119°', bp: '−10 °C', forces: 'dipolo-dipolo e dispersão' },
        CH4: { name: 'CH₄ · metano', atoms: [at('C', [0, 0, 0], 0)].concat(T4.map(v => at('H', v, 1.09))), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp: [], geo: 'tetraédrica', ang: '109,5°', bp: '−161 °C', forces: 'dispersão de London' },
        NH3: { name: 'NH₃ · amônia', atoms: [at('N', [0, 0, 0], 0)].concat(T4.slice(1).map(v => at('H', v, 1.01))), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp: [T4[0]], geo: 'piramidal', ang: 'cerca de 107°', bp: '−33 °C', forces: 'ligação de hidrogênio, dipolo-dipolo e dispersão' },
        H2O: { name: 'H₂O · água', atoms: [at('O', [0, 0, 0], 0), at('H', T4[2], 0.96), at('H', T4[3], 0.96)], bonds: [[0, 1, 1], [0, 2, 1]], lp: [T4[0], T4[1]], geo: 'angular', ang: 'cerca de 104,5°', bp: '100 °C', forces: 'ligação de hidrogênio (duas por molécula), dipolo-dipolo e dispersão' },
        CHCl3: { name: 'CHCl₃ · clorofórmio', atoms: [at('C', [0, 0, 0], 0), at('H', T4[0], 1.09)].concat(T4.slice(1).map(v => at('Cl', v, 1.77))), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp: [], geo: 'tetraédrica', ang: 'cerca de 109,5°', bp: '61 °C', forces: 'dipolo-dipolo e dispersão' },
        CCl4: { name: 'CCl₄ · tetracloreto de carbono', atoms: [at('C', [0, 0, 0], 0)].concat(T4.map(v => at('Cl', v, 1.77))), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp: [], geo: 'tetraédrica', ang: '109,5°', bp: '77 °C', forces: 'dispersão de London (molécula grande)' },
        PCl5: { name: 'PCl₅ · pentacloreto de fósforo', atoms: [at('P', [0, 0, 0], 0), at('Cl', [0, 0, 1], 2.1), at('Cl', [0, 0, -1], 2.1)].concat(T3.map(v => at('Cl', v, 2.02))), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]], lp: [], geo: 'bipirâmide trigonal', ang: '90° e 120°', bp: 'sublima por volta de 160 °C', forces: 'dispersão de London' },
        SF6: { name: 'SF₆ · hexafluoreto de enxofre', atoms: [at('S', [0, 0, 0], 0)].concat([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(v => at('F', v, 1.56))), bonds: [1, 2, 3, 4, 5, 6].map(i => [0, i, 1]), lp: [], geo: 'octaédrica', ang: '90°', bp: 'sublima a −64 °C', forces: 'dispersão de London' }
    };
    function initGeometria(root) {
        const S = frame(root, 'ge-',
            select('ge-m', 'Molécula', Object.keys(MOL).map(k => [k, MOL[k].name]), 'H2O') +
            check('ge-dip', 'mostrar setas de dipolo (cada ligação e a soma)', true) + check('ge-lp', 'mostrar pares isolados', true) + check('ge-spin', 'girar sozinha', true),
            [['Leitura.', 'Arraste para girar. Cada seta fina aponta do átomo menos para o mais eletronegativo, com tamanho proporcional a Δχ. A seta grossa é a soma: se ela some, a molécula é apolar, mesmo com ligações polares.'],
             ['Experimente.', 'Compare CO₂ com SO₂, e CCl₄ com CHCl₃. Depois olhe o ponto de ebulição: o CCl₄, apolar, ferve acima do CHCl₃, polar. A dispersão de uma molécula grande pode vencer o dipolo.']], true);
        const cv = S('cv'); const st = { ax: 0.5, ay: -0.4, drag: null };
        const P = () => ({ m: MOL[S('m').value], dip: S('dip').checked, lp: S('lp').checked, spin: S('spin').checked });
        function proj(v, W, H, sc) { const ca = Math.cos(st.ay), sa = Math.sin(st.ay), cb = Math.cos(st.ax), sb = Math.sin(st.ax); let x = v[0] * ca + v[2] * sa, z = -v[0] * sa + v[2] * ca, y = v[1] * cb - z * sb; z = v[1] * sb + z * cb; const f = 6 / (6 - z); return { x: W / 2 + x * sc * f, y: H * 0.46 - y * sc * f, z, f }; }
        function dipoles(m) {
            const out = [], sum = [0, 0, 0];
            m.bonds.forEach(([i, j]) => {
                const A = m.atoms[i], B = m.atoms[j], ea = bySym(A.el).en, eb = bySym(B.el).en, d = eb - ea; if (Math.abs(d) < 0.05) return;
                const dir = [B.x - A.x, B.y - A.y, B.z - A.z], L = Math.hypot(...dir), u = dir.map(x => x / L * d); /* aponta para o mais eletronegativo */
                out.push({ mid: [(A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2], u });
                sum[0] += u[0]; sum[1] += u[1]; sum[2] += u[2];
            });
            /* pares isolados também contribuem para o dipolo (aproximação qualitativa) */
            m.lp.forEach(v => { sum[0] += v[0] * 0.5; sum[1] += v[1] * 0.5; sum[2] += v[2] * 0.5; });
            return { out, sum, mag: Math.hypot(...sum) };
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, p = P(), m = p.m;
            const sc = Math.min(W, H) * 0.28, items = [];
            m.atoms.forEach((a, i) => items.push({ t: 'a', i, q: proj([a.x, a.y, a.z], W, H, sc), a }));
            m.bonds.forEach(([i, j, o]) => { const A = m.atoms[i], B = m.atoms[j]; items.push({ t: 'b', q: proj([(A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2], W, H, sc), qa: proj([A.x, A.y, A.z], W, H, sc), qb: proj([B.x, B.y, B.z], W, H, sc), o }); });
            if (p.lp) m.lp.forEach(v => items.push({ t: 'l', q: proj(v.map(x => x * 0.85), W, H, sc), c0: proj([0, 0, 0], W, H, sc) }));
            items.sort((a, b) => a.q.z - b.q.z);
            items.forEach(it => {
                if (it.t === 'b') { const dx = it.qb.x - it.qa.x, dy = it.qb.y - it.qa.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; for (let k = 0; k < it.o; k++) { const off = (k - (it.o - 1) / 2) * 6; c.strokeStyle = '#cbd5e1'; c.lineWidth = 3; c.beginPath(); c.moveTo(it.qa.x + nx * off, it.qa.y + ny * off); c.lineTo(it.qb.x + nx * off, it.qb.y + ny * off); c.stroke(); } }
                else if (it.t === 'l') { c.fillStyle = 'rgba(167,139,250,.28)'; c.beginPath(); c.ellipse(it.q.x, it.q.y, 16 * it.q.f, 11 * it.q.f, Math.atan2(it.q.y - it.c0.y, it.q.x - it.c0.x), 0, TAU); c.fill(); ['-1', '1'].forEach(s => { c.fillStyle = '#c4b5fd'; c.beginPath(); c.arc(it.q.x + +s * 4, it.q.y, 2.4, 0, TAU); c.fill(); }); }
                else { const e = bySym(it.a.el), r = clamp((e.rc || 60) * 0.2, 9, 24) * it.q.f; ball(c, it.q.x, it.q.y, r, CPK[it.a.el] || '#94a3b8'); ink(c, it.a.el, it.q.x, it.q.y, it.a.el === 'C' ? '#f8fafc' : '#0f172a', F(800, 11)); }
            });
            const D = dipoles(m);
            if (p.dip) {
                D.out.forEach(d => { const a = proj(d.mid.map((x, k) => x - d.u[k] * 0.18), W, H, sc), b = proj(d.mid.map((x, k) => x + d.u[k] * 0.18), W, H, sc); K.arrowPx(c, a.x, a.y - 14, b.x, b.y - 14, '#facc15', 1.8); });
                if (D.mag > 0.08) { const o = proj([0, 0, 0], W, H, sc), e = proj(D.sum.map(x => x / D.mag * 1.6), W, H, sc); K.arrowPx(c, o.x, o.y, e.x, e.y, '#f472b6', 4); label(c, 'dipolo total', e.x + 8, e.y, '#f472b6', F(700, 12)); }
                else label(c, 'as setas se cancelam: dipolo total zero', W / 2, H - 24, '#34d399', F(700, 12), 'center');
            }
            label(c, m.name, 14, 20, '#e2e8f0', F(700, 14));
            readout(m, D);
        }
        function readout(m, D) {
            const polar = D.mag > 0.08;
            S('out').innerHTML = cell('Geometria', m.geo) + cell('Ângulo de ligação', m.ang) + cell('Pares isolados no átomo central', String(m.lp.length)) +
                cell('Molécula', '<span style="color:' + (polar ? '#f472b6' : '#34d399') + '">' + (polar ? 'polar' : 'apolar') + '</span>') +
                cell('Forças entre as moléculas', m.forces, true) + cell('Ponto de ebulição (1 atm)', m.bp, true);
        }
        const anim = animator(cv, dt => { if (P().spin && !st.drag) st.ay += dt * 0.5; draw(); });
        cv.addEventListener('pointerdown', e => { st.drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
        cv.addEventListener('pointermove', e => { if (!st.drag) return; st.ay += (e.clientX - st.drag[0]) * 0.01; st.ax = clamp(st.ax + (e.clientY - st.drag[1]) * 0.01, -1.5, 1.5); st.drag = [e.clientX, e.clientY]; draw(); });
        cv.addEventListener('pointerup', () => { st.drag = null; });
        S('m').addEventListener('change', draw); ['dip', 'lp', 'spin'].forEach(k => S(k).addEventListener('change', draw));
        observe(cv, draw); anim.start();
        return () => { draw(); anim.kick(); };
    }

    /* =================== BALANCEAMENTO =================== */
    const RX = [
        { n: 'Formação da água', r: ['H2', 'O2'], p: ['H2O'], k: [2, 1, 2] },
        { n: 'Queima do metano (gás natural)', r: ['CH4', 'O2'], p: ['CO2', 'H2O'], k: [1, 2, 1, 2] },
        { n: 'Queima do propano (gás de cozinha)', r: ['C3H8', 'O2'], p: ['CO2', 'H2O'], k: [1, 5, 3, 4] },
        { n: 'Queima do etanol', r: ['C2H6O', 'O2'], p: ['CO2', 'H2O'], k: [1, 3, 2, 3] },
        { n: 'Respiração celular (glicose)', r: ['C6H12O6', 'O2'], p: ['CO2', 'H2O'], k: [1, 6, 6, 6] },
        { n: 'Síntese da amônia (Haber-Bosch)', r: ['N2', 'H2'], p: ['NH3'], k: [1, 3, 2] },
        { n: 'Ferrugem (simplificada)', r: ['Fe', 'O2'], p: ['Fe2O3'], k: [4, 3, 2] },
        { n: 'Alto-forno: minério a ferro', r: ['Fe2O3', 'CO'], p: ['Fe', 'CO2'], k: [1, 3, 2, 3] },
        { n: 'Calcário e ácido (chuva ácida, simplificada)', r: ['CaCO3', 'HCl'], p: ['CaCl2', 'H2O', 'CO2'], k: [1, 2, 1, 1, 1] },
        { n: 'Alumínio e ácido clorídrico', r: ['Al', 'HCl'], p: ['AlCl3', 'H2'], k: [2, 6, 2, 3] },
        { n: 'Neutralização do ácido fosfórico', r: ['H3PO4', 'Ca(OH)2'], p: ['Ca3(PO4)2', 'H2O'], k: [2, 3, 1, 6] },
        { n: 'Bicarbonato aquecido (fermento)', r: ['NaHCO3'], p: ['Na2CO3', 'H2O', 'CO2'], k: [2, 1, 1, 1] },
        { n: 'Decomposição do clorato de potássio', r: ['KClO3'], p: ['KCl', 'O2'], k: [2, 2, 3] },
        { n: 'Antiácido de magnésio', r: ['Mg(OH)2', 'HCl'], p: ['MgCl2', 'H2O'], k: [1, 2, 1, 2] },
        { n: 'Fotossíntese', r: ['CO2', 'H2O'], p: ['C6H12O6', 'O2'], k: [6, 6, 1, 6] }
    ];
    function initBalanceamento(root) {
        const S = frame(root, 'ba-',
            select('ba-rx', 'Reação', RX.map((x, i) => [i, x.n]), 1) +
            '<div class="ctl"><label>Coeficientes</label><div id="ba-co" style="display:flex;flex-wrap:wrap;gap:8px"></div></div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + button('ba-hint', 'fa-lightbulb', 'Dica') + button('ba-ans', 'fa-eye', 'Resposta') + button('ba-reset', 'fa-rotate-left', 'Zerar') + '</div>',
            [['Leitura.', 'Cada linha é um elemento: à esquerda, os átomos nos reagentes; à direita, nos produtos. A equação está balanceada quando todas as linhas ficam iguais, com os menores coeficientes inteiros.'],
             ['Método.', 'Comece pelo elemento que aparece numa só substância de cada lado (em geral o metal ou o carbono), depois o hidrogênio e por último o oxigênio. Só os coeficientes mudam; os índices das fórmulas nunca.']], false);
        const cv = S('cv'); let co = [], hintMsg = '';
        const rx = () => RX[+S('rx').value];
        function build() {
            const x = rx(), all = x.r.concat(x.p); co = all.map(() => 1); hintMsg = '';
            S('co').innerHTML = all.map((f, i) => '<label style="display:flex;align-items:center;gap:4px;font-size:.86rem">' + (i === x.r.length ? '<b style="margin-right:4px">→</b>' : '') + '<input type="number" min="1" max="20" value="1" data-i="' + i + '" style="width:3.2em;padding:4px;border-radius:6px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"> ' + pretty(f) + '</label>').join('');
            S('co').querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => { co[+inp.dataset.i] = clamp(Math.round(+inp.value) || 1, 1, 20); hintMsg = ''; draw(); }));
            draw();
        }
        function count() {
            const x = rx(), L = {}, R = {};
            x.r.forEach((f, i) => { const c = K.parseFormula(f); for (const k in c) L[k] = (L[k] || 0) + c[k] * co[i]; });
            x.p.forEach((f, j) => { const c = K.parseFormula(f), i = x.r.length + j; for (const k in c) R[k] = (R[k] || 0) + c[k] * co[i]; });
            const els = Object.keys(L).concat(Object.keys(R)).filter((v, i, a) => a.indexOf(v) === i);
            return { L, R, els };
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, x = rx(), { L, R, els } = count();
            const eq = x.r.map((f, i) => (co[i] > 1 ? co[i] + ' ' : '') + pretty(f)).join(' + ') + '  →  ' + x.p.map((f, j) => (co[x.r.length + j] > 1 ? co[x.r.length + j] + ' ' : '') + pretty(f)).join(' + ');
            label(c, eq, W / 2, 28, '#e2e8f0', F(700, Math.min(18, W / eq.length * 1.6)), 'center');
            const top = 64, rowH = Math.min(52, (H - top - 30) / els.length), mid = W / 2, maxN = Math.max(...els.map(e => Math.max(L[e] || 0, R[e] || 0)), 1), unit = Math.min(14, (W / 2 - 70) / maxN);
            els.forEach((e, k) => {
                const y = top + k * rowH + rowH / 2, l = L[e] || 0, r = R[e] || 0, ok = l === r, col = CPK[e] || '#94a3b8';
                c.fillStyle = ok ? 'rgba(52,211,153,.08)' : 'rgba(248,113,113,.08)'; c.fillRect(10, y - rowH / 2 + 3, W - 20, rowH - 6);
                for (let i = 0; i < l; i++) { const cx = mid - 30 - (i + 0.5) * unit; c.fillStyle = col; c.beginPath(); c.arc(cx, y, unit * 0.4, 0, TAU); c.fill(); }
                for (let i = 0; i < r; i++) { const cx = mid + 30 + (i + 0.5) * unit; c.fillStyle = col; c.beginPath(); c.arc(cx, y, unit * 0.4, 0, TAU); c.fill(); }
                ink(c, e, mid, y, ok ? '#34d399' : '#f87171', F(800, 14));
                label(c, String(l), 20, y, '#cbd5e1', F(700, 12, true)); label(c, String(r), W - 20, y, '#cbd5e1', F(700, 12, true), 'right');
            });
            readout(L, R, els);
        }
        function readout(L, R, els) {
            const x = rx(), bal = els.every(e => L[e] === R[e]);
            const g = co.reduce((a, b) => gcd(a, b)), minimal = bal && g === 1;
            const correct = x.k.every((v, i) => v === co[i]);
            S('out').innerHTML = cell('Situação', bal ? (minimal ? '<span style="color:#34d399">balanceada' + (correct ? '' : ' (outra combinação válida)') + '</span>' : '<span style="color:#facc15">balanceada, mas dá para dividir tudo por ' + g + '</span>') : '<span style="color:#f87171">ainda não: ' + els.filter(e => L[e] !== R[e]).join(', ') + ' diferentes</span>', true) +
                cell('Átomos nos reagentes', String(els.reduce((s, e) => s + (L[e] || 0), 0))) + cell('Átomos nos produtos', String(els.reduce((s, e) => s + (R[e] || 0), 0))) +
                (hintMsg ? cell('Dica', hintMsg, true) : '');
        }
        S('rx').addEventListener('change', build);
        S('reset').addEventListener('click', build);
        S('ans').addEventListener('click', () => { const x = rx(); co = x.k.slice(); S('co').querySelectorAll('input').forEach((inp, i) => { inp.value = co[i]; }); hintMsg = ''; draw(); });
        S('hint').addEventListener('click', () => {
            const x = rx(), all = x.r.concat(x.p), i = co.findIndex((v, k) => v !== x.k[k]);
            hintMsg = i < 0 ? 'Já está igual à resposta.' : 'O coeficiente de ' + pretty(all[i]) + ' é ' + x.k[i] + '.';
            draw();
        });
        observe(cv, draw); build();
        return draw;
    }

    return { init: { atomo: initAtomo, periodicas: initPeriodicas, ligacoes: initLigacoes, geometria: initGeometria, balanceamento: initBalanceamento }, RX };
})();
