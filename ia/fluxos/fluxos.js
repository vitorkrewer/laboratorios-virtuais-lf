/* Fluxos encadeados. Lê ia/dados/fluxos.json. Endereço #f=<id> abre um fluxo.
   Guarda em localStorage 'ia.fluxos.v1': { <fluxo>: { resp: { <etapa>: texto }, feito: { <etapa>: true }, atualizado } }. */
(function () {
    'use strict';
    const K = window.PromptKit, MD = window.MeusDados || null, $ = K.$, $$ = K.$$, esc = K.esc;
    /* outra página pode reaproveitar este arquivo: window.FL_CONFIG = { data, store, biblioteca, iaRoot, titulo } */
    const CFG = window.FL_CONFIG || {};
    const BIB = CFG.biblioteca || '../biblioteca/', IA = CFG.iaRoot || '../';
    const ST = K.store(CFG.store || 'ia.fluxos.v1');
    const LIMITE = 12000;   /* caracteres de contexto: acima disso, avisar */
    let FL = [], S = {}, cur = null, tSave;
    const save = () => { ST.set(S); };
    const estado = id => { S[id] = S[id] || { resp: {}, feito: {} }; S[id].resp = S[id].resp || {}; S[id].feito = S[id].feito || {}; return S[id]; };
    const feitas = f => f.etapas.filter((e, i) => (S[f.id] && S[f.id].feito || {})[i]).length;

    /* ---------- lista ---------- */
    function renderList() {
        const areas = Array.from(new Set(FL.map(f => f.area)));
        $('#flStats').innerHTML = '<span><b>' + FL.length + '</b> fluxos</span><span><b>' + FL.reduce((s, f) => s + f.etapas.length, 0) + '</b> etapas</span><span><b>' + FL.filter(f => feitas(f)).length + '</b> em andamento</span>';
        $('#flGrid').innerHTML = areas.map(a => '<div class="block-head"><span class="kicker">' + esc(a) + '</span></div><div class="fl-grid">' +
            FL.filter(f => f.area === a).map(f => {
                const n = feitas(f), t = f.etapas.length;
                return '<a class="fl-card" href="#f=' + f.id + '" style="--c:' + f.cor + '"><span class="bl-ic"><i class="fa-solid ' + f.icone + '"></i></span><b>' + esc(f.titulo) + '</b><span class="bl-res">' + esc(f.descricao) + '</span>' +
                    '<span class="fl-prog"><i style="width:' + Math.round(100 * n / t) + '%"></i></span><small>' + (n ? n + ' de ' + t + ' etapas concluídas' : t + ' etapas') + '</small></a>';
            }).join('') + '</div>').join('');
    }

    /* ---------- fluxo ---------- */
    function contexto(i) {
        const st = estado(cur.id), partes = [];
        cur.etapas.slice(0, i).forEach((e, j) => { const r = String(st.resp[j] || '').trim(); if (r) partes.push('### Etapa ' + (j + 1) + ': ' + e.titulo + '\n' + r); });
        if (!partes.length) return '';
        return 'Contexto: este pedido faz parte do fluxo "' + cur.titulo + '". Use como base o que já foi decidido nas etapas anteriores e mantenha a coerência com elas.\n\n' + partes.join('\n\n') + '\n\n---\nAgora, o pedido desta etapa:';
    }
    function renderHead() {
        const n = feitas(cur), t = cur.etapas.length;
        $('#flHead').innerHTML = '<div class="page-head gp-head fl-head" style="--c:' + cur.cor + '"><span class="eyebrow"><i class="fa-solid ' + cur.icone + '"></i> ' + esc(cur.area) + '</span><h1>' + esc(cur.titulo) + '</h1><p>' + esc(cur.descricao) + '</p>' +
            '<p class="fl-res"><i class="fa-solid fa-flag-checkered"></i> <b>Ao final:</b> ' + esc(cur.resultado) + '</p>' +
            '<div class="fl-top"><div class="fl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + t + '" aria-valuenow="' + n + '" aria-label="Etapas concluídas"><i style="width:' + Math.round(100 * n / t) + '%"></i></div><span>' + n + ' de ' + t + ' etapas</span>' +
            '<button type="button" class="btn small" id="flDown"><i class="fa-solid fa-download"></i> Baixar o fluxo (.md)</button><button type="button" class="btn small ghost" id="flReset"><i class="fa-solid fa-rotate-left"></i> Recomeçar</button></div></div>';
    }
    function renderSteps() {
        const st = estado(cur.id);
        $('#flSteps').innerHTML = cur.etapas.map((e, i) => {
            const ok = !!st.feito[i], ctx = i > 0 && contexto(i);
            return '<article class="fl-step' + (ok ? ' done' : '') + '" id="et' + i + '"><div class="fl-n">' + (ok ? '<i class="fa-solid fa-check"></i>' : i + 1) + '</div><div class="fl-b">' +
                '<h2>' + esc(e.titulo) + '</h2><p>' + esc(e.objetivo) + '</p>' +
                '<div class="fl-act"><a class="btn small primary" href="' + BIB + '#m=' + e.modelo + '" target="_blank" rel="noopener"><i class="fa-solid fa-up-right-from-square"></i> Abrir o modelo</a>' +
                (i > 0 ? '<button type="button" class="btn small" data-ctx="' + i + '"' + (ctx ? '' : ' disabled title="Cole a resposta de uma etapa anterior para gerar o contexto"') + '><i class="fa-regular fa-copy"></i> Copiar o contexto das etapas anteriores</button>' : '') + '</div>' +
                (i > 0 && !ctx ? '<p class="fl-tip">Sem respostas coladas nas etapas anteriores, este modelo funciona sozinho; com elas, a IA mantém a coerência.</p>' : '') +
                '<label class="fl-lbl" for="fr' + i + '">Resposta aprovada desta etapa <span>(cole só o que vai usar adiante)</span></label>' +
                '<textarea id="fr' + i + '" data-r="' + i + '" rows="' + (st.resp[i] ? 6 : 3) + '" placeholder="Cole aqui a parte da resposta da IA que você revisou e aprovou.">' + esc(st.resp[i] || '') + '</textarea>' +
                '<label class="fl-done"><input type="checkbox" data-d="' + i + '"' + (ok ? ' checked' : '') + '> Etapa concluída</label></div></article>';
        }).join('');
    }
    function openFluxo(f) { cur = f; renderHead(); renderSteps(); $('#flList').hidden = true; $('#flView').hidden = false; document.title = f.titulo + ' | Fluxos encadeados'; window.scrollTo(0, 0); }
    function markdown() {
        const st = estado(cur.id);
        return '# ' + cur.titulo + '\n\n' + cur.descricao + '\n\n' + cur.etapas.map((e, i) => '## Etapa ' + (i + 1) + ': ' + e.titulo + (st.feito[i] ? ' (concluída)' : '') + '\n\n_' + e.objetivo + '_\n\n' + (String(st.resp[i] || '').trim() || '(sem resposta registrada)')).join('\n\n') + '\n\n---\nGerado em learningfly.com.br. Revise antes de usar.\n';
    }
    function route() {
        const m = location.hash.match(/^#f=([\w-]+)$/), f = m && FL.find(x => x.id === m[1]);
        if (f) return openFluxo(f);
        cur = null; $('#flView').hidden = true; $('#flList').hidden = false; document.title = (CFG.titulo || 'Fluxos de prompts encadeados') + ' | Learning Fly'; renderList();
    }
    function start() {
        S = ST.get({});
        $('#flSteps').addEventListener('input', e => {
            const i = e.target.dataset.r; if (i == null || !cur) return;
            estado(cur.id).resp[i] = e.target.value; S[cur.id].atualizado = new Date().toISOString();
            clearTimeout(tSave); tSave = setTimeout(() => {
                save();
                /* atualiza só os botões de contexto, sem redesenhar os campos */
                $$('#flSteps [data-ctx]').forEach(b => { const ok = !!contexto(+b.dataset.ctx); b.disabled = !ok; b.title = ok ? '' : 'Cole a resposta de uma etapa anterior para gerar o contexto'; });
            }, 300);
        });
        $('#flSteps').addEventListener('change', e => {
            const i = e.target.dataset.d; if (i == null || !cur) return;
            const st = estado(cur.id); if (e.target.checked) st.feito[i] = true; else delete st.feito[i];
            st.atualizado = new Date().toISOString(); save(); renderHead();
            e.target.closest('.fl-step').classList.toggle('done', e.target.checked);
            e.target.closest('.fl-step').querySelector('.fl-n').innerHTML = e.target.checked ? '<i class="fa-solid fa-check"></i>' : (+i + 1);
            if (e.target.checked) { const nx = document.getElementById('et' + (+i + 1)); if (nx) nx.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); else K.toast('Fluxo concluído. Baixe o documento com todas as etapas.'); }
        });
        $('#flSteps').addEventListener('click', e => {
            const b = e.target.closest('[data-ctx]'); if (!b) return;
            const t = contexto(+b.dataset.ctx); if (!t) return;
            K.copy(t, t.length > LIMITE ? 'Contexto copiado, mas está longo. Considere resumir as respostas anteriores.' : 'Contexto copiado. Cole antes do prompt do modelo, na mesma mensagem.');
        });
        $('#flHead').addEventListener('click', e => {
            if (e.target.closest('#flDown')) K.download('fluxo-' + cur.id + '.md', markdown());
            const r = e.target.closest('#flReset');
            if (r) {
                if (r.dataset.armed) { delete S[cur.id]; save(); renderHead(); renderSteps(); K.toast('Fluxo recomeçado.'); return; }
                r.dataset.armed = '1'; r.classList.add('armed'); r.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Confirmar: apagar respostas';
                setTimeout(() => { if (r.isConnected && r.dataset.armed) { delete r.dataset.armed; r.classList.remove('armed'); r.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Recomeçar'; } }, 4000);
            }
        });
        $('.bl-back').addEventListener('click', e => { e.preventDefault(); history.pushState(null, '', location.pathname); route(); });
        window.addEventListener('hashchange', route);
        route();
        if (MD) MD.lembrete(IA);
    }
    K.loadJSON(CFG.data || '../dados/fluxos.json').then(d => { FL = d.fluxos; start(); }).catch(err => K.loadError($('#flGrid'), err));
})();
