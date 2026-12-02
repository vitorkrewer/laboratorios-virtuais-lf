/* Índice de toda a teoria de uma área: lê o catálogo (dados/catalog.js), carrega o book.js de cada
   livro disponível e lista os capítulos por livro e por volta, com busca e o progresso salvo neste navegador. */
(function () {
    'use strict';
    const M = window.MATH || {}, CAT = (M.catalog || []).filter(b => b.status === 'disponivel'), AREA = M.area || {};
    const root = document.getElementById('tiView');
    if (!root) return;
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const load = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
    const books = [];
    let q = '', only = '';

    function loadBook(i) {
        if (i >= CAT.length) { render(); return; }
        const c = CAT[i], s = document.createElement('script');
        s.src = '../' + c.path + 'book.js';
        s.onload = () => { if (M.book) books.push({ cat: c, book: M.book }); M.book = undefined; loadBook(i + 1); };
        s.onerror = () => loadBook(i + 1);
        document.body.appendChild(s);
    }

    function render() {
        const total = books.reduce((n, b) => n + b.book.chapters.length, 0);
        root.innerHTML =
            '<div class="page-head ti-head"><span class="eyebrow"><i class="fa-solid fa-book-open"></i> ' + esc(AREA.eco || 'Teoria') + '</span>' +
            '<h1>Toda a teoria em um só lugar</h1>' +
            '<p>Os ' + total + ' capítulos dos ' + books.length + ' livros, organizados por volta. Busque um assunto, abra o capítulo e volte para a ferramenta quando quiser. O que você já marcou como lido aparece com um visto.</p></div>' +
            '<div class="ti-tools"><label class="ti-search"><i class="fa-solid fa-magnifying-glass"></i><input id="tiQ" type="search" placeholder="Buscar capítulo: ' + esc(AREA.searchEx || 'um assunto') + '" autocomplete="off"></label>' +
            '<div class="ti-chips" id="tiChips"><button type="button" class="ti-chip on" data-b="">Todos</button>' +
            books.map(b => '<button type="button" class="ti-chip" data-b="' + esc(b.cat.id) + '"><i class="fa-solid ' + esc(b.book.icon) + '"></i>' + esc(b.book.title) + '</button>').join('') + '</div></div>' +
            '<p class="ti-count" id="tiCount" aria-live="polite"></p><div id="tiList"></div>';
        root.querySelector('#tiQ').addEventListener('input', e => { q = norm(e.target.value.trim()); list(); });
        root.querySelector('#tiChips').addEventListener('click', e => {
            const b = e.target.closest('.ti-chip'); if (!b) return;
            only = b.dataset.b;
            root.querySelectorAll('.ti-chip').forEach(x => x.classList.toggle('on', x === b));
            list();
        });
        const m = location.hash.match(/^#b=([\w-]+)/);
        if (m) { const b = root.querySelector('.ti-chip[data-b="' + m[1] + '"]'); if (b) b.click(); else list(); } else list();
    }

    function list() {
        let shown = 0;
        const html = books.filter(b => !only || b.cat.id === only).map(b => {
            const B = b.book, base = '../' + b.cat.path, done = load(B.storage + '.progress.v1');
            const nDone = B.chapters.filter(c => done[c.id]).length;
            const groups = (B.groups || [{ id: null, title: '' }]).map(g => {
                const chs = B.chapters.filter(c => (g.id == null || c.group === g.id) && (!q || norm(c.title + ' ' + c.summary + ' ' + B.title + ' ' + g.title).includes(q)));
                if (!chs.length) return '';
                shown += chs.length;
                return '<div class="ti-group"><h3><i class="fa-solid ' + esc(g.icon || 'fa-book') + '"></i>' + esc(g.title) + '</h3><ol class="ti-chs">' +
                    chs.map(c => '<li class="' + (done[c.id] ? 'done' : '') + '"><a href="' + base + '#/teoria/' + c.id + '"><i class="fa-solid ' + (done[c.id] ? 'fa-circle-check' : 'fa-circle') + '" aria-hidden="true"></i>' +
                        '<span><b>' + esc(c.title) + '</b><small>' + esc(c.summary) + '</small></span><em>' + c.minutes + ' min</em></a></li>').join('') + '</ol></div>';
            }).join('');
            if (!groups) return '';
            return '<section class="ti-book c-' + esc(b.cat.color || 'indigo') + '"><header><i class="fa-solid ' + esc(B.icon) + '"></i><div><h2>' + esc(B.title) + '</h2><span>' + esc(B.subtitle) + '</span></div>' +
                '<div class="ti-prog" title="Capítulos marcados como lidos"><div class="bar"><i style="width:' + Math.round(nDone / B.chapters.length * 100) + '%"></i></div><span>' + nDone + '/' + B.chapters.length + '</span></div>' +
                '<a class="btn ghost ti-open" href="' + base + '#/teoria"><i class="fa-solid fa-arrow-right"></i> Abrir o livro</a></header>' + groups + '</section>';
        }).join('');
        root.querySelector('#tiList').innerHTML = html || '<p class="ti-empty">Nenhum capítulo encontrado. Tente outra palavra ou veja o <a href="../glossario/">glossário</a>.</p>';
        root.querySelector('#tiCount').textContent = shown + (shown === 1 ? ' capítulo' : ' capítulos') + (q ? ' para a busca' : '');
    }

    loadBook(0);
})();
