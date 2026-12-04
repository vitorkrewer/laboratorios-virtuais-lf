/* Oficina de Prompts: kit compartilhado pelo Gerador, pela Biblioteca e pelo Construtor.
   Os modelos ficam em ia/dados/modelos/*.json. Este arquivo sabe ler um modelo, montar o formulário,
   compor o prompt em blocos (papel, contexto, tarefa...), mostrar anotado ou como texto, copiar e baixar.

   Linguagem dos modelos (dentro de "texto" dos blocos):
     {{campo}}            valor do campo; vazio vira [Rótulo do campo]
     {{campo|lista}}      linhas (área de texto) ou opções marcadas, uma por linha, com "- "
     {{campo|lista2}}     igual, com recuo ("  - ")
     {{campo|virgula}}    opções marcadas separadas por vírgula ("a, b e c")
     {{campo|rotulo}}     rótulo da opção escolhida (em vez do texto que ela insere)
     {{#cond}}...{{/cond}}  só entra se a condição valer; {{^cond}}...{{/cond}} só se não valer
     cond = "campo" (preenchido) ou "campo=opcao" (opção escolhida ou marcada)
   Um bloco pode ter "se" ou "senao" com a mesma sintaxe de condição. */
/* menus suspensos estilizados (shared/engine/select.js) */
(function () { var c = document.currentScript; if (!c || window.__lfSelect || !c.src) return; var s = document.createElement('script'); s.src = c.src.replace(/ia\/oficina\/[^\/?#]*([?#].*)?$/, 'shared/engine/select.js'); document.head.appendChild(s); })();

(function () {
    'use strict';
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    let PARTES = {}, PRATICAS = [], MARC = [];

    /* ---------- dados ---------- */
    const cache = {};
    function loadJSON(url) {
        if (!cache[url]) cache[url] = fetch(url, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(url + ': ' + r.status); return r.json(); });
        return cache[url];
    }
    function setMeta(partes, praticas) {
        PARTES = partes.partes || {};
        MARC = partes.marcadores || [];
        PRATICAS = (praticas && praticas.praticas) || [];
    }
    function loadError(el, err) {
        el.innerHTML = '<div class="lab-note" style="border-color:var(--red)"><strong>Não foi possível carregar os modelos.</strong> ' +
            (location.protocol === 'file:' ? 'Abra esta página pelo site (ou por um servidor local), porque o navegador bloqueia a leitura de arquivos JSON abertos direto do disco.' : esc(String(err && err.message || err))) + '</div>';
    }

    /* ---------- modelos e campos ---------- */
    const normOpt = o => typeof o === 'string' ? { id: o, rotulo: o, valor: o } : { id: o.id, rotulo: o.rotulo || o.id, valor: o.valor != null ? o.valor : (o.rotulo || o.id) };
    function prepare(model, colecao) {
        if (model._ok) return model;
        const defs = Object.assign({}, (colecao && colecao.campos) || {});
        (Array.isArray(model.campos) ? model.campos : []).forEach(c => { defs[c.id] = Object.assign({}, defs[c.id] || {}, c); });
        const ids = model.grupos ? [].concat(...model.grupos.map(g => g.campos)) : (Array.isArray(model.campos) ? model.campos.map(c => c.id) : Object.keys(defs));
        model.F = {};
        ids.forEach(id => {
            const d = defs[id]; if (!d) { console.warn('campo sem definição:', id, model.id); return; }
            const f = Object.assign({ id, tipo: 'texto' }, d);
            if (f.opcoes) f.opcoes = f.opcoes.map(normOpt);
            model.F[id] = f;
        });
        model.ids = ids.filter(id => model.F[id]);
        model.grupos = model.grupos || [{ titulo: 'Preencha', icone: 'fa-pen', campos: model.ids }];
        model.obrigatorios = model.obrigatorios || model.ids.filter(id => model.F[id].obrigatorio);
        model.colecao = colecao ? colecao.id : model.colecao;
        model.praticasPermitidas = model.praticasPermitidas || (colecao && colecao.praticas) || PRATICAS.map(p => p.id);
        model.praticas = Object.assign({}, (colecao && colecao.praticasModelo) || {}, model.praticas || {});
        model.praticasPadrao = Object.assign({}, (colecao && colecao.praticasPadrao) || {}, model.praticasPadrao || {});
        model._ok = true;
        return model;
    }
    /* valores efetivos: digitados ou padrão do modelo/campo */
    function effective(model, vals) {
        const d = {};
        model.ids.forEach(id => {
            const f = model.F[id], own = vals[id], def = (model.padroes && model.padroes[id] != null) ? model.padroes[id] : f.padrao;
            if (f.tipo === 'checks') d[id] = (Array.isArray(own) ? own : (Array.isArray(def) ? def : [])).filter(x => f.opcoes.some(o => o.id === x));
            else if (f.tipo === 'select' || f.tipo === 'seg') { const ok = x => x != null && f.opcoes.some(o => o.id === x); d[id] = ok(own) ? own : ok(def) ? def : f.opcoes[0].id; }
            else d[id] = own != null ? own : '';
        });
        return d;
    }

    /* ---------- composição ---------- */
    function composer(model, D) {
        const F = model.F;
        const label = id => '[' + (F[id] ? F[id].rotulo.replace(/ \(opcional\)$/, '') : id) + ']';
        const optOf = (f, id) => f.opcoes.find(o => o.id === id);
        const linesOf = id => String(D[id] || '').split(/\n+/).map(s => s.trim().replace(/^[-*•]\s*/, '')).filter(Boolean);
        function truthy(cond) {
            const [id, opt] = cond.split('=');
            const f = F[id], v = D[id];
            if (!f) return false;
            if (opt) return Array.isArray(v) ? v.includes(opt) : v === opt;
            if (Array.isArray(v)) return v.length > 0;
            if (f.tipo === 'select' || f.tipo === 'seg') { const o = optOf(f, v); return !!(o && String(o.valor).trim()); }
            return String(v || '').trim() !== '';
        }
        function value(id, filt) {
            const f = F[id]; if (!f) return '{{' + id + '}}';
            const v = D[id];
            if (f.tipo === 'checks') {
                const items = (v || []).map(x => optOf(f, x)).filter(Boolean).map(o => filt === 'rotulo' ? o.rotulo : o.valor);
                if (!items.length) return label(id);
                if (filt === 'lista') return items.map(s => '- ' + s).join('\n');
                if (filt === 'lista2') return items.map(s => '  - ' + s).join('\n');
                return items.length > 1 ? items.slice(0, -1).join(', ') + ' e ' + items[items.length - 1] : items[0];
            }
            if (f.tipo === 'select' || f.tipo === 'seg') { const o = optOf(f, v); return o ? (filt === 'rotulo' ? o.rotulo : o.valor) : label(id); }
            if (filt === 'lista' || filt === 'lista2') { const l = linesOf(id); return l.length ? l.map(s => (filt === 'lista2' ? '  - ' : '- ') + s).join('\n') : label(id); }
            const s = String(v || '').trim();
            return s || label(id);
        }
        function render(t) {
            let prev;
            do { prev = t; t = t.replace(/\{\{([#^])([\w-]+(?:=[\w-]+)?)\}\}([\s\S]*?)\{\{\/\2\}\}/g, (m, k, c, inner) => (k === '#') === truthy(c) ? inner : ''); } while (t !== prev);
            t = t.replace(/\{\{([\w-]+)(?:\|(\w+))?\}\}/g, (m, id, filt) => value(id, filt));
            return t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
        }
        return { render, truthy };
    }
    function compose(model, vals, opts) {
        const D = effective(model, vals), C = composer(model, D);
        const out = [];
        (model.blocos || []).forEach(b => {
            if (b.se && !C.truthy(b.se)) return;
            if (b.senao && C.truthy(b.senao)) return;
            const t = C.render(b.texto);
            if (t) out.push({ parte: b.parte || 'tarefa', titulo: b.titulo || '', texto: t });
        });
        praticasDo(model, opts).forEach(p => {
            const ov = model.praticas[p.id];
            const txt = typeof ov === 'string' && ov !== 'sempre' ? ov : (ov && typeof ov === 'object' && ov.texto) || p.bloco;
            const tit = (ov && typeof ov === 'object' && ov.titulo) || p.titulo;
            const t = C.render(txt);
            if (t) out.push({ parte: p.parte, titulo: tit, texto: t, pratica: p.id });
        });
        return { blocks: out, D };
    }
    /* práticas visíveis e ligadas para este modelo */
    function praticasOf(model) { return PRATICAS.filter(p => model.praticasPermitidas.includes(p.id) && model.praticas[p.id] !== false); }
    function forced(model, id) { const o = model.praticas[id]; return o === 'sempre' || !!(o && typeof o === 'object' && o.sempre); }
    const defOn = (model, p) => model.praticasPadrao[p.id] != null ? model.praticasPadrao[p.id] : p.padrao;
    function praticasDo(model, opts) { return praticasOf(model).filter(p => forced(model, p.id) || (opts && opts[p.id] != null ? opts[p.id] : defOn(model, p))); }
    function toText(model, blocks) {
        return model.formato === 'texto' ? blocks.map(b => b.texto).join('\n\n') : blocks.map(b => '## ' + b.titulo + '\n' + b.texto).join('\n\n');
    }

    /* ---------- análise: o que falta ---------- */
    const isMarker = inner => MARC.some(m => inner.toUpperCase().startsWith(m.toUpperCase()));
    const isPaste = inner => /^(COLE|COLAR|colar|cole)\b/.test(inner);
    function analyze(model, D, text) {
        const missing = model.obrigatorios.filter(id => { const v = D[id]; return Array.isArray(v) ? !v.length : !String(v || '').trim(); });
        const ph = (text.match(/\[[^\]\n]{1,90}\]/g) || []).map(m => m.slice(1, -1));
        const pend = ph.filter(x => !isMarker(x) && !isPaste(x));
        const paste = ph.filter(isPaste);
        return { missing, pend, paste, words: (text.match(/\S+/g) || []).length, toks: Math.round(text.length / 4) };
    }
    function hl(t) {
        return esc(t).replace(/\[([^\]\n]{1,90})\]/g, (m, x) => isPaste(x) ? '<span class="ph paste">' + m + '</span>' : isMarker(x) ? '<b>' + m + '</b>' : '<span class="ph">' + m + '</span>');
    }

    /* ---------- HTML ---------- */
    function fieldHtml(model, id, D) {
        const f = model.F[id], value = D[id], req = model.obrigatorios.includes(id);
        const lab = esc(f.rotulo) + (req ? '<span class="req" title="Essencial">*</span>' : '');
        const help = f.ajuda ? '<span class="help">' + esc(f.ajuda) + '</span>' : '';
        const fid = 'f-' + model.id + '-' + id;
        let ctl = '';
        if (f.tipo === 'texto') ctl = '<textarea class="gp-grow" rows="1" id="' + fid + '" data-f="' + id + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(value) + '</textarea>';
        else if (f.tipo === 'area') ctl = '<textarea id="' + fid + '" data-f="' + id + '" rows="' + (f.linhas || 3) + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(value) + '</textarea>';
        else if (f.tipo === 'select') ctl = '<select id="' + fid + '" data-f="' + id + '">' + f.opcoes.map(o => '<option value="' + esc(o.id) + '"' + (o.id === value ? ' selected' : '') + '>' + esc(o.rotulo) + '</option>').join('') + '</select>';
        else if (f.tipo === 'seg') ctl = '<div class="gp-seg" role="radiogroup">' + f.opcoes.map(o => '<label class="' + (o.id === value ? 'on' : '') + '"><input type="radio" name="' + fid + '" data-f="' + id + '" value="' + esc(o.id) + '"' + (o.id === value ? ' checked' : '') + '>' + esc(o.rotulo) + '</label>').join('') + '</div>';
        else if (f.tipo === 'checks') ctl = '<div class="gp-checks">' + f.opcoes.map(o => '<label class="' + (value.includes(o.id) ? 'on' : '') + '"><input type="checkbox" data-f="' + id + '" value="' + esc(o.id) + '"' + (value.includes(o.id) ? ' checked' : '') + '>' + esc(o.rotulo) + '</label>').join('') + '</div>';
        const isLabel = f.tipo === 'texto' || f.tipo === 'area' || f.tipo === 'select';
        return '<div class="gp-field">' + (isLabel ? '<label for="' + fid + '">' + lab + '</label>' : '<span class="lbl">' + lab + '</span>') + ctl + help + '</div>';
    }
    function formHtml(model, D) {
        if (!model.ids.length) return '<div class="gp-card"><p class="help" style="margin:0">Este modelo não tem campos para preencher: é só copiar e usar.</p></div>';
        const isShort = id => model.F[id].tipo === 'texto' || model.F[id].tipo === 'select';
        return model.grupos.map(g => {
            const ids = g.campos.filter(id => model.F[id]);
            let html = '', buf = [];
            const flush = () => { if (buf.length > 1) html += '<div class="gp-grid2">' + buf.map(id => fieldHtml(model, id, D)).join('') + '</div>'; else if (buf.length) html += fieldHtml(model, buf[0], D); buf = []; };
            ids.forEach(id => { if (isShort(id)) { buf.push(id); if (buf.length === 2) flush(); } else { flush(); html += fieldHtml(model, id, D); } });
            flush();
            return '<fieldset class="gp-card"><h3><i class="fa-solid ' + (g.icone || 'fa-pen') + '"></i>' + esc(g.titulo) + '</h3>' + html + '</fieldset>';
        }).join('');
    }
    function praticasHtml(model, opts) {
        const list = praticasOf(model);
        if (!list.length) return '';
        return '<h3><i class="fa-solid fa-shield-halved"></i>Boas práticas incluídas no prompt</h3>' + list.map(p => {
            const fz = forced(model, p.id), on = fz || (opts && opts[p.id] != null ? opts[p.id] : defOn(model, p));
            return '<label class="gp-opt"><input type="checkbox" data-o="' + p.id + '"' + (on ? ' checked' : '') + (fz ? ' disabled' : '') + '><b>' + esc(p.rotulo) + (fz ? ' <small class="help">(sempre, neste modelo)</small>' : '') + '</b><span>' + esc(p.explicacao) + '</span></label>';
        }).join('');
    }
    function previewHtml(model, blocks, view) {
        if (view === 'txt') return '<pre>' + esc(toText(model, blocks)) + '</pre>';
        return blocks.map(b => {
            const P = PARTES[b.parte] || { rotulo: b.parte, cor: 'var(--accent)', icone: 'fa-tag', porque: '' };
            const tag = esc(P.rotulo) + (b.titulo && b.titulo !== P.rotulo ? ' · ' + esc(b.titulo) : '');
            return '<div class="gp-block" style="--c:' + P.cor + '"><button type="button" class="gp-tag" aria-expanded="false" title="Por que esta parte?"><i class="fa-solid ' + P.icone + '"></i>' + tag + ' <i class="fa-regular fa-circle-question"></i></button>' +
                '<div class="gp-why">' + esc(P.porque) + (P.estude ? ' <a href="' + P.estude.href + '">Estude: ' + esc(P.estude.titulo) + '</a>' : '') + '</div><pre>' + hl(b.texto) + '</pre></div>';
        }).join('');
    }
    function statsHtml(model, a, nBlocks) {
        const req = model.obrigatorios.length;
        return (req ? '<span class="' + (a.missing.length ? 'warn' : 'ok') + '">' + (req - a.missing.length) + '/' + req + ' essenciais</span>' : '') + '<span>' + a.words.toLocaleString('pt-BR') + ' palavras</span><span>~' + a.toks.toLocaleString('pt-BR') + ' tokens</span><span>' + nBlocks + ' partes</span>';
    }
    function warnHtml(model, a) {
        const w = [];
        if (a.missing.length) w.push(['', 'fa-triangle-exclamation', 'Faltam campos essenciais: ' + a.missing.map(id => model.F[id].rotulo.toLowerCase()).join(', ') + '. Sem eles, a IA preenche com o que é comum.']);
        else if (a.pend.length) w.push(['', 'fa-triangle-exclamation', a.pend.length + ' espaço(s) entre colchetes ainda sem preencher.']);
        if (a.paste.length) w.push(['info', 'fa-paste', 'Depois de colar o prompt na IA, troque [' + a.paste[0] + '] pelo texto.']);
        if (model.aviso) w.push(['info', 'fa-circle-info', model.aviso]);
        if (!a.missing.length && !a.pend.length) w.push(['ok', 'fa-circle-check', 'Pronto para copiar. Confira o que a IA responder antes de usar.']);
        return w.map(x => '<li class="' + x[0] + '"><i class="fa-solid ' + x[1] + '"></i><span>' + esc(x[2]) + '</span></li>').join('');
    }
    function partesGrid(order) {
        return order.filter(k => PARTES[k]).map(k => { const P = PARTES[k]; return '<a href="' + (P.estude ? P.estude.href : '#') + '" style="--c:' + P.cor + '"><b><i class="fa-solid ' + P.icone + '"></i>' + esc(P.rotulo) + '</b><span>' + esc(P.porque) + '</span>' + (P.estude ? '<small>Estude: ' + esc(P.estude.titulo) + ' <i class="fa-solid fa-arrow-right"></i></small>' : '') + '</a>'; }).join('');
    }

    /* campos de texto curtos são textareas de uma linha que crescem com o conteúdo (Enter não quebra linha) */
    function grow(t) { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight + 2, 240) + 'px'; }
    function growAll(root) { $$('textarea.gp-grow', root || document).forEach(grow); }
    document.addEventListener('input', e => { if (e.target.matches && e.target.matches('textarea.gp-grow')) grow(e.target); });
    document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('textarea.gp-grow')) e.preventDefault(); });
    if (window.MutationObserver) new MutationObserver(ms => { if (ms.some(m => m.addedNodes.length)) requestAnimationFrame(() => growAll()); }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('resize', () => growAll());

    /* ---------- ligação com a página ---------- */
    function readField(form, model, el, vals) {
        const id = el.dataset.f; if (!id || !model.F[id]) return false;
        const f = model.F[id];
        if (f.tipo === 'checks') vals[id] = $$('input[data-f="' + id + '"]:checked', form).map(x => x.value);
        else vals[id] = el.value;
        if (f.tipo === 'seg' || f.tipo === 'checks') $$('input[data-f="' + id + '"]', form).forEach(x => x.parentElement.classList.toggle('on', x.checked));
        return true;
    }
    function bindPreviewToggles(out) {
        out.addEventListener('click', e => { const t = e.target.closest('.gp-tag'); if (!t) return; const bl = t.parentElement; bl.classList.toggle('open'); t.setAttribute('aria-expanded', bl.classList.contains('open')); });
    }

    let tt;
    function toast(msg, err) {
        let t = $('#gpToast');
        if (!t) { t = document.createElement('div'); t.id = 'gpToast'; t.className = 'gp-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
        t.textContent = msg; t.classList.toggle('err', !!err); t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 2600);
    }
    function copy(text, msg) {
        const done = () => toast(msg || 'Prompt copiado. Cole numa conversa nova com a IA.');
        const fallback = () => {
            const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
            let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            ta.remove(); ok ? done() : toast('Não foi possível copiar. Use a aba Texto e selecione manualmente.', true);
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    }
    function download(name, text) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
        a.download = name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
    function store(key) {
        return {
            get(def) { try { const x = JSON.parse(localStorage.getItem(key) || 'null'); return x || def; } catch (e) { return def; } },
            set(v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* armazenamento indisponível */ } }
        };
    }

    /* celular: botão flutuante que leva ao prompt, escondido quando o prompt já está na tela */
    function mobileJump() {
        const pv = $('.gp-preview'); if (!pv || $('.gp-jump')) return () => {};
        const b = document.createElement('button'); b.type = 'button'; b.className = 'gp-jump'; b.innerHTML = '<i class="fa-regular fa-eye"></i> Ver e copiar o prompt';
        b.addEventListener('click', () => pv.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        document.body.appendChild(b);
        let vis = false;
        const upd = () => b.classList.toggle('off', vis || !pv.offsetParent);
        if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(en => { vis = en.isIntersecting; upd(); })).observe(pv);
        window.addEventListener('hashchange', () => setTimeout(upd, 0)); window.addEventListener('popstate', () => setTimeout(upd, 0));
        upd();
        return upd;
    }
    window.PromptKit = { $, $$, esc, loadJSON, setMeta, loadError, prepare, effective, compose, toText, analyze, formHtml, praticasHtml, previewHtml, statsHtml, warnHtml, partesGrid, readField, bindPreviewToggles, toast, copy, download, store, mobileJump, get partes() { return PARTES; } };
})();
