/* Biblioteca de modelos da Oficina de Prompts. Lê ia/dados/modelos/indice.json e as coleções listadas nele;
   cada modelo é montado pelo kit (ia/oficina/kit.js). Endereços: #m=colecao/modelo abre um modelo; #c=colecao filtra. */
(function () {
    'use strict';
    const K = window.PromptKit, $ = K.$, $$ = K.$$, esc = K.esc;
    const DATA = '../dados/modelos/';
    const ST = K.store('ia.biblioteca.v1');
    let IDX, COLS = [], ALL = [], S, cur = null;
    const F = { q: '', nivel: 'todos', col: 'todas' };
    const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const nivelLabel = id => (IDX.niveis.find(n => n.id === id) || { rotulo: id }).rotulo;
    const keyOf = m => m.colecao + '/' + m.id;
    const save = () => ST.set(S);

    /* ---------- lista ---------- */
    function card(m) {
        const c = m._col;
        return '<a class="bl-card" href="#m=' + keyOf(m) + '" style="--c:' + (m.cor || c.cor) + '">' +
            '<span class="bl-ic"><i class="fa-solid ' + (m.icone || c.icone) + '"></i></span>' +
            '<b>' + esc(m.titulo) + '</b><span class="bl-res">' + esc(m.resumo || '') + '</span>' +
            '<span class="bl-meta"><span class="bl-lv ' + m.nivel + '">' + esc(nivelLabel(m.nivel)) + '</span><span>' + esc(c.titulo) + '</span></span></a>';
    }
    function filtered() {
        const q = norm(F.q).split(/\s+/).filter(Boolean);
        return ALL.filter(m => (F.nivel === 'todos' || m.nivel === F.nivel) && (F.col === 'todas' || m.colecao === F.col) &&
            q.every(w => m._txt.includes(w)));
    }
    function renderList() {
        $('#blLevel').innerHTML = [['todos', 'Todos os níveis']].concat(IDX.niveis.map(n => [n.id, n.rotulo])).map(n => '<label class="' + (F.nivel === n[0] ? 'on' : '') + '" title="' + esc((IDX.niveis.find(x => x.id === n[0]) || {}).descricao || '') + '"><input type="radio" name="blLevel" value="' + n[0] + '"' + (F.nivel === n[0] ? ' checked' : '') + '>' + esc(n[1]) + '</label>').join('');
        $('#blCols').innerHTML = '<button type="button" class="bl-chip' + (F.col === 'todas' ? ' on' : '') + '" data-c="todas"><i class="fa-solid fa-layer-group"></i>Todas <small>' + ALL.length + '</small></button>' +
            COLS.map(c => '<button type="button" class="bl-chip' + (F.col === c.id ? ' on' : '') + '" data-c="' + c.id + '" style="--c:' + c.cor + '" title="' + esc(c.descricao || '') + '"><i class="fa-solid ' + c.icone + '"></i>' + esc(c.titulo) + ' <small>' + c.modelos.length + '</small></button>').join('');
        const list = filtered();
        $('#blCount').textContent = list.length ? list.length + (list.length === 1 ? ' modelo' : ' modelos') + (F.col !== 'todas' ? ' em ' + COLS.find(c => c.id === F.col).titulo : '') : '';
        $('#blGrid').innerHTML = list.length ? list.map(card).join('') : '<div class="lab-note">Nenhum modelo encontrado. Tente outra palavra ou <a href="../construtor/">monte o seu passo a passo</a>.</div>';
    }

    /* ---------- modelo ---------- */
    function renderModelHead(m) {
        const c = m._col;
        $('#blMHead').innerHTML = '<a class="bl-chip on" href="#c=' + c.id + '" style="--c:' + c.cor + '"><i class="fa-solid ' + c.icone + '"></i>' + esc(c.titulo) + '</a>' +
            '<h1>' + esc(m.titulo) + '</h1><p>' + esc(m.descricao || m.resumo || '') + '</p>' +
            '<div class="bl-mmeta"><span class="bl-lv ' + m.nivel + '">' + esc(nivelLabel(m.nivel)) + '</span>' +
            (m.estude ? '<a href="' + m.estude.href + '"><i class="fa-solid fa-book"></i> Estude: ' + esc(m.estude.titulo) + '</a>' : '') + '</div>' +
            (m.dica ? '<div class="lab-note bl-dica"><i class="fa-solid fa-lightbulb"></i> ' + esc(m.dica) + '</div>' : '');
    }
    function stateOf(m) { const k = keyOf(m); S.vals[k] = S.vals[k] || {}; S.opts[k] = S.opts[k] || {}; return { vals: S.vals[k], opts: S.opts[k] }; }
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
        renderModelHead(m); renderForm(); render();
        const rel = ALL.filter(x => x.colecao === m.colecao && x !== m).slice(0, 4);
        $('#blRelated').innerHTML = rel.length ? '<div class="block-head"><span class="kicker">Mais em ' + esc(m._col.titulo) + '</span></div><div class="bl-grid">' + rel.map(card).join('') + '</div>' : '';
        $('#blList').hidden = true; $('#blModel').hidden = false;
        document.title = m.titulo + ' | Biblioteca de Modelos';
        window.scrollTo(0, 0);
    }
    function route() {
        const h = decodeURIComponent(location.hash.slice(1));
        const mm = h.match(/^m=([\w-]+)\/([\w-]+)$/), cm = h.match(/^c=([\w-]+)$/);
        if (mm) { const m = ALL.find(x => x.colecao === mm[1] && x.id === mm[2]); if (m) return openModel(m); }
        if (cm && COLS.some(c => c.id === cm[1])) F.col = cm[1];
        cur = null; $('#blModel').hidden = true; $('#blList').hidden = false; document.title = 'Biblioteca de Modelos de Prompt | Learning Fly';
        renderList();
    }

    function onChange(e) {
        if (!cur) return;
        const el = e.target, st = stateOf(cur);
        if (el.dataset.o) st.opts[el.dataset.o] = el.checked;
        else if (!K.readField($('#gpForm'), cur, el, st.vals)) return;
        save(); render();
    }
    function start() {
        S = ST.get({ vals: {}, opts: {}, view: 'ann' });
        $('#blQ').addEventListener('input', e => { F.q = e.target.value; renderList(); });
        $('#blLevel').addEventListener('change', e => { F.nivel = e.target.value; renderList(); });
        $('#blCols').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; F.col = b.dataset.c; history.replaceState(null, '', F.col === 'todas' ? location.pathname : '#c=' + F.col); renderList(); });
        $('.bl-back').addEventListener('click', e => { e.preventDefault(); history.pushState(null, '', F.col === 'todas' ? location.pathname : '#c=' + F.col); route(); });
        $('#gpForm').addEventListener('input', onChange); $('#gpForm').addEventListener('change', onChange);
        $('#gpOpts').addEventListener('change', onChange);
        $$('.gp-tabs button').forEach(b => b.addEventListener('click', () => { S.view = b.dataset.view; save(); if (cur) render(); }));
        K.bindPreviewToggles($('#gpOut'));
        K.mobileJump();
        $('#gpCopy').addEventListener('click', () => K.copy(render()));
        $('#gpDown').addEventListener('click', () => K.download('prompt-' + cur.id + '.md', render()));
        $('#gpEx').addEventListener('click', () => { const st = stateOf(cur); Object.keys(st.vals).forEach(k => delete st.vals[k]); Object.assign(st.vals, JSON.parse(JSON.stringify(cur.exemplo || {}))); save(); renderForm(); render(); K.toast('Exemplo preenchido. Troque pelos seus dados.'); });
        $('#gpClear').addEventListener('click', () => { const st = stateOf(cur); Object.keys(st.vals).forEach(k => delete st.vals[k]); save(); renderForm(); render(); });
        window.addEventListener('hashchange', route);
        route();
    }
    Promise.all([K.loadJSON(DATA + 'indice.json'), K.loadJSON(DATA + 'partes.json'), K.loadJSON(DATA + 'praticas.json')]).then(([idx, partes, praticas]) => {
        IDX = idx; K.setMeta(partes, praticas);
        return Promise.all(idx.colecoes.map(c => K.loadJSON(DATA + c.arquivo)));
    }).then(cols => {
        COLS = cols;
        cols.forEach(c => c.modelos.forEach(m => {
            K.prepare(m, c); m._col = c;
            m._txt = norm([m.titulo, m.resumo, m.descricao, c.titulo].concat(m.tags || []).join(' '));
            ALL.push(m);
        }));
        start();
    }).catch(err => K.loadError($('#blGrid'), err));
})();
