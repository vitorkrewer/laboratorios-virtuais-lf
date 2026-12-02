/* Menus suspensos estilizados para todas as páginas do motor e da Oficina.
   O <select> nativo continua sendo a fonte da verdade: valor, eventos "input" e "change", formulários e leitores de tela.
   Em telas com mouse, o clique (ou Enter, Espaço, Alt+↓) abre uma lista animada no lugar da lista do sistema;
   em telas de toque, fica o seletor nativo do aparelho, que é o mais confortável para o dedo.
   Para manter o nativo num select específico, use o atributo data-native. */
(function () {
    'use strict';
    if (window.__lfSelect) return;
    window.__lfSelect = true;

    const fine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: true };
    let menu = null, cur = null, hi = -1, typed = '', typedAt = 0;

    const usable = s => s && s.tagName === 'SELECT' && !s.multiple && (s.size || 0) <= 1 && !s.disabled && !s.hasAttribute('data-native');
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function build(sel) {
        const parts = [];
        Array.from(sel.children).forEach(ch => {
            if (ch.tagName === 'OPTGROUP') {
                parts.push('<div class="lf-grp" role="presentation">' + esc(ch.label) + '</div>');
                Array.from(ch.children).forEach(o => parts.push(item(o, ch.disabled)));
            } else if (ch.tagName === 'OPTION') parts.push(item(ch, false));
        });
        return parts.join('');
    }
    function item(o, grpDis) {
        if (o.hidden) return '';
        const dis = o.disabled || grpDis;
        return '<div class="lf-opt' + (dis ? ' dis' : '') + '" role="option" data-i="' + o.index + '" aria-selected="' + (o.selected ? 'true' : 'false') + '"' + (dis ? ' aria-disabled="true"' : '') + '>' + esc(o.label || o.textContent) + '</div>';
    }
    function place() {
        if (!menu || !cur) return;
        const r = cur.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
        const w = Math.min(Math.max(r.width, 180), vw - 16);
        menu.style.width = w + 'px';
        menu.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + 'px';
        const h = menu.offsetHeight, below = vh - r.bottom - 8, above = r.top - 8;
        const up = h > below && above > below;
        menu.classList.toggle('up', up);
        menu.style.top = (up ? Math.max(8, r.top - h - 6) : r.bottom + 6) + 'px';
    }
    function open(sel) {
        close(true);
        cur = sel;
        menu = document.createElement('div');
        menu.className = 'lf-menu';
        menu.setAttribute('role', 'listbox');
        menu.id = 'lf-menu';
        menu.innerHTML = build(sel);
        document.body.appendChild(menu);
        sel.classList.add('lf-open');
        sel.setAttribute('aria-expanded', 'true');
        sel.setAttribute('aria-controls', 'lf-menu');
        place();
        mark(sel.selectedIndex, true);
        requestAnimationFrame(() => { if (menu) menu.classList.add('on'); });
    }
    function close(now) {
        if (menu) { const m = menu; m.classList.remove('on'); if (now) m.remove(); else setTimeout(() => m.remove(), 160); menu = null; }
        if (cur) { cur.classList.remove('lf-open'); cur.setAttribute('aria-expanded', 'false'); cur = null; }
        hi = -1;
    }
    function opts() { return menu ? Array.from(menu.querySelectorAll('.lf-opt')) : []; }
    function mark(i, center) {
        hi = i;
        opts().forEach(el => {
            const on = +el.dataset.i === i;
            el.classList.toggle('hi', on);
            if (on) {
                if (center) menu.scrollTop = el.offsetTop - menu.clientHeight / 2 + el.offsetHeight / 2;
                else {
                    if (el.offsetTop < menu.scrollTop) menu.scrollTop = el.offsetTop - 6;
                    else if (el.offsetTop + el.offsetHeight > menu.scrollTop + menu.clientHeight) menu.scrollTop = el.offsetTop + el.offsetHeight - menu.clientHeight + 6;
                }
            }
        });
    }
    function move(step) {
        const L = opts().filter(el => !el.classList.contains('dis')).map(el => +el.dataset.i);
        if (!L.length) return;
        let p = L.indexOf(hi);
        if (step === 'home') p = 0; else if (step === 'end') p = L.length - 1;
        else p = p < 0 ? 0 : Math.max(0, Math.min(L.length - 1, p + step));
        mark(L[p], false);
    }
    function choose(i) {
        const s = cur;
        if (!s) return;
        const o = s.options[i];
        if (!o || o.disabled) return;
        close();
        s.focus({ preventScroll: true });
        if (s.selectedIndex !== i) {
            s.selectedIndex = i;
            s.dispatchEvent(new Event('input', { bubbles: true }));
            s.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    document.addEventListener('mousedown', e => {
        const t = e.target;
        if (menu && t.closest && t.closest('.lf-menu')) { e.preventDefault(); return; }
        const sel = t.closest ? t.closest('select') : null;
        if (sel && usable(sel) && fine.matches && e.button === 0) {
            e.preventDefault();
            if (cur === sel) close();
            else { sel.focus({ preventScroll: true }); open(sel); }
            return;
        }
        if (menu) close();
    }, true);

    document.addEventListener('click', e => {
        const el = e.target.closest && e.target.closest('.lf-opt');
        if (el && menu && menu.contains(el) && !el.classList.contains('dis')) choose(+el.dataset.i);
    });
    document.addEventListener('mousemove', e => {
        const el = e.target.closest && e.target.closest('.lf-opt');
        if (el && menu && menu.contains(el) && !el.classList.contains('dis') && +el.dataset.i !== hi) mark(+el.dataset.i, false);
    });

    document.addEventListener('keydown', e => {
        if (cur) {
            const k = e.key;
            if (k === 'ArrowDown') { e.preventDefault(); move(1); }
            else if (k === 'ArrowUp') { e.preventDefault(); if (e.altKey) close(); else move(-1); }
            else if (k === 'Home') { e.preventDefault(); move('home'); }
            else if (k === 'End') { e.preventDefault(); move('end'); }
            else if (k === 'PageDown') { e.preventDefault(); move(6); }
            else if (k === 'PageUp') { e.preventDefault(); move(-6); }
            else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (hi >= 0) choose(hi); else close(); }
            else if (k === 'Escape') { e.preventDefault(); const s = cur; close(); s.focus({ preventScroll: true }); }
            else if (k === 'Tab') close();
            else if (k.length === 1 && !e.ctrlKey && !e.metaKey) {
                const now = Date.now(); typed = (now - typedAt > 700 ? '' : typed) + k.toLowerCase(); typedAt = now;
                const el = opts().find(x => !x.classList.contains('dis') && x.textContent.trim().toLowerCase().startsWith(typed));
                if (el) mark(+el.dataset.i, false);
            }
            return;
        }
        const sel = e.target;
        if (usable(sel) && fine.matches && (e.key === 'Enter' || e.key === ' ' || e.key === 'F4' || (e.altKey && e.key === 'ArrowDown'))) {
            e.preventDefault();
            open(sel);
        }
    }, true);

    /* rolagens e mudanças de layout (inclusive as causadas pela própria página ao atualizar) não fecham o menu:
       ele acompanha o select; só fecha quando o select sai da tela ou some */
    function follow() {
        if (!menu || !cur) return;
        const r = cur.getBoundingClientRect();
        if (!cur.isConnected || (!r.width && !r.height) || r.bottom < 0 || r.top > window.innerHeight) { close(true); return; }
        place();
    }
    window.addEventListener('scroll', e => { if (menu && e.target !== menu) follow(); }, true);
    window.addEventListener('resize', follow);
    document.addEventListener('focusin', e => { if (cur && e.target !== cur && !(menu && menu.contains(e.target))) close(); });
})();
