/* Tema claro/escuro: aplica o tema salvo (claro por padrão) antes da pintura e põe o botão na barra do topo. */
(function () {
    'use strict';
    var KEY = 'lf.tema', root = document.documentElement;
    function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
    function apply(t) {
        if (t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
        var btns = document.querySelectorAll('.theme-btn');
        for (var i = 0; i < btns.length; i++) paint(btns[i]);
    }
    function paint(b) {
        var light = current() === 'light', label = light ? 'Mudar para o tema escuro' : 'Mudar para o tema claro';
        b.innerHTML = '<i class="fa-solid ' + (light ? 'fa-moon' : 'fa-sun') + '" aria-hidden="true"></i>';
        b.title = label; b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', light ? 'true' : 'false');
    }
    function toggle() {
        var t = current() === 'light' ? 'dark' : 'light';
        root.classList.add('theme-anim');
        apply(t);
        try { localStorage.setItem(KEY, t); } catch (e) {}
        setTimeout(function () { root.classList.remove('theme-anim'); }, 320);
    }
    function mount() {
        var bars = document.querySelectorAll('.topbar, [data-theme-slot]');
        for (var i = 0; i < bars.length; i++) {
            if (bars[i].querySelector('.theme-btn')) continue;
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'theme-btn';
            b.addEventListener('click', toggle);
            paint(b); bars[i].appendChild(b);
        }
    }
    apply(saved() === 'dark' ? 'dark' : 'light');
    function start() {
        mount();
        new MutationObserver(mount).observe(document.body, { childList: true });
    }
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
    window.addEventListener('storage', function (e) { if (e.key === KEY) apply(e.newValue === 'dark' ? 'dark' : 'light'); });
})();
