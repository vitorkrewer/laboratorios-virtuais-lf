/* Minha área: perfil, meus prompts e backup em arquivo. Os dados são lidos e gravados por ia/oficina/meus-dados.js. */
(function () {
    'use strict';
    const K = window.PromptKit, D = window.MeusDados, $ = K.$, $$ = K.$$, esc = K.esc;
    const F = { q: '', pasta: '' };
    let editando = null;   /* id do item em edição, ou 'novo' */
    let pendente = null;   /* backup lido e ainda não confirmado */
    const ORIGEM = { biblioteca: 'Biblioteca', '1001': '1001 prompts', avaliador: 'Avaliador', fluxo: 'Fluxo', manual: 'Escrito por você' };
    const data = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }); };

    /* ---------- resumo no topo ---------- */
    function stats() {
        const rs = D.resumo(D.atuais()), n = k => (rs.find(x => x.chave === k) || { n: 0 }).n;
        $('#maStats').innerHTML = '<span><b>' + n('ia.meus.v1') + '</b> prompts guardados</span><span><b>' + n('ia.perfil.v1') + '</b> campos no perfil</span><span><b>' + ((D.ler('ia.1001.v1') || {}).fav || []).length + '</b> favoritos nos 1001</span>';
    }

    /* ---------- perfil ---------- */
    function renderPerfil() {
        const p = D.perfil(), alvo = (location.hash.match(/^#perfil-([\w-]+)$/) || [])[1];
        $('#maAuto').checked = p.auto;
        const campo = c => {
            const v = p.campos[c.id] || '', ajuda = c.ajuda ? '<span class="help">' + esc(c.ajuda) + '</span>' : '';
            const ctl = c.tipo === 'select' ? '<select id="pf-' + c.id + '" data-p="' + c.id + '"><option value="">Não definir</option>' + c.opcoes.map(o => '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>' :
                '<input type="text" id="pf-' + c.id + '" data-p="' + c.id + '" value="' + esc(v) + '" placeholder="' + esc(c.ph || '') + '" autocomplete="off">';
            return '<div class="gp-field"><label for="pf-' + c.id + '">' + esc(c.rotulo) + '</label>' + ctl + ajuda + '</div>';
        };
        $('#maPerfil').innerHTML = (D.AREAS || [{ id: '', titulo: 'Perfil' }]).map(a => {
            const cs = D.PERFIL.filter(c => !a.id || c.area === a.id), n = cs.filter(c => String(p.campos[c.id] || '').trim()).length;
            const aberto = alvo ? alvo === a.id : (n > 0 || a.id === 'geral');
            return '<details class="ma-area" id="perfil-' + a.id + '"' + (aberto ? ' open' : '') + '><summary><i class="fa-solid ' + (a.icone || 'fa-id-card') + '"></i><b>' + esc(a.titulo) + '</b><small>' + (n ? n + ' de ' + cs.length + ' preenchidos' : 'vazio') + '</small></summary>' +
                (a.desc ? '<p class="muted-p">' + esc(a.desc) + '</p>' : '') + '<div class="ma-perfil">' + cs.map(campo).join('') + '</div></details>';
        }).join('');
        if (alvo) { const el = document.getElementById('perfil-' + alvo); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60); }
    }
    let tSave;
    function salvarPerfil() {
        const campos = {};
        $$('#maPerfil [data-p]').forEach(i => { const v = i.value.trim(); if (v) campos[i.dataset.p] = v; });
        D.salvarPerfil({ campos, auto: $('#maAuto').checked });
        $$('#maPerfil .ma-area').forEach(d => { const fs = $$('[data-p]', d), n = fs.filter(i => i.value.trim()).length; d.querySelector('summary small').textContent = n ? n + ' de ' + fs.length + ' preenchidos' : 'vazio'; });
        clearTimeout(tSave); $('#maPSaved').textContent = 'Perfil salvo neste navegador.';
        tSave = setTimeout(() => { $('#maPSaved').textContent = ''; }, 2500);
        stats(); renderResumo();
    }

    /* ---------- meus prompts ---------- */
    const pastas = () => Array.from(new Set(D.meus().map(i => i.pasta).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    function renderPastas() {
        const ps = pastas(), sel = $('#maPasta');
        if (F.pasta && !ps.includes(F.pasta)) F.pasta = '';
        sel.innerHTML = '<option value="">Todas as pastas</option>' + ps.map(p => '<option value="' + esc(p) + '"' + (p === F.pasta ? ' selected' : '') + '>' + esc(p) + '</option>').join('');
        sel.parentElement.hidden = !ps.length;
    }
    function formItem(it) {
        const ps = pastas();
        return '<form class="ma-edit" data-edit="' + esc(it.id) + '">' +
            '<div class="gp-grid2"><div class="gp-field"><label for="me-t">Título</label><input id="me-t" name="titulo" type="text" maxlength="140" required value="' + esc(it.titulo || '') + '" placeholder="Ex.: E-mail de cobrança gentil"></div>' +
            '<div class="gp-field"><label for="me-p">Pasta</label><input id="me-p" name="pasta" type="text" list="me-pl" maxlength="60" value="' + esc(it.pasta || '') + '" placeholder="Ex.: Clientes"><datalist id="me-pl">' + ps.map(p => '<option value="' + esc(p) + '">').join('') + '</datalist></div></div>' +
            '<div class="gp-field"><label for="me-x">Prompt</label><textarea id="me-x" name="texto" rows="9" required placeholder="Escreva ou cole o prompt">' + esc(it.texto || '') + '</textarea></div>' +
            '<div class="gp-field"><label for="me-n">Nota (opcional)</label><input id="me-n" name="nota" type="text" maxlength="300" value="' + esc(it.nota || '') + '" placeholder="Ex.: funcionou melhor pedindo 3 versões"></div>' +
            '<div class="ma-act"><button type="submit" class="btn small primary"><i class="fa-solid fa-check"></i> Salvar</button><button type="button" class="btn small ghost" data-cancel>Cancelar</button>' +
            (it.id !== 'novo' ? '<a class="btn small ghost" href="../avaliador/#m=' + esc(it.id) + '"><i class="fa-solid fa-gauge-high"></i> Avaliar</a>' : '') + '</div></form>';
    }
    function itemHtml(it) {
        if (editando === it.id) return '<article class="ma-item on">' + formItem(it) + '</article>';
        const o = it.origem || {};
        return '<article class="ma-item">' +
            '<div class="ma-top"><h3>' + esc(it.titulo) + '</h3>' + (it.pasta ? '<span class="ma-pasta"><i class="fa-solid fa-folder"></i>' + esc(it.pasta) + '</span>' : '') + '</div>' +
            '<p class="ma-meta">' + esc(ORIGEM[o.tipo] || 'Escrito por você') + (o.ref && o.link ? ' · <a href="' + esc(o.link) + '">' + esc(o.ref) + '</a>' : o.ref ? ' · ' + esc(o.ref) : '') + ' · ' + data(it.atualizado) + '</p>' +
            (it.nota ? '<p class="ma-nota"><i class="fa-regular fa-note-sticky"></i> ' + esc(it.nota) + '</p>' : '') +
            '<details class="ma-txt"><summary>Ver o prompt</summary><pre>' + esc(it.texto) + '</pre></details>' +
            '<div class="ma-act"><button type="button" class="btn small primary" data-copy="' + esc(it.id) + '"><i class="fa-regular fa-copy"></i> Copiar</button>' +
            '<button type="button" class="btn small ghost" data-ed="' + esc(it.id) + '"><i class="fa-solid fa-pen"></i> Editar</button>' +
            '<button type="button" class="btn small ghost ma-del" data-del="' + esc(it.id) + '"><i class="fa-solid fa-trash-can"></i> Excluir</button></div></article>';
    }
    function renderMeus() {
        renderPastas();
        const q = D.norm(F.q).split(/\s+/).filter(Boolean);
        const todos = D.meus(), L = todos.filter(it => (!F.pasta || it.pasta === F.pasta) && q.every(w => D.norm([it.titulo, it.texto, it.pasta, it.nota].join(' ')).includes(w)));
        let html = editando === 'novo' ? '<article class="ma-item on">' + formItem({ id: 'novo' }) + '</article>' : '';
        html += L.map(itemHtml).join('');
        if (!L.length && editando !== 'novo') html = '<div class="mp-empty">' + (todos.length ? 'Nenhum prompt encontrado com esse filtro.' :
            'Você ainda não guardou prompts. Use o botão <strong>Guardar</strong> na <a href="../biblioteca/">Biblioteca</a>, nos <a href="../1001/">1001 prompts</a> ou no <a href="../avaliador/">Avaliador</a>, ou toque em <strong>Novo prompt</strong>.') + '</div>';
        $('#maList').innerHTML = html;
        const f = $('#maList .ma-edit input'); if (f && editando) f.focus();
    }
    function onListClick(e) {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.copy) { const it = D.meus().find(x => x.id === b.dataset.copy); if (it) K.copy(it.texto); }
        else if (b.dataset.ed) { editando = b.dataset.ed; renderMeus(); }
        else if ('cancel' in b.dataset) { editando = null; renderMeus(); }
        else if (b.dataset.del) {
            if (b.dataset.armed) { D.salvarMeus(D.meus().filter(x => x.id !== b.dataset.del)); K.toast('Prompt excluído.'); renderMeus(); stats(); renderResumo(); return; }
            b.dataset.armed = '1'; b.classList.add('armed'); b.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Confirmar exclusão';
            setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.classList.remove('armed'); b.innerHTML = '<i class="fa-solid fa-trash-can"></i> Excluir'; } }, 4000);
        }
    }
    function onSubmit(e) {
        const f = e.target.closest('.ma-edit'); if (!f) return;
        e.preventDefault();
        const v = { titulo: f.titulo.value.trim(), pasta: f.pasta.value.trim(), texto: f.texto.value, nota: f.nota.value.trim() };
        if (!v.titulo || !v.texto.trim()) { K.toast('Preencha o título e o prompt.', true); return; }
        if (f.dataset.edit === 'novo') D.guardarPrompt(Object.assign(v, { origem: { tipo: 'manual' } }));
        else D.salvarMeus(D.meus().map(x => x.id === f.dataset.edit ? Object.assign({}, x, v, { atualizado: new Date().toISOString() }) : x));
        editando = null; K.toast('Prompt salvo.'); renderMeus(); stats(); renderResumo();
    }

    /* ---------- backup ---------- */
    function renderResumo() {
        const rs = D.resumo(D.atuais()), u = D.ultimoBackup();
        $('#maUlt').innerHTML = u ? 'Última cópia baixada em <strong>' + data(u) + '</strong>.' : 'Você ainda não baixou nenhuma cópia.';
        $('#maResumo').innerHTML = rs.length ? '<ul>' + rs.map(r => '<li><span>' + esc(r.nome) + '</span><b>' + esc(r.texto) + '</b></li>').join('') + '</ul>' : '<p class="ma-p">Ainda não há nada guardado neste navegador.</p>';
        $('#maExp').disabled = !rs.length;
    }
    function mostrarImport(r) {
        const box = $('#maImp'); box.hidden = false;
        if (!r.ok) { pendente = null; box.innerHTML = '<p class="ma-err"><i class="fa-solid fa-circle-xmark"></i> ' + esc(r.erro) + '</p><p class="ma-p">Nada foi alterado.</p>'; return; }
        pendente = r;
        box.innerHTML = '<p class="ma-p"><b>Conteúdo do arquivo</b>' + (r.exportadoEm ? ' (cópia de ' + data(r.exportadoEm) + ')' : '') + ':</p>' +
            '<ul class="ma-resumo-l">' + r.resumo.map(x => '<li><span>' + esc(x.nome) + '</span><b>' + esc(x.texto) + '</b></li>').join('') + '</ul>' +
            '<fieldset class="ma-modo"><legend>Como usar este arquivo?</legend>' +
            '<label><input type="radio" name="maModo" value="juntar" checked> <span><b>Juntar</b> com o que já está neste navegador. O que já está aqui é mantido; o arquivo completa o que falta.</span></label>' +
            '<label><input type="radio" name="maModo" value="substituir"> <span><b>Substituir</b> tudo pelo conteúdo do arquivo. O que está aqui hoje e não está no arquivo será apagado.</span></label></fieldset>' +
            '<div class="ma-act"><button type="button" class="btn small primary" id="maOk"><i class="fa-solid fa-check"></i> Confirmar</button><button type="button" class="btn small ghost" id="maNo">Cancelar</button></div>';
    }
    function atualizarTudo() { renderPerfil(); renderMeus(); stats(); renderResumo(); }

    function start() {
        renderPerfil(); renderMeus(); stats(); renderResumo();
        $('#maPerfil').addEventListener('input', salvarPerfil);
        $('#maPerfil').addEventListener('change', e => { if (e.target.tagName === 'SELECT') salvarPerfil(); });
        $('#maAuto').addEventListener('change', salvarPerfil);
        $('#maQ').addEventListener('input', e => { F.q = e.target.value; renderMeus(); });
        $('#maPasta').addEventListener('change', e => { F.pasta = e.target.value; renderMeus(); });
        $('#maNovo').addEventListener('click', () => { editando = 'novo'; renderMeus(); });
        $('#maList').addEventListener('click', onListClick);
        $('#maList').addEventListener('submit', onSubmit);
        $('#maExp').addEventListener('click', () => { const n = D.exportar(); K.toast('Cópia baixada: ' + n); renderResumo(); });
        $('#maFile').addEventListener('change', e => { const f = e.target.files[0]; D.lerArquivo(f).then(mostrarImport); e.target.value = ''; });
        $('#maImp').addEventListener('click', e => {
            if (e.target.closest('#maNo')) { pendente = null; $('#maImp').hidden = true; return; }
            if (e.target.closest('#maOk') && pendente) {
                const modo = ($('#maImp input[name="maModo"]:checked') || {}).value || 'juntar';
                D.importar(pendente.dados, modo); pendente = null;
                $('#maImp').innerHTML = '<p class="ma-ok"><i class="fa-solid fa-circle-check"></i> Dados ' + (modo === 'substituir' ? 'substituídos' : 'juntados') + ' com sucesso.</p>';
                atualizarTudo(); K.toast('Backup carregado.');
            }
        });
        $('#maDel').addEventListener('click', e => {
            const b = e.currentTarget;
            if (b.dataset.armed) { D.apagarTudo(); delete b.dataset.armed; b.classList.remove('armed'); b.innerHTML = '<i class="fa-solid fa-trash-can"></i> Apagar tudo'; atualizarTudo(); K.toast('Tudo apagado deste navegador.'); return; }
            b.dataset.armed = '1'; b.classList.add('armed'); b.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Confirmar: apagar tudo';
            setTimeout(() => { if (b.dataset.armed) { delete b.dataset.armed; b.classList.remove('armed'); b.innerHTML = '<i class="fa-solid fa-trash-can"></i> Apagar tudo'; } }, 5000);
        });
        D.lembrete('../');
    }
    start();
})();
