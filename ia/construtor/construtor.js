/* Construtor de prompts passo a passo (Oficina de Prompts). O conteúdo das perguntas está em
   ia/dados/modelos/construtor.json: cada objetivo vira um modelo do kit, somado aos campos e blocos comuns. */
(function () {
    'use strict';
    const K = window.PromptKit, $ = K.$, $$ = K.$$, esc = K.esc;
    const DATA = '../dados/modelos/';
    const ST = K.store('ia.construtor.v1');
    let C, MODELS = {}, S;
    const STEP_ICONS = ['fa-bullseye', 'fa-pen', 'fa-users', 'fa-sliders', 'fa-wand-magic-sparkles', 'fa-circle-check'];

    const save = () => ST.set(S);
    const cur = () => S.obj ? MODELS[S.obj] : null;

    function buildModels() {
        const common = C.comuns.campos.map(c => c.id);
        C.objetivos.forEach(o => {
            const m = {
                id: o.id, titulo: o.rotulo, formato: 'texto',
                campos: o.campos.concat(C.comuns.campos),
                grupos: [{ titulo: 'Detalhes', icone: o.icone, campos: o.campos.map(c => c.id) }, { titulo: 'Para quem', icone: 'fa-users', campos: ['quem', 'publico'] }, { titulo: 'A resposta', icone: 'fa-sliders', campos: common.filter(id => id !== 'quem' && id !== 'publico') }],
                blocos: o.blocos.slice(0, 1).concat(C.comuns.blocosAntes, o.blocos.slice(1), C.comuns.blocosDepois), exemplo: o.exemplo, padroes: o.padroes || {},
                praticas: o.praticas || {}, praticasPadrao: o.praticasPadrao || {}, praticasPermitidas: C.praticas
            };
            MODELS[o.id] = K.prepare(m, null);
        });
    }

    function renderSteps() {
        $('#csSteps').innerHTML = C.passos.map((p, i) => '<li class="' + (i === S.step ? 'on' : i < S.step ? 'done' : '') + '"><button type="button" data-step="' + i + '"' + (!S.obj && i > 0 ? ' disabled' : '') + '><span class="n">' + (i < S.step ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid ' + STEP_ICONS[i] + '"></i>') + '</span><span class="t">' + esc(p.titulo) + '</span></button></li>').join('');
        const p = C.passos[S.step];
        $('#csHead').innerHTML = '<span class="kicker">Etapa ' + (S.step + 1) + ' de ' + C.passos.length + '</span><h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p>';
        $('#csPrev').disabled = S.step === 0;
        $('#csNext').hidden = S.step === C.passos.length - 1;
        $('#csNext').disabled = !S.obj;
    }
    function viewOf(m, gi) { return Object.assign(Object.create(m), { grupos: [m.grupos[gi]] }); }
    function renderBody() {
        const m = cur(), body = $('#csBody');
        if (S.step === 0) {
            body.innerHTML = '<div class="cs-objs">' + C.objetivos.map(o => '<button type="button" class="cs-obj' + (S.obj === o.id ? ' on' : '') + '" data-obj="' + o.id + '" style="--c:' + o.cor + '"><i class="fa-solid ' + o.icone + '"></i><b>' + esc(o.rotulo) + '</b><small>' + esc(o.descricao) + '</small></button>').join('') + '</div>';
            return;
        }
        if (S.step >= 1 && S.step <= 3) { body.innerHTML = '<form id="gpForm" autocomplete="off" onsubmit="return false">' + K.formHtml(viewOf(m, S.step - 1), K.effective(m, S.vals)) + '</form>'; return; }
        if (S.step === 4) { body.innerHTML = '<div class="gp-card" id="gpOpts">' + K.praticasHtml(m, S.opts) + '</div>'; return; }
        const o = C.objetivos.find(x => x.id === S.obj);
        body.innerHTML = '<div class="gp-card cs-final"><button type="button" class="btn primary cs-copy-big" id="csCopyBig"><i class="fa-regular fa-copy"></i> Copiar meu prompt</button>' +
            '<h3><i class="fa-solid fa-route"></i>E agora?</h3><ol>' + C.dicas.map(d => '<li>' + esc(d) + '</li>').join('') + '</ol>' +
            '<div class="cs-more">' + (o.relacionado ? '<a class="btn small" href="../biblioteca/#m=' + o.relacionado + '"><i class="fa-solid fa-book-open-reader"></i> Ver um modelo mais completo na Biblioteca</a>' : '') +
            '<a class="btn small ghost" href="../dia-a-dia/#/teoria/primeiro-pedido"><i class="fa-solid fa-book"></i> Entender por que funciona</a>' +
            '<button type="button" class="btn small ghost" id="csAgain"><i class="fa-solid fa-plus"></i> Montar outro</button></div></div>';
    }
    function renderPreview() {
        const m = cur();
        if (!m) {
            $('#gpOut').innerHTML = '<div class="cs-empty"><i class="fa-solid fa-hand-pointer"></i><p>Escolha ao lado o que você quer fazer. O prompt vai aparecer aqui, sendo montado a cada resposta.</p></div>';
            $('#gpStats').innerHTML = ''; $('#gpWarn').innerHTML = ''; $('#gpCopy').disabled = true;
            return '';
        }
        $('#gpCopy').disabled = false;
        const r = K.compose(m, S.vals, S.opts), text = K.toText(m, r.blocks), a = K.analyze(m, r.D, text);
        $('#gpOut').innerHTML = K.previewHtml(m, r.blocks, S.view);
        $$('.gp-tabs button').forEach(bt => bt.classList.toggle('on', bt.dataset.view === S.view));
        $('#gpStats').innerHTML = K.statsHtml(m, a, r.blocks.length);
        $('#gpWarn').innerHTML = K.warnHtml(m, a);
        return text;
    }
    function renderAll() { renderSteps(); renderBody(); renderPreview(); }
    function go(step) { S.step = Math.max(0, Math.min(C.passos.length - 1, step)); save(); renderAll(); const top = $('#csSteps').getBoundingClientRect().top + window.scrollY - 80; if (window.scrollY > top) window.scrollTo(0, top); }

    function onChange(e) {
        const el = e.target, m = cur(); if (!m) return;
        if (el.dataset.o) S.opts[el.dataset.o] = el.checked;
        else if (!el.dataset.f || !K.readField($('#csBody'), m, el, S.vals)) return;
        save(); renderPreview();
    }
    function start() {
        S = ST.get({ obj: null, step: 0, vals: {}, opts: {}, view: 'ann' });
        if (S.obj && !MODELS[S.obj]) { S.obj = null; S.step = 0; }
        renderAll();
        $('#csSteps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b && !b.disabled) go(+b.dataset.step); });
        $('#csBody').addEventListener('click', e => {
            const o = e.target.closest('[data-obj]');
            if (o) { S.obj = o.dataset.obj; go(1); return; }
            if (e.target.closest('#csCopyBig')) K.copy(renderPreview());
            if (e.target.closest('#csAgain')) { S.obj = null; go(0); }
        });
        $('#csBody').addEventListener('input', onChange); $('#csBody').addEventListener('change', onChange);
        $('#csPrev').addEventListener('click', () => go(S.step - 1));
        $('#csNext').addEventListener('click', () => go(S.step + 1));
        $$('.gp-tabs button').forEach(b => b.addEventListener('click', () => { S.view = b.dataset.view; save(); renderPreview(); }));
        K.bindPreviewToggles($('#gpOut'));
        K.mobileJump();
        $('#gpCopy').addEventListener('click', () => { const t = renderPreview(); if (t) K.copy(t); });
        $('#gpEx').addEventListener('click', () => {
            if (!S.obj) S.obj = C.objetivos[0].id;
            Object.assign(S.vals, JSON.parse(JSON.stringify(cur().exemplo || {})));
            if (S.step === 0) S.step = 1;
            save(); renderAll(); K.toast('Exemplo preenchido. Troque pelos seus dados.');
        });
        $('#gpClear').addEventListener('click', () => { S.vals = {}; S.opts = {}; S.obj = null; go(0); });
    }
    Promise.all([K.loadJSON(DATA + 'partes.json'), K.loadJSON(DATA + 'praticas.json'), K.loadJSON(DATA + 'construtor.json')]).then(([partes, praticas, c]) => {
        K.setMeta(partes, praticas); C = c; buildModels(); start();
    }).catch(err => K.loadError($('#csBody'), err));
})();
