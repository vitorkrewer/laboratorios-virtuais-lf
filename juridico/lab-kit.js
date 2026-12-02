/* Laboratório Jurídico: utilitários e estilos comuns aos simuladores dos livros (MATH.jk).
   Tudo roda no navegador: nenhum texto é enviado e nenhum modelo de IA é chamado. */
window.MATH = window.MATH || {};

MATH.jk = (function () {

    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const cell = (lab, val, wide) => '<div' + (wide ? ' class="wide"' : '') + '><span>' + lab + '</span><b>' + val + '</b></div>';
    function seg(name, opts, sel) {
        return '<div class="ctl seg" role="radiogroup" style="flex-wrap:wrap;gap:6px 12px">' + opts.map(o => '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (String(o[0]) === String(sel) ? ' checked' : '') + '> ' + o[1] + '</label>').join('') + '</div>';
    }
    const radio = (root, name) => { const el = root.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; };
    const P = s => '<p>' + s + '</p>';
    const ul = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
    const ol = items => '<ol>' + items.map(i => '<li>' + i + '</li>').join('') + '</ol>';
    const table = (head, rows) => '<div class="pf-tw"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    const words = html => (html.replace(/<[^>]+>/g, ' ').match(/[\wÀ-ÿ]+/g) || []).length;
    const small = s => '<span class="pf-small">' + s + '</span>';
    const store = {
        get(k, d) { try { const v = JSON.parse(localStorage.getItem('jur.' + k)); return v === null ? d : v; } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem('jur.' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
    };
    function copy(text, btn) {
        const done = () => { if (!btn) return; const o = btn.innerHTML; btn.innerHTML = '<i class="fa-solid fa-check"></i> Copiado'; setTimeout(() => { btn.innerHTML = o; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallback());
        else fallback();
        function fallback() { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { /* nada */ } ta.remove(); }
    }
    function download(name, text) {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' })); a.download = name;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    }

    (function css() {
        if (document.getElementById('jk-lab-css')) return;
        const st = document.createElement('style'); st.id = 'jk-lab-css';
        st.textContent = [
            '.pf-stage{display:flex;flex-direction:column;gap:14px;min-height:460px;padding:18px;background:var(--well2);border:1px solid var(--line);border-radius:16px;min-width:0}',
            '.pf-stage h4{margin:0;font-family:var(--head);font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}',
            '.pf-box{padding:14px 16px;background:var(--well);border:1px solid var(--line2);border-radius:12px;font-size:.92rem;line-height:1.6;color:var(--text3);overflow-wrap:anywhere}',
            '.pf-box p{margin:.45em 0}.pf-box p:first-child{margin-top:0}.pf-box p:last-child{margin-bottom:0}.pf-box ul,.pf-box ol{margin:.4em 0;padding-left:1.3em}.pf-box li{margin:.2em 0}',
            '.pf-prompt{border-color:rgba(129,140,248,.45);font-family:var(--mono);font-size:.84rem;white-space:pre-wrap;color:var(--indigo-t)}',
            '.pf-prompt .blk{border-radius:4px;padding:0 2px}',
            '.pf-resp{border-color:rgba(45,212,191,.35)}',
            '.pf-tw{overflow-x:auto}.pf-tw table{border-collapse:collapse;width:100%;font-size:.86rem}.pf-tw th,.pf-tw td{border:1px solid var(--line2);padding:6px 8px;text-align:left;vertical-align:top}.pf-tw th{background:rgba(148,163,184,.08);color:var(--hi)}',
            '.pf-pills{display:flex;flex-wrap:wrap;gap:8px}',
            '.pf-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border:1px solid var(--line2);border-radius:999px;background:var(--bg2);color:var(--text);font-size:.8rem;font-weight:600;cursor:pointer;user-select:none}',
            '.pf-pill input{display:none}.pf-pill i{opacity:.5}.pf-pill.on{border-color:var(--c,var(--accent));background:color-mix(in srgb,var(--c,var(--accent)) 18%,transparent)}.pf-pill.on i{opacity:1;color:color-mix(in srgb,var(--c,var(--accent)) var(--cmix),var(--hi))}',
            '.pf-meter{height:10px;border-radius:6px;background:var(--bg2);overflow:hidden;border:1px solid var(--line)}.pf-meter>div{height:100%;transition:width .3s}',
            '.pf-btns{display:flex;flex-wrap:wrap;gap:8px}.pf-btns .btn{padding:8px 12px;font-size:.8rem}',
            '.pf-small{font-size:.8rem;color:var(--muted)}',
            '.pf-in,.pf-ta{width:100%;padding:9px 11px;color:var(--text);background:var(--bg2);border:1px solid var(--line2);border-radius:10px;font:500 .9rem var(--sans)}',
            '.pf-ta{min-height:110px;resize:vertical;line-height:1.5}',
            '.pf-in:focus,.pf-ta:focus{outline:none;border-color:var(--accent)}',
            '.pf-code{font-family:var(--mono);font-size:1.05rem;letter-spacing:.04em;text-transform:uppercase}',
            '.pf-parts{display:flex;flex-wrap:wrap;gap:8px}.pf-part{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--line2);border-top:3px solid var(--c);border-radius:10px;background:var(--well);min-width:110px}',
            '.pf-part b{font-family:var(--mono);font-size:1.1rem;color:var(--hi)}.pf-part span{font-size:.78rem;color:var(--muted)}',
            '.pf-ok{color:var(--green)}.pf-bad{color:var(--red)}.pf-warn{color:var(--amber)}',
            '.pf-chips{display:flex;flex-wrap:wrap;gap:6px}.pf-chip{padding:4px 10px;border:1px solid var(--line2);border-radius:99px;background:var(--bg2);color:var(--text);font:600 .76rem var(--mono);cursor:pointer}.pf-chip:hover{border-color:var(--accent)}',
            '.pf-q{padding:12px 14px;border:1px solid var(--line2);border-radius:12px;background:var(--well)}.pf-q .st{font-size:.92rem;color:var(--text);margin-bottom:6px}.pf-q ol{margin:0;padding-left:1.4em;font-size:.88rem;color:var(--text2)}',
            '.pf-flags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.pf-flag{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid var(--line2);border-radius:8px;font-size:.76rem;font-weight:600;cursor:pointer;user-select:none;background:var(--bg2)}',
            '.pf-flag input{margin:0;accent-color:var(--accent)}.pf-flag.hit{border-color:var(--green);background:rgba(52,211,153,.12)}.pf-flag.miss{border-color:var(--red);background:rgba(248,113,113,.12)}.pf-flag.extra{border-color:var(--amber);background:rgba(251,191,36,.12)}',
            '.pf-fix{margin-top:10px;padding:10px 12px;border-left:3px solid var(--green);background:rgba(52,211,153,.06);border-radius:6px;font-size:.86rem;color:var(--green-t3)}',
            '.pf-rub td input{width:100%;min-width:120px;padding:6px 8px;color:var(--text);background:var(--bg2);border:1px solid var(--line2);border-radius:8px;font:500 .82rem var(--sans)}',
            '#rb-prev .pf-tw table{min-width:640px}',
            '.pf-rub td input.vago{border-color:var(--amber);background:rgba(251,191,36,.1)}',
            '.pf-doc{padding:18px 20px;border-radius:12px;background:#f8fafc;color:#0f172a;line-height:1.5;font-family:Georgia,serif;font-size:.95rem;text-align:justify}',
            '.pf-doc.acc{font-family:Verdana,Arial,sans-serif;font-size:1.02rem;line-height:1.75;letter-spacing:.02em;word-spacing:.08em;text-align:left;background:#fffdf5}',
            '.pf-doc h5{margin:14px 0 6px;font-family:Verdana,Arial,sans-serif;font-size:1rem;color:#1e3a8a}.pf-doc p{margin:.5em 0}.pf-doc .ask{margin:6px 0 12px;padding:6px 10px;border-left:3px solid #6366f1;background:#eef2ff;font-size:.92rem}',
            '.pf-doc .gl{margin-top:14px;padding:10px 12px;border:1px dashed #94a3b8;border-radius:8px;font-size:.9rem}.pf-doc .rot{margin-bottom:12px;padding:8px 12px;border:2px solid #0ea5e9;border-radius:10px;background:#f0f9ff;font-size:.9rem}',
            '.pf-doc .chk{list-style:none;padding-left:0}.pf-doc .chk li::before{content:"☐ ";font-size:1.05rem}.pf-doc .ic{font-size:1.2rem;margin-right:6px}',
            '.pf-long{background:rgba(248,113,113,.16);border-bottom:2px solid rgba(248,113,113,.6)}',
            '.pf-gauge{display:grid;gap:8px}.pf-gauge>div{display:grid;grid-template-columns:110px 1fr 40px;gap:8px;align-items:center;font-size:.84rem}.pf-gauge .b{height:14px;background:var(--bg2);border-radius:6px;overflow:hidden;border:1px solid var(--line)}.pf-gauge .b>i{display:block;height:100%;transition:width .3s}',
            '.lab-panel .readout .wide b{font-family:var(--sans);font-size:.88rem;font-weight:600;line-height:1.45}',
            '@media (max-width:1100px){.lab-panel .lab-grid>.lab-side{order:-1}.pf-stage{min-height:0}}',
            '@media (max-width:560px){.pf-stage{padding:12px;min-height:0}.pf-gauge>div{grid-template-columns:90px 1fr 36px}}'
        ].join('\n');
        document.head.appendChild(st);
    })();

    function pills(prefix, list, on) {
        return '<div class="pf-pills">' + list.map(b => '<label class="pf-pill' + (on.includes(b[0]) ? ' on' : '') + '" style="--c:' + b[3] + '"><input type="checkbox" id="' + prefix + '-' + b[0] + '"' + (on.includes(b[0]) ? ' checked' : '') + '><i class="fa-solid ' + b[2] + '"></i>' + b[1] + '</label>').join('') + '</div>';
    }
    function syncPills(root) { $$('.pf-pill', root).forEach(l => l.classList.toggle('on', $('input', l).checked)); }
    function meter(bar, f) { bar.style.width = Math.round(8 + 92 * f) + '%'; bar.style.background = f < 0.34 ? 'var(--red)' : f < 0.67 ? 'var(--amber)' : 'var(--green)'; }

    /* estilos próprios do jurídico */
    (function css2() {
        if (document.getElementById('jk-lab-css2')) return;
        const st = document.createElement('style'); st.id = 'jk-lab-css2';
        st.textContent = [
            '.jk-pet{padding:18px 22px;border-radius:12px;background:#fbfaf7;color:#1f2937;font-family:Georgia,serif;font-size:.95rem;line-height:1.7;text-align:justify;border:1px solid #e5e1d8}',
            '.jk-pet h5{margin:12px 0 6px;font-family:Georgia,serif;font-size:.95rem;text-align:center;letter-spacing:.04em}',
            '.jk-pet p{margin:.5em 0}',
            '.jk-cite{padding:1px 3px;border-radius:4px;cursor:pointer;border-bottom:2px dotted #6366f1;background:rgba(99,102,241,.08)}',
            '.jk-cite.on{background:rgba(251,191,36,.35);border-bottom-color:#b45309}',
            '.jk-cite.ok{background:rgba(16,185,129,.18);border-bottom-color:#047857}',
            '.jk-cite.bad{background:rgba(239,68,68,.2);border-bottom-color:#b91c1c;text-decoration:line-through;text-decoration-color:#b91c1c}',
            '.jk-cite.miss{outline:2px dashed #b91c1c}',
            '.jk-tok{padding:0 2px;border-radius:3px;cursor:pointer}',
            '.jk-tok:hover{background:rgba(99,102,241,.12)}',
            '.jk-tok.red{background:#1f2937;color:#1f2937}',
            '.jk-tok.left{outline:2px dashed #b91c1c}',
            '.jk-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;font:600 .74rem var(--sans)}',
            '.jk-cal .h{text-align:center;color:var(--muted);font-size:.68rem}',
            '.jk-cal .d{position:relative;min-height:42px;padding:4px;border-radius:8px;background:var(--bg2);border:1px solid var(--line);color:var(--muted)}',
            '.jk-cal .d b{display:block;font-family:var(--mono);font-size:.78rem;color:var(--text)}',
            '.jk-cal .d small{display:block;font-size:.6rem;line-height:1.15}',
            '.jk-cal .d.off{opacity:.55}',
            '.jk-cal .d.hol{background:rgba(244,114,182,.14);border-color:rgba(244,114,182,.5)}',
            '.jk-cal .d.sus{background:rgba(148,163,184,.2);border-style:dashed}',
            '.jk-cal .d.cnt{border-color:var(--accent);background:rgba(99,102,241,.12)}',
            '.jk-cal .d.cnt b{color:var(--accent)}',
            '.jk-cal .d.ini{box-shadow:inset 0 0 0 2px var(--sky)}',
            '.jk-cal .d.fim{background:var(--accent-d);border-color:var(--accent-d)}.jk-cal .d.fim b,.jk-cal .d.fim small{color:#fff}',
            '.jk-cal .d.pad{visibility:hidden}',
            '.jk-month{margin:6px 0 4px;font:800 .78rem var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}',
            '.jk-opt{display:grid;gap:8px}',
            '.jk-opt button{display:block;width:100%;text-align:left;padding:10px 12px;border:1px solid var(--line2);border-radius:10px;background:var(--bg2);color:var(--text);font:600 .86rem var(--sans);cursor:pointer}',
            '.jk-opt button:hover{border-color:var(--accent)}',
            '.jk-opt button.ok{border-color:var(--green);background:rgba(52,211,153,.14)}',
            '.jk-opt button.bad{border-color:var(--red);background:rgba(248,113,113,.12)}',
            '.jk-chk li{list-style:none;margin:6px 0}.jk-chk{padding:0;margin:0}',
            '.jk-chk label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}',
            '.jk-chk input{margin-top:4px;accent-color:var(--accent)}',
            '.jk-chk small{display:block;color:var(--muted);font-size:.78rem}'
        ].join('\n');
        document.head.appendChild(st);
    })();

    return { $, $$, esc, cell, seg, radio, P, ul, ol, table, words, small, store, copy, download, pills, syncPills, meter };
})();
