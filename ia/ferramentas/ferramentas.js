/* Guia de ferramentas de IA. Lê ia/dados/modelos/ferramentas.json e, em cada guia, a coleção da Biblioteca
   com o mesmo id da ferramenta. Endereços: #id abre o guia de uma ferramenta; #p=id abre um roteiro por público. */
(function () {
    'use strict';
    const K = window.PromptKit, $ = K.$, esc = K.esc;
    const DATA = '../dados/modelos/';
    let FR, NIV = {};
    const COLS = {};
    const byId = id => FR.ferramentas.find(f => f.id === id);
    const pubById = id => (FR.publicos || []).find(p => p.id === id);
    const toolInfo = id => byId(id) || FR.qualquer;
    function loadCols(ids) {
        return Promise.all(ids.filter(id => !COLS[id]).map(id => K.loadJSON(DATA + id + '.json').then(c => { COLS[id] = c; })));
    }

    function toolCard(f) {
        return '<a class="fr-card" href="#' + f.id + '" style="--c:' + f.cor + '">' +
            '<span class="bl-ic"><i class="fa-solid ' + f.icone + '"></i></span>' +
            '<b>' + esc(f.nome) + '</b><span class="fr-tipo">' + esc(f.tipo) + ' · ' + esc(f.empresa) + '</span>' +
            '<span class="bl-res">' + esc(f.paraQuem) + '</span>' +
            '<span class="fr-go">Ver o guia <i class="fa-solid fa-arrow-right"></i></span></a>';
    }
    function renderHome() {
        $('#frTools').innerHTML = FR.ferramentas.map(toolCard).join('');
        $('#frPick').innerHTML = FR.escolher.map(e => {
            const f = byId(e.usar);
            return '<a class="fr-pick-row" href="#' + f.id + '" style="--c:' + f.cor + '"><span>' + esc(e.quero) + '</span><b><i class="fa-solid ' + f.icone + '"></i> ' + esc(f.nome) + '</b></a>';
        }).join('');
        $('#frPubs').innerHTML = (FR.publicos || []).map(p => '<a class="fr-card" href="#p=' + p.id + '" style="--c:' + p.cor + '">' +
            '<span class="bl-ic"><i class="fa-solid ' + p.icone + '"></i></span><b>' + esc(p.titulo) + '</b>' +
            '<span class="bl-res">' + esc(p.resumo) + '</span><span class="fr-go">Ver o roteiro <i class="fa-solid fa-arrow-right"></i></span></a>').join('');
        $('#frRules').innerHTML = FR.regras.map(r => '<div class="fr-rule"><i class="fa-solid ' + r.icone + '"></i><b>' + esc(r.titulo) + '</b><span>' + esc(r.texto) + '</span></div>').join('');
    }

    function list(items, cls) { return '<ul class="' + cls + '">' + items.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>'; }
    function modelsHtml(f) {
        const c = COLS[f.id];
        if (!c) return '<p class="muted-p">Carregando os prompts...</p>';
        return '<div class="bl-grid">' + c.modelos.map(m => '<a class="bl-card" href="../biblioteca/#m=' + c.id + '/' + m.id + '" style="--c:' + c.cor + '">' +
            '<b>' + esc(m.titulo) + '</b><span class="bl-res">' + esc(m.resumo || '') + '</span>' +
            '<span class="bl-meta"><span class="bl-lv ' + m.nivel + '">' + esc(NIV[m.nivel] || m.nivel) + '</span><span>Preencher e copiar</span></span></a>').join('') + '</div>';
    }
    function renderTool(f) {
        const others = FR.ferramentas.filter(x => x !== f);
        $('#frTool').innerHTML =
            '<a class="bl-back" href="#"><i class="fa-solid fa-arrow-left"></i> Todas as ferramentas</a>' +
            '<div class="fr-head" style="--c:' + f.cor + '">' +
                '<span class="fr-hic"><i class="fa-solid ' + f.icone + '"></i></span>' +
                '<div><span class="eyebrow">' + esc(f.tipo) + ' · ' + esc(f.empresa) + '</span><h1>' + esc(f.nome) + '</h1>' +
                '<p>' + esc(f.resumo) + '</p>' +
                '<p class="fr-para"><b>Para quem:</b> ' + esc(f.paraQuem) + '</p>' +
                '<div class="fr-actions"><a class="btn primary" href="../biblioteca/#c=' + f.id + '"><i class="fa-solid fa-book-open-reader"></i> Prompts para ' + esc(f.nome) + '</a>' +
                '<a class="btn small" href="' + f.site.href + '" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Site oficial: ' + esc(f.site.rotulo) + '</a></div></div>' +
            '</div>' +
            '<section class="block"><div class="block-head"><span class="kicker">O que dá para fazer</span><h2>Principais recursos</h2></div>' +
                '<div class="fr-feats">' + f.recursos.map(r => '<div class="fr-feat" style="--c:' + f.cor + '"><b>' + esc(r.titulo) + '</b><span>' + esc(r.texto) + '</span></div>').join('') + '</div></section>' +
            '<section class="block"><div class="block-head"><span class="kicker">Primeiros passos</span><h2>Do zero ao primeiro resultado</h2></div>' +
                '<ol class="of-path">' + f.passos.map(p => '<li>' + esc(p) + '</li>').join('') + '</ol></section>' +
            '<section class="block"><div class="fr-two">' +
                '<div class="fr-box ok"><h3><i class="fa-solid fa-circle-check"></i> Boas práticas</h3>' + list(f.praticas, 'fr-list') + '</div>' +
                '<div class="fr-box warn"><h3><i class="fa-solid fa-triangle-exclamation"></i> Cuidados</h3>' + list(f.cuidados, 'fr-list') + '</div>' +
            '</div></section>' +
            '<section class="block"><div class="block-head"><span class="kicker">Prompts prontos</span><h2>Para usar no ' + esc(f.nome) + '</h2>' +
                '<p class="muted-p">Abra, preencha os campos e copie. O prompt aparece anotado, parte por parte.</p></div>' +
                '<div id="frModels">' + modelsHtml(f) + '</div></section>' +
            (f.estude ? '<section class="block"><div class="lab-note"><i class="fa-solid fa-book"></i> Para entender o que está por trás: <a href="' + f.estude.href + '">' + esc(f.estude.titulo) + '</a>.</div></section>' : '') +
            '<section class="block"><div class="block-head"><span class="kicker">Outras ferramentas</span></div><div class="fr-tools small">' + others.map(toolCard).join('') + '</div></section>';
        document.title = f.nome + ' | Guia de Ferramentas de IA';
    }

    function modelLink(ref) {
        const [cid, mid] = ref.split('/'), c = COLS[cid], m = c && c.modelos.find(x => x.id === mid);
        if (!m) return '';
        return '<a class="fr-mlink" href="../biblioteca/#m=' + cid + '/' + mid + '" style="--c:' + c.cor + '"><i class="fa-solid ' + c.icone + '"></i>' + esc(m.titulo) + '</a>';
    }
    function renderPub(p) {
        const step = (s, i) => {
            const t = toolInfo(s.ferramenta), tl = byId(s.ferramenta);
            return '<li class="fr-step" style="--c:' + t.cor + '"><span class="fr-num">' + (i + 1) + '</span><div>' +
                (tl ? '<a class="fr-tchip" href="#' + tl.id + '">' : '<span class="fr-tchip">') + '<i class="fa-solid ' + t.icone + '"></i> ' + esc(t.nome) + (tl ? '</a>' : '</span>') +
                '<h3>' + esc(s.titulo) + '</h3><p>' + esc(s.texto) + '</p><div class="fr-mlinks">' + s.modelos.map(modelLink).join('') + '</div></div></li>';
        };
        const others = FR.publicos.filter(x => x !== p);
        $('#frTool').innerHTML =
            '<a class="bl-back" href="#"><i class="fa-solid fa-arrow-left"></i> Todas as ferramentas</a>' +
            '<div class="fr-head" style="--c:' + p.cor + '"><span class="fr-hic"><i class="fa-solid ' + p.icone + '"></i></span>' +
                '<div><span class="eyebrow">Roteiro por público</span><h1>' + esc(p.titulo) + '</h1><p>' + esc(p.resumo) + '</p>' +
                '<div class="fr-actions"><a class="btn primary" href="../biblioteca/#c=' + p.colecao + '"><i class="fa-solid fa-book-open-reader"></i> Todos os prompts da coleção</a>' +
                (p.link ? (/^https?:/.test(p.link.href) ? '<a class="btn small" href="' + p.link.href + '" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> ' : '<a class="btn small" href="' + p.link.href + '"><i class="fa-solid fa-chalkboard-user"></i> ') + esc(p.link.rotulo) + '</a>' : '') + '</div></div></div>' +
            '<section class="block"><div class="block-head"><span class="kicker">Passo a passo</span><h2>Como combinar as ferramentas</h2>' +
                '<p class="muted-p">"Qualquer assistente" quer dizer que o passo funciona no chat que você já usa.</p></div>' +
                '<ol class="fr-steps">' + p.passos.map(step).join('') + '</ol></section>' +
            '<section class="block"><div class="fr-box warn"><h3><i class="fa-solid fa-triangle-exclamation"></i> Cuidados</h3><ul class="fr-list">' + p.cuidados.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div></section>' +
            '<section class="block"><div class="block-head"><span class="kicker">Outros roteiros</span></div><div class="fr-tools small">' +
                others.map(o => '<a class="fr-card" href="#p=' + o.id + '" style="--c:' + o.cor + '"><span class="bl-ic"><i class="fa-solid ' + o.icone + '"></i></span><b>' + esc(o.titulo) + '</b><span class="fr-go">Ver o roteiro <i class="fa-solid fa-arrow-right"></i></span></a>').join('') + '</div></section>';
        document.title = p.titulo + ' | Guia de Ferramentas de IA';
    }

    function route() {
        const pm = decodeURIComponent(location.hash.slice(1)).match(/^p=([\w-]+)$/), pub = pm && pubById(pm[1]);
        if (pub) {
            $('#frHome').hidden = true; $('#frTool').hidden = false;
            const refs = [...new Set(pub.passos.flatMap(s => s.modelos.map(r => r.split('/')[0])))];
            loadCols(refs).then(() => renderPub(pub)).catch(e => K.loadError($('#frTool'), e));
            window.scrollTo(0, 0);
            return;
        }
        const id = decodeURIComponent(location.hash.slice(1)), f = id && byId(id);
        $('#frHome').hidden = !!f; $('#frTool').hidden = !f;
        if (f) {
            renderTool(f);
            if (!COLS[f.id]) K.loadJSON(DATA + f.id + '.json').then(c => { COLS[f.id] = c; if (location.hash.slice(1) === f.id) $('#frModels').innerHTML = modelsHtml(f); }).catch(e => K.loadError($('#frModels'), e));
        } else document.title = 'Guia de Ferramentas de IA | Learning Fly';
        window.scrollTo(0, 0);
    }

    Promise.all([K.loadJSON(DATA + 'ferramentas.json'), K.loadJSON(DATA + 'indice.json')]).then(([fr, idx]) => {
        FR = fr;
        idx.niveis.forEach(n => { NIV[n.id] = n.rotulo; });
        $('#frAviso').innerHTML = '<i class="fa-solid fa-circle-info"></i> ' + esc(FR.aviso) + (FR.atualizado ? ' <span class="muted-p">Revisado em ' + esc(FR.atualizado) + '.</span>' : '');
        renderHome();
        $('#frTool').addEventListener('click', e => { if (e.target.closest('.bl-back')) { e.preventDefault(); history.pushState(null, '', location.pathname); route(); } });
        window.addEventListener('hashchange', route);
        route();
    }).catch(err => K.loadError($('#frTools'), err));
})();
