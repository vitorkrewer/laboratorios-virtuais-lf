/* Gerador de Prompts Didáticos: os modelos vêm de ia/dados/modelos/didaticos.json e são montados pelo kit da Oficina (ia/oficina/kit.js).
   Para criar um novo tipo de material, basta acrescentar um modelo no JSON. Nada é enviado a servidor: tudo roda no navegador. */
(function () {
    'use strict';
    const K = window.PromptKit, $ = K.$, $$ = K.$$, esc = K.esc;
    const DATA = '../dados/modelos/';
    const ST = K.store('ia.gerador.v2');
    let COL, MODELS = [], S;

    const model = () => MODELS.find(m => m.id === S.tpl) || MODELS[0];
    const save = () => ST.set(S);

    function renderTpls() {
        $('#gpTpls').innerHTML = MODELS.map(m => '<button type="button" role="tab" class="gp-tpl' + (m.id === S.tpl ? ' on' : '') + '" data-t="' + m.id + '" style="--c:' + m.cor + '" aria-selected="' + (m.id === S.tpl) + '"><i class="fa-solid ' + m.icone + '"></i><b>' + esc(m.titulo) + '</b><small>' + esc(m.resumo) + '</small>' + (m.novo ? '<span class="new">novo</span>' : '') + '</button>').join('');
        $('#gpTplDesc').textContent = model().descricao;
    }
    function renderForm() {
        const m = model();
        $('#gpForm').innerHTML = K.formHtml(m, K.effective(m, S.vals));
        $('#gpOpts').innerHTML = K.praticasHtml(m, S.opts);
    }
    function render() {
        const m = model(), r = K.compose(m, S.vals, S.opts), text = K.toText(m, r.blocks), a = K.analyze(m, r.D, text);
        $('#gpOut').innerHTML = K.previewHtml(m, r.blocks, S.view);
        $$('.gp-tabs button').forEach(bt => bt.classList.toggle('on', bt.dataset.view === S.view));
        $('#gpStats').innerHTML = K.statsHtml(m, a, r.blocks.length);
        $('#gpWarn').innerHTML = K.warnHtml(m, a);
        return text;
    }
    function onChange(e) {
        const el = e.target;
        if (el.dataset.o) S.opts[el.dataset.o] = el.checked;
        else if (!K.readField($('#gpForm'), model(), el, S.vals)) return;
        save(); render();
    }
    function start() {
        S = ST.get({ tpl: MODELS[0].id, vals: {}, opts: {}, view: 'ann' });
        if (!MODELS.some(m => m.id === S.tpl)) S.tpl = MODELS[0].id;
        renderTpls(); renderForm(); render();
        $('#gpAnat').innerHTML = K.partesGrid(['papel', 'contexto', 'tarefa', 'publico', 'objetivos', 'conteudo', 'estrutura', 'tom', 'formato', 'fontes', 'material', 'processo', 'verificacao']);
        $('#gpTpls').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; S.tpl = b.dataset.t; save(); renderTpls(); renderForm(); render(); });
        $('#gpForm').addEventListener('input', onChange); $('#gpForm').addEventListener('change', onChange);
        $('#gpOpts').addEventListener('change', onChange);
        $$('.gp-tabs button').forEach(b => b.addEventListener('click', () => { S.view = b.dataset.view; save(); render(); }));
        K.bindPreviewToggles($('#gpOut'));
        K.mobileJump();
        $('#gpCopy').addEventListener('click', () => K.copy(render()));
        $('#gpDown').addEventListener('click', () => K.download('prompt-' + S.tpl + '.md', render()));
        $('#gpEx').addEventListener('click', () => { const m = model(); m.ids.forEach(id => { delete S.vals[id]; }); Object.assign(S.vals, JSON.parse(JSON.stringify(m.exemplo || {}))); save(); renderForm(); render(); K.toast('Exemplo preenchido. Troque pelos seus dados.'); });
        $('#gpClear').addEventListener('click', () => { model().ids.forEach(id => { delete S.vals[id]; }); save(); renderForm(); render(); });
    }
    Promise.all([K.loadJSON(DATA + 'partes.json'), K.loadJSON(DATA + 'praticas.json'), K.loadJSON(DATA + 'didaticos.json')]).then(([partes, praticas, col]) => {
        K.setMeta(partes, praticas);
        COL = col; MODELS = col.modelos.map(m => K.prepare(m, col));
        start();
    }).catch(err => K.loadError($('#gpForm'), err));
})();
