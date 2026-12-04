/* Biblioteca de modelos da Oficina de Prompts. Lê ia/dados/modelos/indice.json e as coleções listadas nele;
   cada modelo é montado pelo kit (ia/oficina/kit.js). Endereços: #m=colecao/modelo abre um modelo; #c=colecao e #g=grupo filtram; #q=texto já abre com a busca preenchida. */
(function () {
    'use strict';
    const K = window.PromptKit, $ = K.$, $$ = K.$$, esc = K.esc;
    /* outra página pode reaproveitar esta biblioteca com seus próprios dados (ex.: juridico/pecas/):
       window.BL_CONFIG = { data, meta, metaRoot, store, emptyHtml, title, guias, comoUsar } */
    const CFG = window.BL_CONFIG || {};
    const DATA = CFG.data || '../dados/modelos/', META = CFG.meta || DATA;
    const ST = K.store(CFG.store || 'ia.biblioteca.v1');
    let IDX, COLS = [], ALL = [], S, cur = null, jump = () => {}, GUIAS = {};
    const COMO = CFG.comoUsar || (CFG.metaRoot ? CFG.metaRoot + 'como-usar/' : '../como-usar/');
    const F = { q: '', nivel: 'todos', col: 'todas', grupo: 'todos', etapa: 'todas', page: 1 };
    /* etapas de ensino (opcional): o índice traz "etapas": [{ id, rotulo }] e cada modelo "etapas": [ids]; modelo sem etapas vale para todas */
    const etapaOk = m => F.etapa === 'todas' || !m.etapas || !m.etapas.length || m.etapas.includes(F.etapa);
    const etapaLabel = id => ((IDX.etapas || []).find(e => e.id === id) || { curto: id }).curto || id;
    const PER = 24;
    let lastSig = '';
    const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const nivelLabel = id => (IDX.niveis.find(n => n.id === id) || { rotulo: id }).rotulo;
    const keyOf = m => m.colecao + '/' + m.id;
    const save = () => ST.set(S);
    /* perfil e "Meus prompts" (ia/oficina/meus-dados.js); páginas que reaproveitam a biblioteca sem esse arquivo seguem funcionando */
    const MD = window.MeusDados || null;
    /* áreas do perfil usadas nesta página (ex.: ['professor', 'geral']); sem configuração, valem todas */
    if (MD && CFG.perfil && MD.usarAreas) MD.usarAreas(CFG.perfil);
    const PF_ANC = '#perfil' + (CFG.perfil && CFG.perfil[0] ? '-' + CFG.perfil[0] : '');
    const AREA = (CFG.metaRoot || '../') + 'minha-area/';

    /* ---------- lista ---------- */
    function card(m) {
        const c = m._col;
        return '<a class="bl-card" href="#m=' + keyOf(m) + '" style="--c:' + (m.cor || c.cor) + '">' +
            '<span class="bl-ic"><i class="fa-solid ' + (m.icone || c.icone) + '"></i></span>' +
            '<b>' + esc(m.titulo) + '</b><span class="bl-res">' + esc(m.resumo || '') + '</span>' +
            '<span class="bl-meta"><span class="bl-lv ' + m.nivel + '">' + esc(nivelLabel(m.nivel)) + '</span>' + (IDX.etapas && m.etapas && m.etapas.length ? '<span class="bl-et">' + m.etapas.map(e => esc(etapaLabel(e))).join(' · ') + '</span>' : '<span>' + esc(c.titulo) + '</span>') + '</span></a>';
    }
    function filtered() {
        const q = norm(F.q).split(/\s+/).filter(Boolean);
        return ALL.filter(m => (F.nivel === 'todos' || m.nivel === F.nivel) && (F.col === 'todas' || m.colecao === F.col) &&
            (F.grupo === 'todos' || m._col._grupo === F.grupo) && etapaOk(m) &&
            q.every(w => m._txt.includes(w)));
    }
    function renderList() {
        const be = $('#blEtapa');
        if (be) { const es = IDX.etapas || []; be.hidden = !es.length;
            be.innerHTML = es.length ? [['todas', 'Todas as etapas']].concat(es.map(e => [e.id, e.rotulo])).map(e => '<label class="' + (F.etapa === e[0] ? 'on' : '') + '"><input type="radio" name="blEtapa" value="' + e[0] + '"' + (F.etapa === e[0] ? ' checked' : '') + '>' + esc(e[1]) + '</label>').join('') : ''; }
        $('#blLevel').innerHTML = [['todos', 'Todos os níveis']].concat(IDX.niveis.map(n => [n.id, n.rotulo])).map(n => '<label class="' + (F.nivel === n[0] ? 'on' : '') + '" title="' + esc((IDX.niveis.find(x => x.id === n[0]) || {}).descricao || '') + '"><input type="radio" name="blLevel" value="' + n[0] + '"' + (F.nivel === n[0] ? ' checked' : '') + '>' + esc(n[1]) + '</label>').join('');
        const gs = IDX.grupos || [];
        $('#blGroups').hidden = !gs.length;
        $('#blGroups').innerHTML = [['todos', 'Todos', ALL.length]].concat(gs.map(g => [g.id, g.titulo, ALL.filter(m => m._col._grupo === g.id).length])).map(g =>
            '<label class="' + (F.grupo === g[0] ? 'on' : '') + '"><input type="radio" name="blGroup" value="' + g[0] + '"' + (F.grupo === g[0] ? ' checked' : '') + '>' + esc(g[1]) + ' <small>' + g[2] + '</small></label>').join('');
        const vis = COLS.filter(c => F.grupo === 'todos' || c._grupo === F.grupo);
        $('#blCols').innerHTML = '<button type="button" class="bl-chip' + (F.col === 'todas' ? ' on' : '') + '" data-c="todas"><i class="fa-solid fa-layer-group"></i>' + (F.grupo === 'todos' ? 'Todas' : 'Todas do grupo') + '</button>' +
            vis.map(c => '<button type="button" class="bl-chip' + (F.col === c.id ? ' on' : '') + '" data-c="' + c.id + '" style="--c:' + c.cor + '" title="' + esc(c.descricao || '') + '"><i class="fa-solid ' + c.icone + '"></i>' + esc(c.titulo) + ' <small>' + c.modelos.length + '</small></button>').join('');
        const colSel = COLS.find(c => c.id === F.col);
        $('#blColDesc').innerHTML = colSel && colSel.descricao ? '<i class="fa-solid ' + colSel.icone + '" style="color:' + colSel.cor + '"></i> ' + esc(colSel.descricao) + (colSel._guia ? ' <a href="' + colSel._guia + '">' + (colSel._grupo === 'ferramentas' ? 'Ver o guia da ferramenta' : 'Ver o roteiro com ferramentas de IA') + '</a>' : '') +
            (colSel.aviso ? '<span class="bl-aviso"><i class="fa-solid fa-triangle-exclamation"></i> ' + esc(colSel.aviso) + '</span>' : '') : '';
        $('#blColDesc').hidden = !$('#blColDesc').innerHTML;
        const list = filtered();
        $('#blCount').textContent = list.length ? list.length + (list.length === 1 ? ' modelo' : ' modelos') + (F.col !== 'todas' ? ' em ' + COLS.find(c => c.id === F.col).titulo : '') : '';
        const sig = [F.q, F.nivel, F.col, F.grupo, F.etapa].join('|');
        if (sig !== lastSig) { F.page = 1; lastSig = sig; }
        const pages = Math.max(1, Math.ceil(list.length / PER));
        F.page = Math.min(Math.max(1, F.page), pages);
        const ini = (F.page - 1) * PER, pg = list.slice(ini, ini + PER);
        if (list.length > PER) $('#blCount').textContent += ' · mostrando ' + (ini + 1) + ' a ' + (ini + pg.length);
        $('#blGrid').innerHTML = list.length ? pg.map(card).join('') : '<div class="lab-note">' + (CFG.emptyHtml || 'Nenhum modelo encontrado. Tente outra palavra ou <a href="../construtor/">monte o seu passo a passo</a>.') + '</div>';
        $('#blPager').innerHTML = pagerHtml(F.page, pages);
        $('#blPager').hidden = pages < 2;
    }
    function pagerHtml(p, n) {
        if (n < 2) return '';
        const nums = [];
        for (let i = 1; i <= n; i++) if (i === 1 || i === n || Math.abs(i - p) <= 1 || (p <= 3 && i <= 4) || (p >= n - 2 && i >= n - 3)) nums.push(i);
        const items = []; nums.forEach((i, k) => { if (k && i - nums[k - 1] > 1) items.push('<span class="bl-pg-gap" aria-hidden="true">…</span>'); items.push('<button type="button" class="bl-pg-n' + (i === p ? ' on' : '') + '" data-p="' + i + '"' + (i === p ? ' aria-current="page"' : '') + ' aria-label="Página ' + i + '">' + i + '</button>'); });
        return '<button type="button" class="bl-pg-nav" data-p="' + (p - 1) + '"' + (p === 1 ? ' disabled' : '') + ' aria-label="Página anterior"><i class="fa-solid fa-chevron-left"></i><span>Anterior</span></button>' +
            '<div class="bl-pg-nums">' + items.join('') + '</div>' +
            '<button type="button" class="bl-pg-nav" data-p="' + (p + 1) + '"' + (p === n ? ' disabled' : '') + ' aria-label="Próxima página"><span>Próxima</span><i class="fa-solid fa-chevron-right"></i></button>' +
            '<span class="bl-pg-info">Página ' + p + ' de ' + n + '</span>';
    }

    /* ---------- modelo ---------- */
    function renderModelHead(m) {
        const c = m._col;
        $('#blMHead').innerHTML = '<a class="bl-chip on" href="#c=' + c.id + '" style="--c:' + c.cor + '"><i class="fa-solid ' + c.icone + '"></i>' + esc(c.titulo) + '</a>' +
            '<h1>' + esc(m.titulo) + '</h1><p>' + esc(m.descricao || m.resumo || '') + '</p>' +
            '<div class="bl-mmeta"><span class="bl-lv ' + m.nivel + '">' + esc(nivelLabel(m.nivel)) + '</span>' +
            (IDX.etapas && m.etapas && m.etapas.length ? '<span class="bl-et"><i class="fa-solid fa-school"></i> ' + m.etapas.map(e => esc(etapaLabel(e))).join(' · ') + '</span>' : '') +
            (m.estude ? '<a href="' + m.estude.href + '"><i class="fa-solid fa-book"></i> Estude: ' + esc(m.estude.titulo) + '</a>' : '') + '</div>' +
            (c.aviso ? '<div class="lab-note bl-dica bl-aviso-m"><i class="fa-solid fa-triangle-exclamation"></i> ' + esc(c.aviso) + '</div>' : '') +
            (m.dica ? '<div class="lab-note bl-dica"><i class="fa-solid fa-lightbulb"></i> ' + esc(m.dica) + '</div>' : '') +
            guiaHtml(m.guia || GUIAS[keyOf(m)]);
    }
    /* guia didático do modelo: inline (m.guia) ou em dados/modelos/guias.json, chave "colecao/id" */
    function guiaHtml(g) {
        if (!g) return '';
        const li = a => (a || []).map(x => '<li>' + esc(x) + '</li>').join('');
        return '<details class="bl-guia"><summary><i class="fa-solid fa-compass"></i> Guia deste modelo <span>quando usar, como adaptar e erros comuns</span></summary><div class="bl-guia-b">' +
            (g.quando ? '<div><h3><i class="fa-solid fa-clock"></i> Quando usar</h3><p>' + esc(g.quando) + '</p></div>' : '') +
            (g.adaptar && g.adaptar.length ? '<div><h3><i class="fa-solid fa-sliders"></i> Como adaptar</h3><ul>' + li(g.adaptar) + '</ul></div>' : '') +
            (g.erros && g.erros.length ? '<div><h3><i class="fa-solid fa-circle-exclamation"></i> Erros comuns</h3><ul>' + li(g.erros) + '</ul></div>' : '') +
            '<p class="bl-guia-f">Na dúvida, toque em <strong>Exemplo</strong> para ver o modelo preenchido. Depois de enviar, confira a resposta: <a href="' + COMO + '">como usar prompts, passo a passo</a>.</p></div></details>';
    }
    function stateOf(m) { const k = keyOf(m); S.vals[k] = S.vals[k] || {}; S.opts[k] = S.opts[k] || {}; return { vals: S.vals[k], opts: S.opts[k] }; }
    /* barra do perfil acima do formulário */
    function perfilIds(m) { return MD ? m.ids.filter(id => MD.perfilDoCampo(m.F[id])) : []; }
    function renderPerfil() {
        const box = $('#blPerfil'); if (!box) return;
        const ids = perfilIds(cur); if (!ids.length) { box.hidden = true; return; }
        const k = keyOf(cur), pf = MD.perfil(), st = stateOf(cur);
        const comValor = ids.filter(id => pf.campos[MD.perfilDoCampo(cur.F[id])]);
        const aplic = (S.pf[k] || []).filter(id => String(st.vals[id] || '').trim());
        const nomes = l => l.map(id => '<b>' + esc(cur.F[id].rotulo.replace(/ \(opcional\)$/, '')) + '</b>').join(', ');
        box.hidden = false;
        if (aplic.length) box.innerHTML = '<i class="fa-solid fa-id-card"></i><span>Preenchido com o seu perfil: ' + nomes(aplic) + '.</span><button type="button" class="btn small ghost" data-pf="undo">Desfazer</button><a class="btn small ghost" href="' + AREA + PF_ANC + '">Editar perfil</a>';
        else if (comValor.length) box.innerHTML = '<i class="fa-solid fa-id-card"></i><span>Seu perfil pode preencher: ' + nomes(comValor) + '.</span><button type="button" class="btn small" data-pf="apply">Usar meu perfil</button>';
        else box.innerHTML = '<i class="fa-solid fa-id-card"></i><span>Crie seu perfil para preencher ' + nomes(ids) + ' automaticamente.</span><a class="btn small ghost" href="' + AREA + PF_ANC + '">Criar perfil</a>';
    }
    function aplicarPerfil(forcar) {
        const k = keyOf(cur), st = stateOf(cur);
        if (!MD || (!forcar && S.pf[k])) return;
        const pf = MD.perfil(); if (!forcar && !pf.auto) return;
        if (forcar) pf.auto = true;
        const feitos = [];
        perfilIds(cur).forEach(id => { const v = String(pf.campos[MD.perfilDoCampo(cur.F[id])] || '').trim(); if (v && !String(st.vals[id] || '').trim()) { st.vals[id] = v; feitos.push(id); } });
        if (feitos.length || forcar) { S.pf[k] = feitos; save(); }
    }
    function renderForm() { const st = stateOf(cur); $('#gpForm').innerHTML = K.formHtml(cur, K.effective(cur, st.vals)); $('#gpOpts').innerHTML = K.praticasHtml(cur, st.opts); $('#gpOpts').hidden = !$('#gpOpts').innerHTML; }
    function render() {
        const st = stateOf(cur), r = K.compose(cur, st.vals, st.opts), text = K.toText(cur, r.blocks), a = K.analyze(cur, r.D, text);
        $('#gpOut').innerHTML = K.previewHtml(cur, r.blocks, S.view);
        $$('.gp-tabs button').forEach(bt => bt.classList.toggle('on', bt.dataset.view === S.view));
        $('#gpStats').innerHTML = K.statsHtml(cur, a, r.blocks.length);
        $('#gpWarn').innerHTML = K.warnHtml(cur, a);
        return text;
    }
    function openModel(m) {
        cur = m;
        renderModelHead(m); aplicarPerfil(false); renderForm(); renderPerfil(); render();
        const gs = $('#gpSave'); if (gs) gs.hidden = !MD;
        const rel = ALL.filter(x => x.colecao === m.colecao && x !== m).slice(0, 4);
        $('#blRelated').innerHTML = rel.length ? '<div class="block-head"><span class="kicker">Mais em ' + esc(m._col.titulo) + '</span></div><div class="bl-grid">' + rel.map(card).join('') + '</div>' : '';
        $('#blList').hidden = true; $('#blModel').hidden = false; jump();
        document.title = m.titulo + ' | ' + (CFG.title || 'Biblioteca de Modelos');
        window.scrollTo(0, 0);
    }
    function route() {
        const h = decodeURIComponent(location.hash.slice(1));
        const mm = h.match(/^m=([\w-]+)\/([\w-]+)$/), cm = h.match(/^c=([\w-]+)$/);
        if (mm) { const m = ALL.find(x => x.colecao === mm[1] && x.id === mm[2]); if (m) return openModel(m); }
        const gm = h.match(/^g=([\w-]+)$/);
        const qm = h.match(/^q=(.+)$/);
        if (qm) { F.q = qm[1]; F.grupo = 'todos'; F.col = 'todas'; const qi = $('#blQ'); if (qi) qi.value = F.q; history.replaceState(null, '', location.pathname); }
        if (cm && COLS.some(c => c.id === cm[1])) { F.col = cm[1]; F.grupo = COLS.find(c => c.id === cm[1])._grupo || 'todos'; }
        if (gm && (IDX.grupos || []).some(g => g.id === gm[1])) { F.grupo = gm[1]; F.col = 'todas'; }
        cur = null; $('#blModel').hidden = true; $('#blList').hidden = false; document.title = (CFG.title || 'Biblioteca de Modelos de Prompt') + ' | Learning Fly';
        renderList(); jump();
    }

    function onChange(e) {
        if (!cur) return;
        const el = e.target, st = stateOf(cur);
        if (el.dataset.o) st.opts[el.dataset.o] = el.checked;
        else if (!K.readField($('#gpForm'), cur, el, st.vals)) return;
        const k = keyOf(cur);
        if (el.dataset.f && (S.pf[k] || []).includes(el.dataset.f)) { S.pf[k] = S.pf[k].filter(x => x !== el.dataset.f); renderPerfil(); }
        save(); render();
    }
    function start() {
        S = ST.get({ vals: {}, opts: {}, view: 'ann' }); S.pf = S.pf || {};
        const etP = MD && MD.etapaPerfil ? MD.etapaPerfil() : '';
        if (S.etapa && (IDX.etapas || []).some(e => e.id === S.etapa)) F.etapa = S.etapa;
        else if (etP && (IDX.etapas || []).some(e => e.id === etP)) F.etapa = etP;
        const be = $('#blEtapa'); if (be) be.addEventListener('change', e => { F.etapa = e.target.value; S.etapa = F.etapa; save(); renderList(); });
        $('#blQ').addEventListener('input', e => { F.q = e.target.value; renderList(); });
        $('#blLevel').addEventListener('change', e => { F.nivel = e.target.value; renderList(); });
        const setHash = () => history.replaceState(null, '', F.col !== 'todas' ? '#c=' + F.col : F.grupo !== 'todos' ? '#g=' + F.grupo : location.pathname);
        $('#blGroups').addEventListener('change', e => { F.grupo = e.target.value; F.col = 'todas'; setHash(); renderList(); });
        $('#blPager').addEventListener('click', e => {
            const b = e.target.closest('[data-p]'); if (!b || b.disabled) return;
            F.page = +b.dataset.p; renderList();
            const top = $('#blCount').getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
        $('#blCols').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; F.col = b.dataset.c; setHash(); renderList(); });
        $('.bl-back').addEventListener('click', e => { e.preventDefault(); history.pushState(null, '', F.col !== 'todas' ? '#c=' + F.col : F.grupo !== 'todos' ? '#g=' + F.grupo : location.pathname); route(); });
        $('#gpForm').addEventListener('input', onChange); $('#gpForm').addEventListener('change', onChange);
        $('#gpOpts').addEventListener('change', onChange);
        $$('.gp-tabs button').forEach(b => b.addEventListener('click', () => { S.view = b.dataset.view; save(); if (cur) render(); }));
        K.bindPreviewToggles($('#gpOut'));
        jump = K.mobileJump();
        $('#gpCopy').addEventListener('click', () => K.copy(render()));
        $('#gpDown').addEventListener('click', () => K.download('prompt-' + cur.id + '.md', render()));
        $('#gpEx').addEventListener('click', () => { const st = stateOf(cur); Object.keys(st.vals).forEach(k => delete st.vals[k]); Object.assign(st.vals, JSON.parse(JSON.stringify(cur.exemplo || {}))); S.pf[keyOf(cur)] = []; save(); renderForm(); renderPerfil(); render(); K.toast('Exemplo preenchido. Troque pelos seus dados.'); });
        $('#gpClear').addEventListener('click', () => { const st = stateOf(cur); Object.keys(st.vals).forEach(k => delete st.vals[k]); S.pf[keyOf(cur)] = []; save(); renderForm(); renderPerfil(); render(); });
        const bp = $('#blPerfil');
        if (bp) bp.addEventListener('click', e => {
            const b = e.target.closest('[data-pf]'); if (!b || !cur) return;
            const k = keyOf(cur), st = stateOf(cur);
            if (b.dataset.pf === 'undo') { (S.pf[k] || []).forEach(id => { delete st.vals[id]; }); S.pf[k] = []; save(); }
            else aplicarPerfil(true);
            renderForm(); renderPerfil(); render();
        });
        const gs = $('#gpSave');
        if (gs && MD) gs.addEventListener('click', () => {
            const text = render(), a = K.analyze(cur, K.effective(cur, stateOf(cur).vals), text);
            MD.guardarPrompt({ titulo: cur.titulo, texto: text, pasta: cur._col.titulo, origem: { tipo: 'biblioteca', ref: cur.titulo, link: location.pathname.replace(/[^/]*$/, '') + '#m=' + keyOf(cur) } });
            K.toast(a.missing.length ? 'Guardado em Minha área. Ainda faltam campos essenciais.' : 'Guardado em Minha área > Meus prompts.');
        });
        window.addEventListener('hashchange', route);
        route();
        if (MD) MD.lembrete(CFG.metaRoot || '../');
    }
    Promise.all([K.loadJSON(DATA + 'indice.json'), K.loadJSON(META + 'partes.json'), K.loadJSON(META + 'praticas.json')]).then(([idx, partes, praticas]) => {
        if (CFG.metaRoot) Object.values(partes.partes || {}).forEach(p => { if (p.estude && /^\.\.\//.test(p.estude.href)) p.estude.href = CFG.metaRoot + p.estude.href.slice(3); });
        IDX = idx; K.setMeta(partes, praticas);
        /* guias.json é opcional: a biblioteca principal o lê; outra página só se indicar BL_CONFIG.guias */
        const gURL = CFG.guias !== undefined ? CFG.guias : (CFG.data ? null : DATA + 'guias.json');
        const guias = gURL ? K.loadJSON(gURL).then(g => { GUIAS = g || {}; }).catch(() => {}) : Promise.resolve();
        return Promise.all(idx.colecoes.map(c => K.loadJSON(DATA + c.arquivo)).concat([guias])).then(r => r.slice(0, idx.colecoes.length));
    }).then(cols => {
        COLS = cols;
        cols.forEach((c, i) => { c._grupo = IDX.colecoes[i].grupo; c._guia = IDX.colecoes[i].guia || ''; });
        cols.forEach(c => c.modelos.forEach(m => {
            K.prepare(m, c); m._col = c;
            m._txt = norm([m.titulo, m.resumo, m.descricao, c.titulo].concat(m.tags || []).join(' '));
            m.etapas = m.etapas || c.etapas || null;
            ALL.push(m);
        }));
        start();
    }).catch(err => K.loadError($('#blGrid'), err));
})();
