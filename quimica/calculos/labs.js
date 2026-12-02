/* Cálculos Químicos e Soluções: simuladores Massa molar, Estequiometria, Soluções, Diluição e Titulação.
   Usa o kit compartilhado MATH.qk (quimica/lab-kit.js). */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';
    const K = MATH.qk, { clamp, F, nf, sci, pretty, label, ink, cell, seg, radio, slider, select, check, button, frame, animator, observe, graphFrame, plotLine, CPK } = K;
    const TAU = Math.PI * 2, NA = 6.02214076e23;
    const $ = (s, r) => r.querySelector(s);
    const elCol = s => CPK[s] || ['#a78bfa', '#f472b6', '#2dd4bf', '#fb923c', '#60a5fa'][s.charCodeAt(0) % 5];

    /* =================== MASSA MOLAR E MOL =================== */
    function initMol(root) {
        const S = frame(root, 'mo-',
            K.seg('mo-mode', [['mm', 'massa molar e conversões'], ['emp', 'fórmula mínima a partir de %']], 'mm') +
            '<div id="mo-mm"><div class="ctl"><label for="mo-f">Fórmula (ex.: H2O, Ca(OH)2, CuSO4·5H2O)</label><input id="mo-f" type="text" value="C6H12O6" autocomplete="off" spellcheck="false" style="width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--bg2);color:var(--text);font-family:var(--mono)"></div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + ['H2O', 'NaCl', 'CO2', 'C12H22O11', 'Al2(SO4)3', 'CuSO4·5H2O', 'C9H8O4', 'CO(NH2)2'].map(f => '<button class="btn small" type="button" data-f="' + f + '">' + pretty(f) + '</button>').join('') + '</div>' +
            '<div class="ctl"><label for="mo-m">Massa da amostra (g)</label><input id="mo-m" type="number" min="0" step="any" value="90" style="width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"></div></div>' +
            '<div id="mo-emp" hidden>' + [0, 1, 2, 3].map(i => '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><input data-es="' + i + '" type="text" value="' + ['C', 'H', 'O', ''][i] + '" placeholder="elem." style="width:4.5em;padding:6px;border-radius:8px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"> <input data-ep="' + i + '" type="number" step="any" value="' + ['40.0', '6.7', '53.3', ''][i] + '" placeholder="%" style="flex:1;padding:6px;border-radius:8px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"> %</div>').join('') +
            '<div class="ctl"><label for="mo-M">Massa molar medida (g/mol, opcional)</label><input id="mo-M" type="number" step="any" value="180" style="width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"></div></div>',
            [['Leitura.', 'A massa molar é a soma das massas atômicas da fórmula (valores da IUPAC). A barra mostra quanto da massa vem de cada elemento. Com a massa da amostra, o simulador faz n = m/M e N = n · Nₐ.'],
             ['Fórmula mínima.', 'Suponha 100 g: as porcentagens viram gramas; divida cada uma pela massa atômica; divida tudo pelo menor; se não der inteiros, multiplique por 2, 3... Com a massa molar medida, sai a fórmula molecular.']], false);
        const cv = S('cv');
        const mode = () => radio(root, 'mo-mode');
        function calcMM() {
            let comp, err = null; try { comp = K.parseFormula(S('f').value); } catch (e) { err = e.message; }
            return { comp, err };
        }
        function empirical() {
            const rows = [0, 1, 2, 3].map(i => [root.querySelector('[data-es="' + i + '"]').value.trim(), +root.querySelector('[data-ep="' + i + '"]').value]).filter(r => r[0] && r[1] > 0);
            for (const r of rows) if (!(r[0] in K.MASS)) return { err: 'elemento desconhecido: ' + r[0] };
            if (!rows.length) return { err: 'preencha ao menos um elemento' };
            const sum = rows.reduce((s, r) => s + r[1], 0);
            const mol = rows.map(r => [r[0], r[1] / K.MASS[r[0]]]), mn = Math.min(...mol.map(r => r[1]));
            const ratio = mol.map(r => [r[0], r[1] / mn]);
            let mult = 1; for (let k = 1; k <= 8; k++) { if (ratio.every(r => Math.abs(r[1] * k - Math.round(r[1] * k)) < 0.08)) { mult = k; break; } if (k === 8) mult = 0; }
            const ints = mult ? ratio.map(r => [r[0], Math.round(r[1] * mult)]) : null;
            return { rows, sum, mol, ratio, mult, ints };
        }
        const fstr = ints => ints.map(([s, n]) => s + (n > 1 ? n : '')).join('');
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg;
            S('mm').hidden = mode() !== 'mm'; S('emp').hidden = mode() !== 'emp';
            let parts = null, title = '';
            if (mode() === 'mm') {
                const { comp, err } = calcMM();
                if (err) { label(c, 'Fórmula inválida: ' + err, W / 2, H / 2, '#f87171', F(700, 14), 'center'); S('out').innerHTML = cell('Erro', err, true); return; }
                const M = K.molarMass(comp); parts = Object.keys(comp).map(s => [s, comp[s], comp[s] * K.MASS[s] / M]); title = pretty(S('f').value.replace(/\s+/g, ''));
                const m = Math.max(0, +S('m').value || 0), n = m / M;
                S('out').innerHTML = cell('Massa molar', nf(M, 2) + ' g/mol') + cell('Quantidade', n ? sci(n, 3) + ' mol' : '—') +
                    cell('Partículas (fórmulas ou moléculas)', n ? sci(n * NA, 3) : '—', true) +
                    cell('Composição em massa', parts.map(p => p[0] + ' ' + nf(p[2] * 100, 1) + '%').join(' · '), true) +
                    cell('Conta', Object.keys(comp).map(s => (comp[s] > 1 ? comp[s] + ' × ' : '') + nf(K.MASS[s], 3)).join(' + ') + ' = ' + nf(M, 2), true);
            } else {
                const r = empirical();
                if (r.err) { label(c, r.err, W / 2, H / 2, '#f87171', F(700, 14), 'center'); S('out').innerHTML = cell('Erro', r.err, true); return; }
                const Mexp = +S('M').value;
                let mf = '';
                if (r.ints) { const emp = fstr(r.ints), Me = K.molarMass(emp); title = pretty(emp); if (Mexp > 0) { const k = Math.round(Mexp / Me); mf = k >= 1 && Math.abs(Mexp / Me - k) < 0.06 ? pretty(fstr(r.ints.map(([s, n]) => [s, n * k]))) + ' (k = ' + k + ')' : 'a massa molar não é múltiplo inteiro da fórmula mínima (' + nf(Me, 2) + ')'; } }
                parts = r.rows.map(x => [x[0], 0, x[1] / r.sum]);
                S('out').innerHTML = cell('Soma das porcentagens', nf(r.sum, 1) + '%' + (Math.abs(r.sum - 100) > 1 ? ' (deveria dar 100%)' : '')) +
                    cell('Fórmula mínima', r.ints ? pretty(fstr(r.ints)) : 'não achei inteiros até × 8: confira os dados') +
                    cell('Mols em 100 g', r.mol.map(x => x[0] + ' ' + nf(x[1], 3)).join(' · '), true) +
                    cell('Divididos pelo menor', r.ratio.map(x => x[0] + ' ' + nf(x[1], 2)).join(' · ') + (r.mult > 1 ? ' → × ' + r.mult : ''), true) +
                    (mf ? cell('Fórmula molecular', mf, true) : '');
            }
            /* barra de composição em massa e "balança" de átomos */
            label(c, title, W / 2, 34, '#e2e8f0', F(800, 24), 'center');
            const bx = 30, bw = W - 60, by = 70; let x = bx;
            parts.forEach(p => { const w = bw * p[2]; c.fillStyle = elCol(p[0]); c.fillRect(x, by, Math.max(1, w - 2), 34); if (w > 34) ink(c, p[0] + ' ' + nf(p[2] * 100, 1) + '%', x + w / 2, by + 17, '#0f172a', F(800, 11)); x += w; });
            label(c, 'porcentagem em massa', bx, by + 50, '#64748b', F(600, 11));
            if (mode() === 'mm') {
                /* átomos da fórmula, com tamanho proporcional à massa atômica */
                const atoms = []; parts.forEach(p => { for (let i = 0; i < Math.min(p[1], 30); i++) atoms.push(p[0]); });
                const per = Math.ceil(Math.sqrt(atoms.length * 2.2)), cs = Math.min((W - 60) / per, 46);
                atoms.forEach((s, i) => { const cx = 30 + (i % per + 0.5) * cs, cy = by + 90 + Math.floor(i / per) * cs; const r = clamp(Math.sqrt(K.MASS[s]) * 2.6, 4, cs * 0.45); K.ball(c, cx, cy, r, elCol(s)); if (r > 9) ink(c, s, cx, cy, '#0f172a', F(800, 10)); });
                label(c, 'cada bola é um átomo; o tamanho segue a massa atômica (até 30 por elemento)', 30, H - 16, '#64748b', F(500, 10));
            }
        }
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); });
        root.addEventListener('change', e => { if (e.target.name === 'mo-mode') draw(); });
        root.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { S('f').value = b.dataset.f; draw(); }));
        observe(cv, draw);
        return draw;
    }

    /* =================== ESTEQUIOMETRIA =================== */
    const RXS = [
        { n: '2 H₂ + O₂ → 2 H₂O', sp: [['H2', 2, 'r'], ['O2', 1, 'r'], ['H2O', 2, 'p']], m: [4, 40] },
        { n: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', sp: [['CH4', 1, 'r'], ['O2', 2, 'r'], ['CO2', 1, 'p'], ['H2O', 2, 'p']], m: [16, 80] },
        { n: 'N₂ + 3 H₂ → 2 NH₃', sp: [['N2', 1, 'r'], ['H2', 3, 'r'], ['NH3', 2, 'p']], m: [28, 10] },
        { n: 'Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', sp: [['Fe2O3', 1, 'r'], ['CO', 3, 'r'], ['Fe', 2, 'p'], ['CO2', 3, 'p']], m: [160, 100] },
        { n: '2 Al + 3 Cl₂ → 2 AlCl₃', sp: [['Al', 2, 'r'], ['Cl2', 3, 'r'], ['AlCl3', 2, 'p']], m: [5.4, 20] },
        { n: 'CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂', sp: [['CaCO3', 1, 'r'], ['HCl', 2, 'r'], ['CaCl2', 1, 'p'], ['H2O', 1, 'p'], ['CO2', 1, 'p']], m: [10, 10] },
        { n: 'Zn + 2 HCl → ZnCl₂ + H₂', sp: [['Zn', 1, 'r'], ['HCl', 2, 'r'], ['ZnCl2', 1, 'p'], ['H2', 1, 'p']], m: [6.5, 5] },
        { n: 'C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O (etanol)', sp: [['C2H6O', 1, 'r'], ['O2', 3, 'r'], ['CO2', 2, 'p'], ['H2O', 3, 'p']], m: [46, 120] }
    ];
    function initEsteq(root) {
        const S = frame(root, 'es-',
            select('es-rx', 'Reação', RXS.map((r, i) => [i, r.n]), 0) +
            '<div class="ctl"><label for="es-a" id="es-al">Reagente 1 (g)</label><input id="es-a" type="number" min="0" step="any" style="width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"></div>' +
            '<div class="ctl"><label for="es-b" id="es-bl">Reagente 2 (g)</label><input id="es-b" type="number" min="0" step="any" style="width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--line2);background:var(--bg2);color:var(--text)"></div>' +
            slider('es-pur', 'Pureza do reagente 1 (%)', 50, 100, 1, 100) + slider('es-ren', 'Rendimento (%)', 10, 100, 1, 100) +
            button('es-stq', 'fa-scale-balanced', 'Proporção exata'),
            [['Leitura.', 'As barras da esquerda mostram as massas antes da reação; as da direita, depois. O reagente cuja barra zera primeiro é o limitante: ele decide quanto produto se forma. A parte cinza dos produtos é o que o rendimento perde.'],
             ['Experimente.', 'Use a mesma massa dos dois reagentes na formação da água: quem sobra? Aperte "Proporção exata" e veja os dois acabarem juntos. Depois baixe a pureza e o rendimento.']], false);
        const cv = S('cv');
        const rx = () => RXS[+S('rx').value];
        function setDefaults() { const r = rx(); S('a').value = r.m[0]; S('b').value = r.m[1]; S('al').textContent = pretty(r.sp[0][0]) + ' (g)'; S('bl').textContent = pretty(r.sp[1][0]) + ' (g)'; draw(); }
        function calc() {
            const r = rx(), pur = +S('pur').value / 100, ren = +S('ren').value / 100;
            const mA = Math.max(0, +S('a').value || 0), mB = Math.max(0, +S('b').value || 0);
            const M = r.sp.map(s => K.molarMass(s[0]));
            const nA = mA * pur / M[0], nB = mB / M[1];
            const xA = nA / r.sp[0][1], xB = nB / r.sp[1][1], x = Math.min(xA, xB);
            const lim = xA < xB - 1e-12 ? 0 : xB < xA - 1e-12 ? 1 : -1;
            const before = r.sp.map((s, i) => i === 0 ? mA : i === 1 ? mB : 0);
            const after = r.sp.map((s, i) => s[2] === 'r' ? before[i] - x * s[1] * M[i] : x * s[1] * M[i] * ren);
            const theo = r.sp.map((s, i) => s[2] === 'p' ? x * s[1] * M[i] : 0);
            return { r, M, nA, nB, x, lim, before, after, theo, pur, ren, imp: mA * (1 - pur) };
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, d = calc(), r = d.r;
            label(c, r.n, W / 2, 24, '#e2e8f0', F(700, 15), 'center');
            const mx = Math.max(...d.before, ...d.theo, 1), n = r.sp.length, top = 58, bh = H - top - 70, colW = (W - 40) / 2;
            ['Antes', 'Depois'].forEach((t, k) => label(c, t, 20 + colW * k + colW / 2, top - 8, '#94a3b8', F(700, 12), 'center'));
            const bw = Math.min(40, colW / n - 10);
            r.sp.forEach((s, i) => {
                [0, 1].forEach(k => {
                    const x0 = 20 + colW * k + (i + 0.5) * (colW / n) - bw / 2, v = k ? d.after[i] : d.before[i], h = v / mx * bh;
                    const col = s[2] === 'r' ? (i === 0 ? '#60a5fa' : '#f472b6') : '#34d399';
                    c.fillStyle = 'rgba(148,163,184,.08)'; c.fillRect(x0, top, bw, bh);
                    if (k && s[2] === 'p' && d.ren < 1) { const ht = d.theo[i] / mx * bh; c.fillStyle = 'rgba(148,163,184,.35)'; c.fillRect(x0, top + bh - ht, bw, ht); }
                    c.fillStyle = col; c.fillRect(x0, top + bh - h, bw, h);
                    if (k === 0 && i === 0 && d.pur < 1) { const hi = d.imp / mx * bh; c.fillStyle = 'rgba(250,204,21,.6)'; c.fillRect(x0, top + bh - h, bw, hi); }
                    ink(c, pretty(s[0]), x0 + bw / 2, top + bh + 14, '#cbd5e1', F(700, 11));
                    label(c, nf(v, v < 10 ? 2 : 1) + ' g', x0 + bw / 2, top + bh - h - 9, '#e2e8f0', F(600, 10, true), 'center');
                    if (k && d.lim === i) label(c, 'limitante', x0 + bw / 2, top + bh + 30, '#facc15', F(800, 11), 'center');
                });
            });
            c.strokeStyle = 'rgba(148,163,184,.25)'; c.beginPath(); c.moveTo(20 + colW, top - 4); c.lineTo(20 + colW, top + bh + 36); c.stroke();
            if (d.pur < 1) label(c, 'amarelo: impureza do reagente 1 (não reage)', 20, H - 14, '#facc15', F(600, 10));
            const lim = d.lim < 0 ? 'nenhum: proporção exata' : pretty(r.sp[d.lim][0]);
            const exc = d.lim < 0 ? '—' : pretty(r.sp[1 - d.lim][0]) + ': sobram ' + nf(d.after[1 - d.lim] - (1 - d.lim === 0 ? d.imp : 0), 2) + ' g';
            S('out').innerHTML = cell('Mols disponíveis', pretty(r.sp[0][0]) + ' ' + sci(d.nA, 3) + ' · ' + pretty(r.sp[1][0]) + ' ' + sci(d.nB, 3), true) +
                cell('Limitante', lim) + cell('Excesso', exc) +
                r.sp.filter(s => s[2] === 'p').map(s => { const i = r.sp.indexOf(s); return cell(pretty(s[0]) + ' (teórico → real)', nf(d.theo[i], 2) + ' g → ' + nf(d.after[i], 2) + ' g'); }).join('') +
                cell('Conservação da massa (100% de rendimento)', 'reagem ' + nf(d.x * (r.sp[0][1] * d.M[0] + r.sp[1][1] * d.M[1]), 2) + ' g · formam-se ' + nf(d.theo.reduce((a, b) => a + b, 0), 2) + ' g', true);
        }
        S('rx').addEventListener('change', setDefaults);
        ['a', 'b', 'pur', 'ren'].forEach(k => S(k).addEventListener('input', () => { if (k === 'pur') S('purv').textContent = S('pur').value + '%'; if (k === 'ren') S('renv').textContent = S('ren').value + '%'; draw(); }));
        S('stq').addEventListener('click', () => { const r = rx(), pur = +S('pur').value / 100, M = r.sp.map(s => K.molarMass(s[0])); const nA = (+S('a').value || 0) * pur / M[0]; S('b').value = +(nA / r.sp[0][1] * r.sp[1][1] * M[1]).toFixed(3); draw(); });
        S('purv').textContent = '100%'; S('renv').textContent = '100%';
        observe(cv, draw); setDefaults();
        return draw;
    }

    /* =================== SOLUÇÕES =================== */
    /* solubilidade em g por 100 g de água (tabelas usuais de referência) */
    const SOLUB = {
        NaCl: { n: 'cloreto de sódio (NaCl)', T: [0, 20, 40, 60, 80, 100], s: [35.7, 36.0, 36.6, 37.3, 38.4, 39.8], col: '#e2e8f0', f: 'NaCl' },
        KNO3: { n: 'nitrato de potássio (KNO₃)', T: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], s: [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169, 202, 246], col: '#f8fafc', f: 'KNO3' },
        sac: { n: 'sacarose (açúcar)', T: [0, 20, 40, 60, 80, 100], s: [179, 204, 238, 287, 362, 487], col: '#fef3c7', f: 'C12H22O11' }
    };
    const CONC = { NaCl: 'cloreto de sódio (NaCl)', 'C6H12O6': 'glicose (C₆H₁₂O₆)', KCl: 'cloreto de potássio (KCl)', NaOH: 'hidróxido de sódio (NaOH)', NaHCO3: 'bicarbonato de sódio (NaHCO₃)', 'CuSO4·5H2O': 'sulfato de cobre penta-hidratado (azul)' };
    const interp = (T, xs, ys) => { for (let i = 1; i < xs.length; i++) if (T <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (T - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
    function initSolucao(root) {
        const S = frame(root, 'so-',
            K.seg('so-mode', [['sol', 'solubilidade'], ['conc', 'concentração']], 'sol') +
            '<div id="so-a">' + select('so-s', 'Soluto', Object.keys(SOLUB).map(k => [k, SOLUB[k].n]), 'KNO3') +
            slider('so-t', 'Temperatura (°C)', 0, 100, 1, 20) + slider('so-w', 'Água (g)', 50, 300, 10, 100) + slider('so-m', 'Soluto adicionado (g)', 0, 400, 1, 40) + '</div>' +
            '<div id="so-b" hidden>' + select('so-c', 'Soluto', Object.keys(CONC).map(k => [k, CONC[k]]), 'NaCl') +
            slider('so-mm', 'Massa de soluto (g)', 0.1, 50, 0.1, 9) + slider('so-v', 'Volume final da solução (mL)', 50, 1000, 10, 1000) + '</div>',
            [['Leitura.', 'No modo solubilidade, o ponto no gráfico é a sua solução (gramas de soluto por 100 g de água, na temperatura escolhida). Abaixo da curva: insaturada. Acima: o excesso vai para o fundo. No modo concentração, a mesma solução aparece em g/L, mol/L, % m/v e ppm.'],
             ['Experimente.', 'Sature a água com nitrato de potássio a 60 °C e esfrie até 20 °C: veja quanto cristaliza. Compare com o sal de cozinha, que quase não muda. No modo concentração, monte o soro fisiológico: 9 g em 1 000 mL.']], true);
        const cv = S('cv');
        const mode = () => radio(root, 'so-mode');
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg;
            S('a').hidden = mode() !== 'sol'; S('b').hidden = mode() !== 'conc';
            if (mode() === 'sol') drawSol(c, W, H); else drawConc(c, W, H);
        }
        function beaker(c, x, y, w, h, fill, frac, colDiss, nDots, crystals, dotCol) {
            c.save();
            c.fillStyle = fill; c.fillRect(x, y + h * (1 - frac), w, h * frac);
            const r = K.rng(7);
            for (let i = 0; i < nDots; i++) { c.fillStyle = dotCol || colDiss; c.globalAlpha = 0.85; c.beginPath(); c.arc(x + 6 + r() * (w - 12), y + h * (1 - frac) + 6 + r() * (h * frac - 12), 2, 0, TAU); c.fill(); }
            c.globalAlpha = 1;
            for (let i = 0; i < crystals; i++) { const cx = x + 8 + (i * 37 % (w - 16)), cy = y + h - 5 - Math.floor(i / ((w - 16) / 9)) * 6; c.fillStyle = '#f8fafc'; c.fillRect(cx, cy - 4, 7, 5); }
            c.strokeStyle = 'rgba(203,213,225,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 4, y - 6); c.lineTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, y); c.lineTo(x + w + 4, y - 6); c.stroke();
            c.restore();
        }
        function drawSol(c, W, H) {
            const d = SOLUB[S('s').value], T = +S('t').value, w = +S('w').value, m = +S('m').value;
            S('tv').textContent = T + ' °C'; S('wv').textContent = w + ' g'; S('mv').textContent = m + ' g';
            const s100 = interp(T, d.T, d.s), cap = s100 * w / 100, diss = Math.min(m, cap), ex = m - diss, per100 = m / w * 100;
            const bx = 24, bw = Math.min(170, W * 0.3), bh = H * 0.55, by = H * 0.3;
            beaker(c, bx, by, bw, bh, 'rgba(56,189,248,.22)', 0.85, '#bae6fd', Math.min(220, Math.round(diss / Math.max(cap, 1) * 160)), Math.min(120, Math.round(ex / 2)));
            label(c, ex > 0.05 ? 'saturada, com corpo de fundo' : diss > cap * 0.98 ? 'saturada' : 'insaturada', bx + bw / 2, by - 24, ex > 0.05 ? '#facc15' : '#34d399', F(700, 12), 'center');
            const R = { x: bx + bw + 24, y: 14, w: W - bx - bw - 34, h: H - 28 }, ymax = Math.max(...d.s) * 1.1;
            const g = graphFrame(c, R, 'temperatura (°C)', 'g de soluto por 100 g de água', 0, 100, 0, ymax > 300 ? 500 : ymax > 100 ? 250 : 50, { xstep: 20, xd: 0, ystep: ymax > 300 ? 100 : ymax > 100 ? 50 : 10, yd: 0 });
            Object.keys(SOLUB).forEach(k => { const q = SOLUB[k]; const pts = []; for (let t = 0; t <= 100; t += 2) pts.push([t, interp(t, q.T, q.s)]); plotLine(c, g, pts, k === S('s').value ? '#38bdf8' : 'rgba(148,163,184,.3)', k === S('s').value ? 2.5 : 1.2); });
            const yTop = ymax > 300 ? 500 : ymax > 100 ? 250 : 50, yp = Math.min(per100, yTop);
            c.fillStyle = per100 > s100 ? '#facc15' : '#34d399'; c.beginPath(); c.arc(g.X(T), g.Y(yp), 6, 0, TAU); c.fill();
            label(c, per100 > yTop ? 'sua solução (acima do gráfico)' : 'sua solução', g.X(T) + 9, g.Y(yp), '#e2e8f0', F(600, 11));
            S('out').innerHTML = cell('Solubilidade a ' + T + ' °C', nf(s100, 1) + ' g/100 g de água') + cell('Cabem em ' + w + ' g de água', nf(cap, 1) + ' g') +
                cell('Dissolvido', nf(diss, 1) + ' g') + cell('No fundo', nf(ex, 1) + ' g') +
                cell('% em massa da solução', nf(diss / (diss + w) * 100, 1) + '%', true);
        }
        function drawConc(c, W, H) {
            const f = S('c').value, m = +S('mm').value, V = +S('v').value, M = K.molarMass(f);
            S('mmv').textContent = nf(m, 1) + ' g'; S('vv').textContent = V + ' mL';
            const gL = m / (V / 1000), molL = gL / M, pmv = m / V * 100, ppm = gL * 1000;
            const blue = f.startsWith('CuSO4'), inten = clamp(molL / 0.5, 0, 1);
            /* balão volumétrico */
            const cx = W * 0.32, base = H * 0.86, r = Math.min(W * 0.2, H * 0.28), neckW = r * 0.32, neckTop = base - r * 2 - r * 0.9;
            const fill = blue ? 'rgba(37,99,235,' + (0.12 + 0.8 * inten) + ')' : 'rgba(56,189,248,.2)';
            c.fillStyle = fill; c.beginPath(); c.arc(cx, base - r, r, 0, TAU); c.fill(); c.fillRect(cx - neckW / 2, base - r * 2 - r * 0.6, neckW, r * 0.7);
            c.strokeStyle = 'rgba(203,213,225,.7)'; c.lineWidth = 2; c.beginPath(); c.arc(cx, base - r, r, -Math.PI / 2 + 0.17, Math.PI * 1.5 - 0.17); c.stroke();
            c.beginPath(); c.moveTo(cx - neckW / 2, base - r * 2 + 3); c.lineTo(cx - neckW / 2, neckTop); c.moveTo(cx + neckW / 2, base - r * 2 + 3); c.lineTo(cx + neckW / 2, neckTop); c.stroke();
            c.strokeStyle = '#facc15'; c.beginPath(); c.moveTo(cx - neckW / 2 - 6, base - r * 2 - r * 0.6); c.lineTo(cx + neckW / 2 + 6, base - r * 2 - r * 0.6); c.stroke();
            label(c, 'marca: ' + V + ' mL', cx + neckW / 2 + 10, base - r * 2 - r * 0.6, '#facc15', F(600, 11));
            const rr = K.rng(3), dots = Math.round(clamp(molL * 300, 4, 400));
            for (let i = 0; i < dots; i++) { const a = rr() * TAU, q = Math.sqrt(rr()) * r * 0.9; c.fillStyle = blue ? '#93c5fd' : '#e2e8f0'; c.globalAlpha = 0.7; c.beginPath(); c.arc(cx + q * Math.cos(a), base - r + q * Math.sin(a), 1.8, 0, TAU); c.fill(); }
            c.globalAlpha = 1;
            const x0 = W * 0.58;
            [['g/L', nf(gL, 2)], ['mol/L', sci(molL, 3)], ['% m/v', nf(pmv, 3)], ['ppm (mg/L)', nf(ppm, 0)]].forEach((q, i) => { label(c, q[0], x0, 50 + i * 54, '#94a3b8', F(600, 12)); label(c, q[1], x0, 72 + i * 54, '#e2e8f0', F(800, 20, true)); });
            S('out').innerHTML = cell('Massa molar de ' + pretty(f), nf(M, 2) + ' g/mol') + cell('Quantidade de soluto', sci(m / M, 3) + ' mol') +
                cell('Concentração', nf(gL, 2) + ' g/L = ' + sci(molL, 3) + ' mol/L', true) + cell('Porcentagem (m/v)', nf(pmv, 3) + '%') + cell('ppm (≈ mg/L)', nf(ppm, 0)) +
                (Math.abs(gL - 9) < 0.15 && f === 'NaCl' ? cell('Reconhece?', 'é a concentração do soro fisiológico, 0,9%', true) : '') +
                (Math.abs(gL - 50) < 0.6 && f === 'C6H12O6' ? cell('Reconhece?', 'é a concentração do soro glicosado, 5%', true) : '');
        }
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); });
        root.addEventListener('change', e => { if (e.target.closest('.lab-side')) draw(); });
        observe(cv, draw);
        return draw;
    }

    /* =================== DILUIÇÃO =================== */
    const STOCK = { cu: { n: 'sulfato de cobre (azul)', rgb: [37, 99, 235], k: 1 }, mn: { n: 'permanganato de potássio (violeta)', rgb: [147, 51, 234], k: 60 }, cor: { n: 'corante alimentício (vermelho)', rgb: [220, 38, 38], k: 30 } };
    function initDiluicao(root) {
        const S = frame(root, 'di-',
            select('di-s', 'Solução estoque', Object.keys(STOCK).map(k => [k, STOCK[k].n]), 'cu') +
            slider('di-k', 'Concentração do estoque (mol/L)', 0.01, 1, 0.01, 0.5) +
            select('di-p', 'Volume pipetado (pipeta volumétrica)', [[1, '1,00 mL'], [2, '2,00 mL'], [5, '5,00 mL'], [10, '10,00 mL'], [20, '20,00 mL'], [25, '25,00 mL'], [50, '50,00 mL']], 10) +
            select('di-b', 'Balão volumétrico', [[50, '50 mL'], [100, '100 mL'], [250, '250 mL'], [500, '500 mL'], [1000, '1 000 mL']], 100) +
            slider('di-n', 'Quantas diluições em série', 1, 4, 1, 1),
            [['Leitura.', 'Cada balão recebe o volume pipetado do anterior e é completado até a marca. A quantidade de soluto que entra no balão se mantém; a concentração cai pelo fator V₂/V₁. Em série, os fatores se multiplicam.'],
             ['Experimente.', 'Faça uma diluição 1 : 10 (10 mL até 100 mL) três vezes seguidas: o fator total é 1 000. Com o sulfato de cobre, a cor some aos olhos bem antes de o soluto sumir: cor não é medida de concentração muito baixa.']], true);
        const cv = S('cv');
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg;
            const st = STOCK[S('s').value], C0 = +S('k').value, v1 = +S('p').value, v2 = +S('b').value, N = +S('n').value;
            S('kv').textContent = nf(C0, 2); S('nv').textContent = N;
            const ok = v1 < v2;
            const concs = [C0]; for (let i = 0; i < N; i++) concs.push(ok ? concs[i] * v1 / v2 : concs[i]);
            const slots = N + 1, sw = (W - 20) / slots;
            concs.forEach((cc, i) => {
                const cx = 10 + sw * (i + 0.5), base = H * 0.68, r = Math.min(sw * 0.33, H * 0.18);
                const a = clamp(1 - Math.exp(-cc * st.k * 6), 0, 0.95);
                c.fillStyle = 'rgba(' + st.rgb.join(',') + ',' + (0.04 + a) + ')';
                if (i === 0) { c.fillRect(cx - r * 0.8, base - r * 2.2, r * 1.6, r * 2.2); c.strokeStyle = 'rgba(203,213,225,.7)'; c.lineWidth = 2; c.strokeRect(cx - r * 0.8, base - r * 2.2, r * 1.6, r * 2.2); label(c, 'estoque', cx, base + 18, '#94a3b8', F(600, 11), 'center'); }
                else {
                    c.beginPath(); c.arc(cx, base - r, r, 0, TAU); c.fill(); c.fillRect(cx - r * 0.18, base - r * 2.7, r * 0.36, r * 0.75);
                    c.strokeStyle = 'rgba(203,213,225,.7)'; c.lineWidth = 2; c.beginPath(); c.arc(cx, base - r, r, 0, TAU); c.stroke(); c.strokeRect(cx - r * 0.18, base - r * 2.7, r * 0.36, r * 0.75);
                    label(c, 'balão ' + i + ' · ' + v2 + ' mL', cx, base + 18, '#94a3b8', F(600, 11), 'center');
                    K.arrowPx(c, cx - sw + r * 0.9, base - r * 2.4, cx - r * 0.4, base - r * 2.6, '#facc15', 1.6);
                    label(c, v1 + ' mL', cx - sw / 2, base - r * 2.75, '#facc15', F(700, 10), 'center');
                }
                label(c, sci(cc, 3) + ' mol/L', cx, base + 38, '#e2e8f0', F(700, 11, true), 'center');
                label(c, a < 0.06 ? 'cor quase invisível' : '', cx, base + 56, '#64748b', F(500, 10), 'center');
            });
            const f = v2 / v1, ft = Math.pow(f, N), nFinal = concs[N] * v2 / 1000;
            S('out').innerHTML = ok ? cell('Fator de cada diluição', '1 : ' + nf(f, 2)) + cell('Fator total', '1 : ' + nf(ft, 0)) +
                cell('Concentração final', sci(concs[N], 3) + ' mol/L', true) +
                cell('Conta de cada etapa', 'C₂ = C₁ · V₁/V₂ = C₁ · ' + v1 + '/' + v2, true) +
                cell('Soluto no último balão', sci(nFinal, 3) + ' mol') : cell('Atenção', 'o volume pipetado precisa ser menor que o balão', true);
        }
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); });
        root.addEventListener('change', e => { if (e.target.closest('.lab-side')) draw(); });
        observe(cv, draw);
        return draw;
    }

    /* =================== TITULAÇÃO =================== */
    const ACIDS = { hcl: { n: 'ácido clorídrico (forte)', pKa: null }, ac: { n: 'ácido acético (fraco, vinagre)', pKa: 4.76 } };
    function initTitulacao(root) {
        const S = frame(root, 'ti-',
            select('ti-a', 'Ácido no erlenmeyer', Object.keys(ACIDS).map(k => [k, ACIDS[k].n]), 'ac') +
            slider('ti-ca', 'Concentração do ácido (mol/L)', 0.02, 0.2, 0.01, 0.1) +
            select('ti-va', 'Volume do ácido (pipeta)', [[10, '10,00 mL'], [20, '20,00 mL'], [25, '25,00 mL']], 25) +
            slider('ti-cb', 'NaOH na bureta (mol/L)', 0.05, 0.2, 0.01, 0.1) +
            select('ti-ind', 'Indicador', [['fenolftaleina', 'fenolftaleína'], ['bromotimol', 'azul de bromotimol'], ['metila', 'alaranjado de metila']], 'fenolftaleina') +
            slider('ti-v', 'Volume de NaOH adicionado (mL)', 0, 50, 0.05, 0) +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' + button('ti-p1', 'fa-plus', '1 mL') + button('ti-p01', 'fa-plus', '0,1 mL') + button('ti-auto', 'fa-play', 'Gotejar') + button('ti-z', 'fa-rotate-left', 'Recomeçar') + '</div>',
            [['Leitura.', 'O pH é calculado pelo balanço de cargas a cada volume (ácido acético com Ka = 1,75 × 10⁻⁵, a 25 °C). A linha tracejada marca o ponto de equivalência. A faixa colorida no gráfico é a faixa de viragem do indicador escolhido.'],
             ['Experimente.', 'Com ácido acético, compare a fenolftaleína com o alaranjado de metila: o alaranjado vira cedo demais. Com HCl, os três indicadores caem dentro do salto. Pare na primeira cor permanente e veja quanto o resultado se afasta do valor real.']], true);
        const cv = S('cv'); let auto = false;
        const P = () => ({ a: S('a').value, ca: +S('ca').value, va: +S('va').value, cb: +S('cb').value, ind: S('ind').value, v: +S('v').value });
        function phAt(p, vb) {
            const V = (p.va + vb) / 1000, CA = p.ca * p.va / 1000 / V, CB = p.cb * vb / 1000 / V;
            return ACIDS[p.a].pKa === null ? K.pH({ Ca: CA, Cb: CB }) : K.pH({ Cb: CB, weak: [{ kind: 'acid', C: CA, pKa: ACIDS[p.a].pKa }] });
        }
        function draw() {
            const gg = K.canvas2d(cv, '#05070f'); if (!gg) return; const { c, W, H } = gg, p = P();
            S('cav').textContent = nf(p.ca, 2); S('cbv').textContent = nf(p.cb, 2); S('vv').textContent = nf(p.v, 2) + ' mL';
            const veq = p.ca * p.va / p.cb, pH = phAt(p, p.v), col = K.indColor(p.ind, pH);
            /* bureta e erlenmeyer */
            const bx = 60, top = 20, bh = H * 0.5;
            c.strokeStyle = 'rgba(203,213,225,.7)'; c.lineWidth = 2; c.strokeRect(bx - 8, top, 16, bh);
            const fillH = bh * (1 - p.v / 50); c.fillStyle = 'rgba(148,163,184,.35)'; c.fillRect(bx - 7, top + bh - fillH, 14, fillH);
            for (let k = 0; k <= 50; k += 10) { const y = top + bh * k / 50; c.beginPath(); c.moveTo(bx + 8, y); c.lineTo(bx + 14, y); c.stroke(); label(c, String(k), bx + 18, y, '#64748b', F(500, 9, true)); }
            c.beginPath(); c.moveTo(bx, top + bh); c.lineTo(bx, top + bh + 22); c.stroke();
            if (auto) { c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(bx, top + bh + 30 + (performance.now() / 6 % 18), 2.5, 0, TAU); c.fill(); }
            const ey = H * 0.92, ew = 90, eh = H * 0.3;
            c.fillStyle = col; c.beginPath(); c.moveTo(bx - ew / 2, ey); c.lineTo(bx - 14, ey - eh * 0.75); c.lineTo(bx + 14, ey - eh * 0.75); c.lineTo(bx + ew / 2, ey); c.closePath(); c.globalAlpha = 0.85; c.fill(); c.globalAlpha = 1;
            c.strokeStyle = 'rgba(203,213,225,.7)'; c.beginPath(); c.moveTo(bx - 12, ey - eh); c.lineTo(bx - 12, ey - eh * 0.72); c.lineTo(bx - ew / 2 - 4, ey); c.lineTo(bx + ew / 2 + 4, ey); c.lineTo(bx + 12, ey - eh * 0.72); c.lineTo(bx + 12, ey - eh); c.stroke();
            ink(c, 'pH ' + nf(pH, 2), bx, ey + 4 - eh * 0.25, '#0f172a', F(800, 12));
            /* curva */
            const R = { x: 150, y: 10, w: W - 160, h: H - 20 }, vmax = Math.max(50, Math.ceil(veq * 2 / 10) * 10);
            const g = graphFrame(c, R, 'NaOH adicionado (mL)', 'pH', 0, Math.min(vmax, 50), 0, 14, { xstep: 10, xd: 0, ystep: 2, yd: 0 });
            const I = K.IND[p.ind]; c.fillStyle = 'rgba(250,204,21,.10)'; c.fillRect(g.x0, g.Y(I.hi), g.x1 - g.x0, g.Y(I.lo) - g.Y(I.hi));
            label(c, I.name + ' (' + nf(I.lo, 1) + '–' + nf(I.hi, 1) + ')', g.x1 - 4, g.Y(I.hi) - 7, '#facc15', F(600, 10), 'right');
            const full = []; for (let v = 0; v <= 50; v += 0.1) full.push([v, phAt(p, v)]);
            plotLine(c, g, full, 'rgba(148,163,184,.35)', 1.2, [4, 4]);
            const done = full.filter(q => q[0] <= p.v + 1e-9); done.push([p.v, pH]); plotLine(c, g, done, '#38bdf8', 2.6);
            if (veq <= 50) { c.strokeStyle = 'rgba(244,114,182,.7)'; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(g.X(veq), g.y0); c.lineTo(g.X(veq), g.y1); c.stroke(); c.setLineDash([]); label(c, 'equivalência', g.X(veq) + 4, g.y1 + 10, '#f472b6', F(600, 10)); }
            c.fillStyle = col; c.beginPath(); c.arc(g.X(p.v), g.Y(pH), 6, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
            const phEq = phAt(p, veq), cEst = p.cb * p.v / p.va;
            S('out').innerHTML = cell('pH agora', nf(pH, 2)) + cell('Cor do indicador', pH < I.lo ? 'cor ácida' : pH > I.hi ? 'cor básica' : 'virando') +
                cell('Volume de equivalência', nf(veq, 2) + ' mL') + cell('pH na equivalência', nf(phEq, 2)) +
                cell('Se você parar aqui, calcula', 'c(ácido) = ' + nf(p.cb, 3) + ' × ' + nf(p.v, 2) + ' / ' + p.va + ' = ' + nf(cEst, 4) + ' mol/L (real: ' + nf(p.ca, 3) + ')', true);
        }
        const anim = animator(cv, dt => { if (!auto) return; const v = Math.min(50, +S('v').value + dt * 1.2); S('v').value = v; if (v >= 50) { auto = false; S('auto').innerHTML = '<i class="fa-solid fa-play"></i> Gotejar'; } draw(); });
        root.addEventListener('input', e => { if (e.target.closest('.lab-side')) draw(); });
        root.addEventListener('change', e => { if (e.target.closest('.lab-side')) draw(); });
        S('p1').addEventListener('click', () => { S('v').value = Math.min(50, +S('v').value + 1); draw(); });
        S('p01').addEventListener('click', () => { S('v').value = Math.min(50, +S('v').value + 0.1); draw(); });
        S('z').addEventListener('click', () => { auto = false; S('v').value = 0; S('auto').innerHTML = '<i class="fa-solid fa-play"></i> Gotejar'; draw(); });
        S('auto').addEventListener('click', () => { auto = !auto; S('auto').innerHTML = auto ? '<i class="fa-solid fa-pause"></i> Parar' : '<i class="fa-solid fa-play"></i> Gotejar'; anim.start(); anim.kick(); });
        observe(cv, draw); anim.start();
        return () => { draw(); anim.kick(); };
    }

    return { init: { mol: initMol, estequiometria: initEsteq, solucao: initSolucao, diluicao: initDiluicao, titulacao: initTitulacao }, RXS };
})();
