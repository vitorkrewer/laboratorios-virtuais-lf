/* 1001 prompts prontos. Lê ia/dados/1001/prompts.json ({secoes, prompts:[{id, s, t, p}]}).
   Endereços: #s=secao filtra; #fav mostra os favoritos; #q=texto já abre com a busca; #p=id abre o formulário de um prompt.
   Favoritos e campos preenchidos ficam no localStorage deste navegador. */
(function () {
    'use strict';
    const K = window.PromptKit, $ = K.$, $$ = K.$$, esc = K.esc;
    /* outra página pode reaproveitar este arquivo: window.MIL_CONFIG = { data, store, iaRoot, biblioteca } */
    const CFG = window.MIL_CONFIG || {};
    const IA = CFG.iaRoot || '../';
    const ST = K.store(CFG.store || 'ia.1001.v1');
    const PER = 60;
    const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    let SEC = [], P = [], BYID = {}, S, shown = PER, cur = null, lastFocus = null;
    const F = { q: '', s: 'todas', e: 'todas' };
    let ETAPAS = [];
    /* etapas (opcional): o arquivo traz "etapas": [{ id, rotulo, curto }] e cada prompt "e": [ids]; prompt sem "e" vale para todas */
    const etapaOk = p => F.e === 'todas' || !p.e || !p.e.length || p.e.includes(F.e);
    const save = () => ST.set(S);
    /* trechos a preencher; marcadores em maiúsculas, como [VERIFICAR], são instruções para a IA e ficam como estão */
    const marcador = k => /^[A-ZÀ-Ý0-9 ]+$/.test(k);
    const trechos = p => { const out = []; (p.match(/\[[^\]]+\]/g) || []).forEach(m => { const k = m.slice(1, -1); if (!marcador(k) && !out.includes(k)) out.push(k); }); return out; };
    /* perfil (ia/oficina/meus-dados.js): preenche trechos como [negócio], [público], [cidade] */
    const MD = window.MeusDados || null;
    if (MD && CFG.perfil && MD.usarAreas) MD.usarAreas(CFG.perfil);
    const doPerfil = k => { if (!MD) return ''; const pf = MD.perfil(), id = MD.perfilDoTrecho(k); return pf.auto && id ? String(pf.campos[id] || '').trim() : ''; };
    const marca = t => esc(t).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>');

    function lista() {
        const q = norm(F.q).split(/\s+/).filter(Boolean);
        return P.filter(p => (F.s === 'todas' || (F.s === 'fav' ? S.fav.includes(p.id) : p.s === F.s)) && etapaOk(p) && q.every(w => p._n.includes(w)));
    }
    function card(p) {
        const sc = SEC.find(x => x.id === p.s), fav = S.fav.includes(p.id), tem = trechos(p.p).length;
        return '<article class="mp-card" style="--c:' + sc.cor + '">' +
            '<div class="mp-top"><span class="mp-sec"><i class="fa-solid ' + sc.icone + '"></i>' + esc(sc.titulo) + '</span>' +
            '<button type="button" class="mp-fav' + (fav ? ' on' : '') + '" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remover dos' : 'Adicionar aos') + ' favoritos: ' + esc(p.t) + '"><i class="fa-' + (fav ? 'solid' : 'regular') + ' fa-star"></i></button></div>' +
            '<h3>' + esc(p.t) + '</h3><p>' + marca(p.p) + '</p>' +
            '<div class="mp-act"><button type="button" class="btn small primary" data-copy="' + p.id + '"><i class="fa-regular fa-copy"></i> Copiar</button>' +
            (tem ? '<button type="button" class="btn small ghost" data-fill="' + p.id + '"><i class="fa-solid fa-pen-to-square"></i> Preencher</button>' : '') +
            '<span class="mp-n">' + (ETAPAS.length && p.e && p.e.length ? p.e.map(x => esc((ETAPAS.find(e => e.id === x) || { curto: x }).curto)).join(' · ') + ' · ' : '') + 'nº ' + p._i + '</span></div></article>';
    }
    function renderSecs() {
        const nf = S.fav.length, cnt = id => P.filter(p => p.s === id && etapaOk(p)).length;
        const be = $('#mpEtapa');
        if (be) { be.hidden = !ETAPAS.length; be.innerHTML = [['todas', 'Todas as etapas']].concat(ETAPAS.map(e => [e.id, e.rotulo])).map(e => '<label class="' + (F.e === e[0] ? 'on' : '') + '"><input type="radio" name="mpEtapa" value="' + e[0] + '"' + (F.e === e[0] ? ' checked' : '') + '>' + esc(e[1]) + '</label>').join(''); }
        $('#mpSecs').innerHTML = '<button type="button" class="bl-chip' + (F.s === 'todas' ? ' on' : '') + '" data-s="todas" aria-pressed="' + (F.s === 'todas') + '"><i class="fa-solid fa-layer-group"></i>Todas <small>' + P.filter(etapaOk).length + '</small></button>' +
            '<button type="button" class="bl-chip' + (F.s === 'fav' ? ' on' : '') + '" data-s="fav" style="--c:#fbbf24" aria-pressed="' + (F.s === 'fav') + '"><i class="fa-solid fa-star"></i>Favoritos <small>' + nf + '</small></button>' +
            SEC.map(s => '<button type="button" class="bl-chip' + (F.s === s.id ? ' on' : '') + '" data-s="' + s.id + '" style="--c:' + s.cor + '" aria-pressed="' + (F.s === s.id) + '"><i class="fa-solid ' + s.icone + '"></i>' + esc(s.titulo) + ' <small>' + cnt(s.id) + '</small></button>').join('');
        const box = $('#mpSecs'), on = box.querySelector('.on');  /* no celular a faixa rola na horizontal: mostra a seção atual */
        if (on && box.scrollWidth > box.clientWidth) box.scrollLeft = on.offsetLeft - box.offsetLeft - (box.clientWidth - on.offsetWidth) / 2;
        const sc = SEC.find(x => x.id === F.s), d = $('#mpDesc');
        d.hidden = !sc && F.s !== 'fav';
        d.innerHTML = sc ? esc(sc.descricao) : F.s === 'fav' ? 'Toque na estrela de um prompt para guardá-lo aqui.' : '';
    }
    function renderList() {
        renderSecs();
        const L = lista(), n = Math.min(shown, L.length);
        $('#mpCount').textContent = L.length === P.length ? P.length + ' prompts' : !F.q && F.s === 'todas' ? L.length + ' prompts nesta etapa' : L.length + (L.length === 1 ? ' prompt encontrado' : ' prompts encontrados');
        $('#mpGrid').innerHTML = L.length ? L.slice(0, n).map(card).join('') :
            '<div class="mp-empty">' + (F.s === 'fav' && !F.q ? 'Você ainda não tem favoritos. Toque na <i class="fa-regular fa-star"></i> de um prompt para guardá-lo.' : 'Nenhum prompt encontrado. Tente outra palavra ou procure um modelo completo na <a href="' + (CFG.biblioteca || '../biblioteca/') + '#q=' + encodeURIComponent(F.q) + '">biblioteca</a>.') + '</div>';
        const more = $('#mpMore'); more.hidden = L.length <= n;
        more.innerHTML = '<i class="fa-solid fa-chevron-down"></i> Mostrar mais (' + (L.length - n) + ' restantes)';
    }
    function setHash() {
        const h = F.s === 'fav' ? '#fav' : F.s !== 'todas' ? '#s=' + F.s : '';
        history.replaceState(null, '', h || location.pathname);
    }

    /* ---------- preencher ---------- */
    function montar(p) {
        const v = S.vals[p.id] || {};
        return p.p.replace(/\[([^\]]+)\]/g, (m, k) => marcador(k) ? m : k in v ? (String(v[k]).trim() || m) : (doPerfil(k) || m));
    }
    /* os campos crescem com o texto, até um limite; depois rolam */
    function grow(t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 2, 320) + 'px'; }
    function prev() { $('#mpPrev').innerHTML = marca(montar(cur)); }
    function openFill(p) {
        cur = p; lastFocus = document.activeElement;
        const v = S.vals[p.id] || {};
        $('#mpMT').textContent = p.t;
        $('#mpFields').innerHTML = trechos(p.p).map((k, i) => {
            const longo = /cole|texto|lista|anota|descri|dados|relato|mensagem|e-mail|resum|c[oó]digo|perguntas|respostas|gastos|tarefas/i.test(k);
            const id = 'mpf' + i, pf = k in v ? '' : doPerfil(k), val = esc(k in v ? v[k] : pf);
            return '<label class="mp-f" for="' + id + '"><span>' + esc(k) + (pf ? ' <em class="mp-pf"><i class="fa-solid fa-id-card"></i> do seu perfil</em>' : '') + '</span>' + '<textarea id="' + id + '" data-k="' + esc(k) + '" rows="' + (longo ? 4 : 2) + '" data-min="' + (longo ? 4 : 2) + '" spellcheck="true">' + val + '</textarea></label>';
        }).join('');
        prev();
        $('#mpModal').hidden = false; document.body.classList.add('mp-lock');
        $$('#mpFields textarea').forEach(grow);
        const f = $('#mpFields input, #mpFields textarea'); if (f) f.focus();
        history.replaceState(null, '', '#p=' + p.id);
    }
    function closeFill() {
        $('#mpModal').hidden = true; document.body.classList.remove('mp-lock'); cur = null; setHash();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function route() {
        const h = decodeURIComponent(location.hash.slice(1));
        let m;
        if (h === 'fav') F.s = 'fav';
        else if ((m = h.match(/^s=([\w-]+)$/)) && SEC.some(s => s.id === m[1])) F.s = m[1];
        else if ((m = h.match(/^q=(.+)$/))) { F.q = m[1]; F.s = 'todas'; $('#mpQ').value = F.q; history.replaceState(null, '', location.pathname); }
        shown = PER; renderList();
        if ((m = h.match(/^p=([\w-]+)$/)) && BYID[m[1]]) openFill(BYID[m[1]]);
    }
    function start() {
        S = ST.get({ fav: [], vals: {} }); S.fav = (S.fav || []).filter(id => BYID[id]); S.vals = S.vals || {};
        const etP = MD && MD.etapaPerfil ? MD.etapaPerfil() : '';
        if (S.etapa && ETAPAS.some(e => e.id === S.etapa)) F.e = S.etapa;
        else if (etP && ETAPAS.some(e => e.id === etP)) F.e = etP;
        const be = $('#mpEtapa'); if (be) be.addEventListener('change', e => { F.e = e.target.value; S.etapa = F.e; save(); shown = PER; renderList(); });
        $('#mpStats').innerHTML = '<span><b>' + P.length + '</b> prompts</span><span><b>' + SEC.length + '</b> seções</span><span><b>' + P.filter(p => trechos(p.p).length).length + '</b> com campos para preencher</span>';
        $('#mpQ').addEventListener('input', e => { F.q = e.target.value; shown = PER; renderList(); });
        $('#mpSecs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; F.s = b.dataset.s; shown = PER; setHash(); renderList(); });
        $('#mpMore').addEventListener('click', () => { shown += PER; renderList(); });
        $('#mpGrid').addEventListener('click', e => {
            const c = e.target.closest('[data-copy]'), f = e.target.closest('[data-fill]'), fv = e.target.closest('[data-fav]');
            if (c) { const t = montar(BYID[c.dataset.copy]); K.copy(t, trechos(t).length ? 'Copiado. Troque os [trechos] antes de enviar.' : 'Prompt copiado. Cole numa conversa nova com a IA.'); }
            else if (f) openFill(BYID[f.dataset.fill]);
            else if (fv) {
                const id = fv.dataset.fav, i = S.fav.indexOf(id);
                if (i < 0) S.fav.push(id); else S.fav.splice(i, 1);
                save();
                if (F.s === 'fav') renderList();
                else { const on = i < 0; fv.classList.toggle('on', on); fv.setAttribute('aria-pressed', on); fv.innerHTML = '<i class="fa-' + (on ? 'solid' : 'regular') + ' fa-star"></i>'; renderSecs(); }
                K.toast(i < 0 ? 'Guardado nos favoritos.' : 'Removido dos favoritos.');
            }
        });
        $('#mpFields').addEventListener('input', e => {
            const k = e.target.dataset.k; if (!cur || !k) return;
            if (e.target.tagName === 'TEXTAREA') grow(e.target);
            S.vals[cur.id] = S.vals[cur.id] || {}; S.vals[cur.id][k] = e.target.value;
            save(); prev();
        });
        $('#mpMCopy').addEventListener('click', () => {
            const t = montar(cur);
            K.copy(t, trechos(t).length ? 'Copiado. Ainda há [trechos] para completar.' : 'Prompt copiado. Cole numa conversa nova com a IA.');
        });
        $('#mpMClear').addEventListener('click', () => { delete S.vals[cur.id]; save(); openFill(cur); });
        const gs = $('#mpMSave');
        if (gs) { gs.hidden = !MD; gs.addEventListener('click', () => {
            const sc = SEC.find(x => x.id === cur.s);
            MD.guardarPrompt({ titulo: cur.t, texto: montar(cur), pasta: sc.titulo, origem: { tipo: '1001', ref: 'nº ' + cur._i, link: location.pathname + '#p=' + cur.id } });
            K.toast('Guardado em Minha área > Meus prompts.');
        }); }
        $('#mpClose').addEventListener('click', closeFill);
        $('#mpModal').addEventListener('click', e => { if (e.target.id === 'mpModal') closeFill(); });
        document.addEventListener('keydown', e => {
            if ($('#mpModal').hidden) return;
            if (e.key === 'Escape') closeFill();
            else if (e.key === 'Tab') {
                const fs = $$('#mpModal button, #mpModal input, #mpModal textarea'), a = fs[0], z = fs[fs.length - 1];
                if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
                else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
            }
        });
        window.addEventListener('hashchange', route);
        route();
        if (MD) MD.lembrete(IA);
    }
    K.loadJSON(CFG.data || '../dados/1001/prompts.json').then(d => {
        SEC = d.secoes; P = d.prompts; ETAPAS = d.etapas || [];
        P.forEach((p, i) => { p._i = i + 1; BYID[p.id] = p; const sc = SEC.find(s => s.id === p.s); p._n = norm([p.t, p.p, sc.titulo].join(' ')); });
        start();
    }).catch(err => K.loadError($('#mpGrid'), err));
})();
