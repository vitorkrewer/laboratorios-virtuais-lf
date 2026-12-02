/* Professor + IA: simuladores e ferramentas Pedido de aula, Códigos da BNCC, Revisor de questões, Rubrica,
   Adaptar texto e Trilha gamificada. Tudo roda no navegador: nenhum texto é enviado e nenhum modelo de IA é chamado.
   As respostas do pedido de aula são roteiros escritos para mostrar o efeito de cada parte; o leitor da BNCC confere
   só o formato do código (o texto da habilidade deve ser conferido no documento oficial). */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';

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
        get(k, d) { try { const v = JSON.parse(localStorage.getItem('prof.ia.' + k)); return v === null ? d : v; } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem('prof.ia.' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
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
        if (document.getElementById('pf-lab-css')) return;
        const st = document.createElement('style'); st.id = 'pf-lab-css';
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

    /* =====================================================================
       1. MONTE O PEDIDO DE AULA
       ===================================================================== */
    function initPedido(root) {
        const BL = [['turma', 'Turma', 'fa-users', 'var(--sky)'], ['obj', 'Objetivo', 'fa-bullseye', 'var(--green)'], ['tempo', 'Tempo e recursos', 'fa-clock', 'var(--rose)'], ['fmt', 'Formato', 'fa-table-list', 'var(--amber)'], ['lim', 'Limites', 'fa-ban', 'var(--orange)']];
        const WHY = {
            turma: 'Sem a turma, a IA escreve para um aluno "médio" que não existe na sua sala.',
            obj: 'Sem objetivo, ela não sabe o que é sucesso e a verificação não mede nada específico.',
            tempo: 'Sem tempo e recursos, ela sugere vídeo, projetor e materiais que você pode não ter, e aulas que não cabem no horário.',
            fmt: 'Sem formato, vem um texto corrido difícil de usar na hora da aula.',
            lim: 'Sem limites, ela pode inventar códigos da BNCC ou sugerir o que você não pode fazer.'
        };
        const SC = {
            plano: {
                name: 'Plano de aula', task: 'Monte um plano de aula sobre frações.',
                turma: 'Turma de 5º ano com 30 alunos; metade ainda tem dificuldade de leitura.',
                obj: 'Objetivo: o aluno deve reconhecer que 1/2, 2/4 e 3/6 representam a mesma quantidade.',
                tempo: 'Tenho 50 minutos, quadro, papel colorido e tesoura. Não tenho projetor.',
                fmt: 'Organize em tabela: momento, tempo, o que o professor faz e o que o aluno faz.',
                lim: 'Não cite códigos da BNCC; eu mesma vou incluir.',
                respond: plano
            },
            sequencia: {
                name: 'Sequência didática', task: 'Faça uma sequência didática sobre o ciclo da água.',
                turma: 'Turma de 6º ano com 32 alunos, que já sabe os estados físicos da água.',
                obj: 'Ao final, o aluno deve explicar com as próprias palavras evaporação, condensação e precipitação.',
                tempo: 'São 4 aulas de 50 minutos. Tenho garrafas PET, água, gelo e uma janela com sol.',
                fmt: 'Para cada aula: objetivo, abertura, atividade e fechamento; depois, uma tabela resumo.',
                lim: 'Nada de materiais pagos; a última aula precisa ter uma produção dos alunos.',
                respond: sequencia
            },
            lista: {
                name: 'Lista de exercícios', task: 'Crie exercícios de porcentagem.',
                turma: 'Para o 7º ano, turma com níveis bem diferentes.',
                obj: 'Objetivo: calcular porcentagens simples (10%, 25%, 50%) e resolver problemas de desconto.',
                tempo: 'Para fazer em 30 minutos, sem calculadora.',
                fmt: '6 exercícios em 3 níveis (fixação, aplicação e desafio), folha do aluno e depois gabarito comentado.',
                lim: 'Contextos do dia a dia de uma cidade pequena; nada de valores altos ou compras de luxo.',
                respond: lista
            }
        };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Seu pedido</h4><div class="pf-box pf-prompt" id="pd-prompt"></div>' +
                '<h4>Resposta da IA (simulada)</h4><div class="pf-box pf-resp" id="pd-resp"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Situação</label><select id="pd-sc">' + Object.keys(SC).map(k => '<option value="' + k + '">' + SC[k].name + '</option>').join('') + '</select></div>' +
                '<div class="ctl"><label>Ligue e desligue as partes do pedido</label>' + pills('pd', BL, []) + '</div>' +
                '<div class="pf-btns"><button class="btn" id="pd-all"><i class="fa-solid fa-check-double"></i> ligar tudo</button><button class="btn" id="pd-none"><i class="fa-solid fa-eraser"></i> só a tarefa</button><button class="btn" id="pd-copy"><i class="fa-regular fa-copy"></i> copiar o pedido</button></div>' +
                '<div class="ctl"><label>Qualidade do pedido</label><div class="pf-meter"><div id="pd-bar"></div></div></div>' +
                '<div class="readout" id="pd-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Comece só com a tarefa e ligue uma parte por vez. Olhe o que muda na resposta: sem a turma, a aula é genérica; sem tempo e recursos, aparece o projetor que você não tem; sem limites, aparece um código da BNCC que você não pediu.</div>' +
              '<div class="lab-note"><strong>Depois.</strong> Copie o pedido completo, troque pelos dados da sua turma e use no assistente que você tem. A resposta real vai variar, mas o efeito de cada parte é o mesmo.</div>' +
            '</div>';
        const S = k => $('#pd-' + k, root);
        const on = () => { const o = {}; BL.forEach(b => { o[b[0]] = S(b[0]).checked; }); return o; };
        let text = '';
        function draw() {
            syncPills(root);
            const sc = SC[S('sc').value], o = on(), n = BL.filter(b => o[b[0]]).length;
            text = [sc.task].concat(BL.filter(b => o[b[0]]).map(b => sc[b[0]])).join('\n');
            S('prompt').innerHTML = esc(sc.task) + BL.filter(b => o[b[0]]).map(b => '\n<span class="blk" style="background:' + b[3] + '26;box-shadow:inset 0 -2px 0 ' + b[3] + '">' + esc(sc[b[0]]) + '</span>').join('');
            const html = sc.respond(o); S('resp').innerHTML = html;
            meter(S('bar'), n / BL.length);
            S('out').innerHTML = cell('Partes', (n + 1) + ' de ' + (BL.length + 1) + ' (com a tarefa)') + cell('Resposta', words(html) + ' palavras') +
                cell('O que a IA teve de adivinhar', n === BL.length ? 'nada: o que importa está no pedido' : '<span style="font-weight:500;font-size:.84rem">' + BL.filter(b => !o[b[0]]).map(b => '• ' + WHY[b[0]]).join('<br>') + '</span>', true);
        }
        $$('input,select', root).forEach(i => i.addEventListener('change', draw));
        S('all').addEventListener('click', () => { BL.forEach(b => { S(b[0]).checked = true; }); draw(); });
        S('none').addEventListener('click', () => { BL.forEach(b => { S(b[0]).checked = false; }); draw(); });
        S('copy').addEventListener('click', e => copy(text, e.currentTarget));
        draw();
        return () => draw();

        function plano(o) {
            let h = P('<b>Plano de aula: Frações</b>');
            h += P('<b>Público:</b> ' + (o.turma ? '5º ano, 30 alunos (metade com dificuldade de leitura)' : 'alunos do ensino fundamental'));
            h += P('<b>Objetivo:</b> ' + (o.obj ? 'reconhecer que 1/2, 2/4 e 3/6 representam a mesma quantidade (frações equivalentes).' : 'compreender o conceito de fração e sua importância no cotidiano.'));
            if (!o.lim) h += P('<b>Habilidade BNCC:</b> EF05MA12 ' + small('(código posto pela IA sem você pedir: confira se existe e se o texto combina com a aula)'));
            const proj = !o.tempo;
            const M = o.tempo
                ? [['Abertura', '5 min', 'Mostra uma folha dobrada ao meio e pergunta: "que parte é esta?"', 'Responde oralmente'], ['Mão na massa', '20 min', 'Distribui tiras de papel colorido para dobrar em 2, 4 e 6 partes', 'Dobra, pinta e compara: 1/2 cobre o mesmo que 2/4'], ['Registro', '15 min', 'Desenha as tiras no quadro, uma embaixo da outra', 'Cola as tiras no caderno e escreve as frações'], ['Verificação', '10 min', 'Faz a pergunta final', 'Responde no papel']]
                : [['Introdução', '15 min', 'Exibe um vídeo sobre frações no projetor', 'Assiste'], ['Explicação', '20 min', 'Explica numerador e denominador com slides', 'Copia o conteúdo'], ['Exercícios', '30 min', 'Passa a lista do livro', 'Resolve 20 exercícios'], ['Correção', '15 min', 'Corrige no quadro', 'Confere']];
            if (o.fmt) h += table(['Momento', 'Tempo', 'Professor', 'Aluno'], M);
            else h += M.map(m => P('<b>' + m[0] + ' (' + m[1] + '):</b> o professor ' + m[2].charAt(0).toLowerCase() + m[2].slice(1) + ', e a turma ' + m[3].charAt(0).toLowerCase() + m[3].slice(1) + '.')).join('');
            if (!o.tempo) h += P(small('Total: 80 minutos e uso de projetor.'));
            if (o.turma) h += P('<b>Para quem lê com dificuldade:</b> instruções faladas e mostradas com as tiras; duplas com um colega leitor.');
            h += P('<b>Verificação:</b> ' + (o.obj ? 'desenhe duas tiras iguais e mostre que 1/2 e 3/6 cobrem a mesma parte. Explique em uma frase.' : 'o que é uma fração? Dê exemplos.'));
            return h;
        }
        function sequencia(o) {
            const A = o.tempo
                ? [['Aula 1', 'O que já sabemos sobre a água?', 'Perguntas e desenho do caminho de uma gota'], ['Aula 2', 'Evaporação', 'Pires com água no sol e na sombra: comparar depois de 40 minutos'], ['Aula 3', 'Condensação e precipitação', 'Garrafa PET com gelo: observar as gotas por fora'], ['Aula 4', 'Juntando tudo', o.lim ? 'Produção: em duplas, história em quadrinhos do caminho de uma gota' : 'Revisão e prova']]
                : [['Aula 1', 'Introdução', 'Vídeo e leitura do livro'], ['Aula 2', 'Estados físicos', 'Explicação e exercícios'], ['Aula 3', 'O ciclo', 'Maquete com materiais comprados'], ['Aula 4', 'Revisão', 'Questionário']];
            let h = P('<b>Sequência didática: o ciclo da água</b>' + (o.turma ? ' · 6º ano' : ''));
            if (o.obj) h += P('<b>Ao final:</b> explicar com as próprias palavras evaporação, condensação e precipitação.');
            if (o.turma) h += P('<b>Ponto de partida:</b> a turma já sabe os estados físicos; a aula 1 só levanta o que lembram.');
            if (o.fmt) h += table(['Aula', 'Foco', 'Atividade principal'], A);
            else h += A.map(a => P('<b>' + a[0] + '.</b> ' + a[1] + ': ' + a[2].charAt(0).toLowerCase() + a[2].slice(1) + '.')).join('');
            if (!o.tempo) h += P(small('Sem saber os recursos, a IA sugeriu vídeo e maquete com materiais comprados.'));
            if (!o.lim && !o.obj) h += P(small('A sequência termina numa prova, sem produção que mostre o que aprenderam.'));
            if (!o.lim) h += P('<b>Habilidades:</b> EF06CI03, EF06CI14 ' + small('(códigos que a IA pôs sozinha: confira)'));
            return h;
        }
        function lista(o) {
            const lv = o.fmt;
            const E = [
                ['fixação', 'Quanto é 10% de 50?', '5'], ['fixação', 'Quanto é 50% de 30?', '15'],
                ['aplicação', o.lim ? 'Um pacote de arroz custa R$ 20 na feira. Com 10% de desconto, quanto fica?' : 'Um celular de R$ 4.000 teve 15% de desconto. Quanto custa agora?', o.lim ? 'R$ 18' : 'R$ 3.400'],
                ['aplicação', o.lim ? 'Uma bicicleta usada custa R$ 200. Pagando à vista, tem 25% de desconto. Qual o desconto em reais?' : 'Uma TV de R$ 2.500 aumentou 8%. Qual o novo preço?', o.lim ? 'R$ 50' : 'R$ 2.700'],
                ['desafio', 'Numa turma de 40 alunos, 25% vão a pé, 50% de ônibus e o resto de bicicleta. Quantos vão de bicicleta?', '10'],
                ['desafio', 'Uma loja deu 50% de desconto e depois mais 10% sobre o novo preço. O desconto total foi de 60%? Explique.', 'Não: 55%']
            ];
            let L = E;
            if (!o.obj) L = L.concat([['', 'Converta 3/8 em porcentagem.', '37,5%'], ['', 'Calcule 17,5% de 348,60.', '61,005']]);
            if (o.tempo) L = L.slice(0, 6);
            let h = P('<b>Exercícios de porcentagem</b>' + (o.turma ? ' · 7º ano' : ''));
            if (!o.tempo && !o.obj) h += P(small('Sem tempo nem objetivo, entraram contas com decimais difíceis, que pedem calculadora.'));
            if (lv) {
                h += P('<b>Folha do aluno</b>') + ol(L.map(e => (e[0] ? '<span class="pf-small">[' + e[0] + ']</span> ' : '') + e[1]));
                h += P('<b>Gabarito comentado</b>') + ol(L.map(e => e[2] + ' ' + small(e[0] === 'desafio' ? '(o erro comum é somar as porcentagens)' : '(divida por 10, por 4 ou por 2)')));
            } else h += ol(L.map(e => e[1] + ' (resposta: ' + e[2] + ')'));
            if (o.turma && lv) h += P('<b>Turma com níveis diferentes:</b> todos fazem a fixação; quem terminar segue para o desafio.');
            return h;
        }
    }

    /* =====================================================================
       2. LEITOR DE CÓDIGOS DA BNCC
       ===================================================================== */
    function initBncc(root) {
        const COMP = { LP: 'Língua Portuguesa', AR: 'Arte', EF: 'Educação Física', LI: 'Língua Inglesa', MA: 'Matemática', CI: 'Ciências', GE: 'Geografia', HI: 'História', ER: 'Ensino Religioso' };
        const ANOS = { '01': '1º ano', '02': '2º ano', '03': '3º ano', '04': '4º ano', '05': '5º ano', '06': '6º ano', '07': '7º ano', '08': '8º ano', '09': '9º ano', '12': '1º e 2º anos', '15': 'do 1º ao 5º ano', '35': 'do 3º ao 5º ano', '67': '6º e 7º anos', '69': 'do 6º ao 9º ano', '89': '8º e 9º anos' };
        const SINGLE = ['01', '02', '03', '04', '05', '06', '07', '08', '09'];
        const VALID = { LP: SINGLE.concat(['12', '15', '35', '67', '69', '89']), MA: SINGLE, CI: SINGLE, GE: SINGLE, HI: SINGLE, ER: SINGLE, AR: ['15', '69'], EF: ['12', '35', '67', '89'], LI: ['06', '07', '08', '09', '69'] };
        const FAIXA = { '01': 'Bebês (de 0 a 1 ano e 6 meses)', '02': 'Crianças bem pequenas (de 1 ano e 7 meses a 3 anos e 11 meses)', '03': 'Crianças pequenas (de 4 anos a 5 anos e 11 meses)' };
        const CAMPO = { EO: 'O eu, o outro e o nós', CG: 'Corpo, gestos e movimentos', TS: 'Traços, sons, cores e formas', EF: 'Escuta, fala, pensamento e imaginação', ET: 'Espaços, tempos, quantidades, relações e transformações' };
        const AREA = { LGG: ['Linguagens e suas Tecnologias', 7], MAT: ['Matemática e suas Tecnologias', 5], CNT: ['Ciências da Natureza e suas Tecnologias', 3], CHS: ['Ciências Humanas e Sociais Aplicadas', 6] };
        const EX = ['EF05MA03', 'EF15LP03', 'EF69AR01', 'EF07CI05', 'EI03ET04', 'EM13MAT101', 'EM13LP01', 'EF05MA99', 'EF10MA01', 'EF69MA02'];
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Digite ou cole um código</h4>' +
                '<input class="pf-in pf-code" id="bn-in" value="EF05MA03" maxlength="20" autocomplete="off" spellcheck="false" aria-label="Código da BNCC">' +
                '<div class="pf-chips">' + EX.map(c => '<button type="button" class="pf-chip" data-c="' + c + '">' + c + '</button>').join('') + '</div>' +
                '<h4>As partes do código</h4><div class="pf-parts" id="bn-parts"></div>' +
                '<div class="pf-box" id="bn-msg"></div>' +
                '<h4>Pedido pronto para usar</h4><div class="pf-box pf-prompt" id="bn-prompt"></div>' +
                '<div class="pf-btns"><button class="btn" id="bn-copy"><i class="fa-regular fa-copy"></i> copiar o pedido</button><a class="btn" href="https://basenacionalcomum.mec.gov.br/" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> abrir a BNCC oficial</a></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Turma (para o pedido)</label><input class="pf-in" id="bn-turma" value="28 alunos; muitos ainda confundem numerador e denominador"></div>' +
                '<div class="ctl"><label>Tempo e recursos</label><input class="pf-in" id="bn-tempo" value="2 aulas de 50 minutos; quadro, papel, régua e barbante"></div>' +
                '<div class="readout" id="bn-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>O que esta ferramenta faz.</strong> Ela lê o <b>formato</b> do código e explica cada parte. Ela <b>não</b> tem o texto das habilidades: para isso, abra a BNCC oficial ou o currículo da sua rede, copie o texto e cole no pedido no lugar indicado.</div>' +
              '<div class="lab-note"><strong>Por que isso importa.</strong> A IA costuma inventar códigos com aparência perfeita. Um formato impossível (como EF10MA01) é sinal certo de invenção; um formato possível ainda precisa ser conferido. Currículos estaduais e municipais podem acrescentar letras ou números ao código: confira no documento da sua rede.</div>' +
            '</div>';
        const S = k => $('#bn-' + k, root);
        const part = (v, lab, col) => '<div class="pf-part" style="--c:' + col + '"><b>' + esc(v) + '</b><span>' + lab + '</span></div>';
        let promptText = '';
        function parse(raw) {
            const full = raw.toUpperCase().replace(/[()\s.]/g, '');
            let m = full.match(/^EF(\d{2})([A-Z]{2})(\d{2})(.*)$/);
            if (m) {
                const [, a, c, n, suf] = m, errs = [], warns = [];
                if (!ANOS[a]) errs.push('"' + a + '" não é um ano nem um bloco de anos usado na BNCC (use 01 a 09, ou 12, 15, 35, 67, 69, 89).');
                if (!COMP[c]) errs.push('"' + c + '" não é um componente do ensino fundamental (LP, AR, EF, LI, MA, CI, GE, HI, ER).');
                if (ANOS[a] && COMP[c] && !VALID[c].includes(a)) errs.push(COMP[c] + ' não usa "' + a + '" na BNCC. Em ' + COMP[c] + ', os códigos usam: ' + VALID[c].map(x => x + ' (' + ANOS[x] + ')').join(', ') + '.');
                if (+n === 0) errs.push('A numeração das habilidades começa em 01.');
                else if (+n > 40) warns.push('Número ' + n + ' é alto para um ano e componente. Pode ser código inventado: confira.');
                if (suf) warns.push('Sufixo "' + suf + '": a BNCC não usa sufixos, mas alguns currículos de estados e municípios acrescentam. Confira no documento da sua rede.');
                return { code: 'EF' + a + c + n + suf, etapa: 'Ensino Fundamental', parts: [['EF', 'Ensino Fundamental', 'var(--accent)'], [a, ANOS[a] || 'inválido', 'var(--sky)'], [c, COMP[c] || 'inválido', 'var(--green)'], [n, 'habilidade nº ' + (+n), 'var(--amber)']].concat(suf ? [[suf, 'sufixo da rede', 'var(--rose)']] : []), errs, warns, desc: (ANOS[a] && COMP[c]) ? COMP[c] + ', ' + ANOS[a] + ', habilidade ' + n : '' };
            }
            m = full.match(/^EI(\d{2})([A-Z]{2})(\d{2})(.*)$/);
            if (m) {
                const [, f, c, n, suf] = m, errs = [], warns = [];
                if (!FAIXA[f]) errs.push('"' + f + '" não é uma faixa etária da educação infantil (01, 02 ou 03).');
                if (!CAMPO[c]) errs.push('"' + c + '" não é um campo de experiência (EO, CG, TS, EF, ET).');
                if (+n === 0) errs.push('A numeração começa em 01.'); else if (+n > 12) warns.push('Número ' + n + ' é alto para um campo de experiência: confira.');
                if (suf) warns.push('Sufixo "' + suf + '": confira no currículo da sua rede.');
                return { code: 'EI' + f + c + n + suf, etapa: 'Educação Infantil', parts: [['EI', 'Educação Infantil', 'var(--accent)'], [f, FAIXA[f] || 'inválido', 'var(--sky)'], [c, CAMPO[c] || 'inválido', 'var(--green)'], [n, 'objetivo nº ' + (+n), 'var(--amber)']], errs, warns, desc: (FAIXA[f] && CAMPO[c]) ? 'campo "' + CAMPO[c] + '", ' + FAIXA[f].split(' (')[0].toLowerCase() + ', objetivo ' + n : '' };
            }
            m = full.match(/^EM13(LGG|MAT|CNT|CHS)(\d)(\d{2})(.*)$/);
            if (m) {
                const [, ar, comp, n, suf] = m, errs = [], warns = [];
                if (+comp < 1 || +comp > AREA[ar][1]) errs.push(AREA[ar][0] + ' tem ' + AREA[ar][1] + ' competências específicas; "' + comp + '" não existe.');
                if (+n === 0) errs.push('A numeração começa em 01.'); else if (+n > 12) warns.push('Número ' + n + ' é alto para uma competência: confira.');
                if (suf) warns.push('Sufixo "' + suf + '": confira no currículo da sua rede.');
                return { code: 'EM13' + ar + comp + n + suf, etapa: 'Ensino Médio', parts: [['EM', 'Ensino Médio', 'var(--accent)'], ['13', 'qualquer série (1ª a 3ª)', 'var(--sky)'], [ar, AREA[ar][0], 'var(--green)'], [comp, 'competência específica ' + comp, 'var(--rose)'], [n, 'habilidade nº ' + (+n), 'var(--amber)']], errs, warns, desc: AREA[ar][0] + ', competência ' + comp + ', habilidade ' + n };
            }
            m = full.match(/^EM13LP(\d{2})(.*)$/);
            if (m) {
                const [, n, suf] = m, errs = [], warns = [];
                if (+n === 0) errs.push('A numeração começa em 01.'); else if (+n > 60) warns.push('Número alto: confira.');
                return { code: 'EM13LP' + n + suf, etapa: 'Ensino Médio', parts: [['EM', 'Ensino Médio', 'var(--accent)'], ['13', 'qualquer série (1ª a 3ª)', 'var(--sky)'], ['LP', 'Língua Portuguesa', 'var(--green)'], [n, 'habilidade nº ' + (+n), 'var(--amber)']], errs, warns, desc: 'Língua Portuguesa no ensino médio, habilidade ' + n };
            }
            return null;
        }
        function draw() {
            const raw = S('in').value.trim(), r = parse(raw);
            if (!raw) { S('parts').innerHTML = ''; S('msg').innerHTML = P('Digite um código, como EF05MA03.'); S('prompt').textContent = ''; S('out').innerHTML = ''; return; }
            if (!r) {
                S('parts').innerHTML = '';
                S('msg').innerHTML = P('<b class="pf-bad"><i class="fa-solid fa-circle-xmark"></i> Formato não reconhecido.</b> Os códigos da BNCC começam com EI (educação infantil), EF (ensino fundamental) ou EM13 (ensino médio). Exemplos: EI03ET04, EF05MA03, EM13MAT101.');
                S('prompt').textContent = ''; promptText = '';
                S('out').innerHTML = cell('Situação', 'formato inválido') + cell('O que fazer', 'confira o código no documento oficial', true);
                return;
            }
            S('parts').innerHTML = r.parts.map(p => part(p[0], p[1], p[2])).join('');
            const st = r.errs.length ? '<b class="pf-bad"><i class="fa-solid fa-circle-xmark"></i> Este código não pode existir na BNCC.</b>' : r.warns.length ? '<b class="pf-warn"><i class="fa-solid fa-triangle-exclamation"></i> Formato possível, mas com sinal de alerta.</b>' : '<b class="pf-ok"><i class="fa-solid fa-circle-check"></i> Formato válido.</b> Agora confira o texto da habilidade no documento oficial.';
            S('msg').innerHTML = P(st) + (r.errs.length ? ul(r.errs.map(esc)) : '') + (r.warns.length ? ul(r.warns.map(esc)) : '') + (r.desc && !r.errs.length ? P(small('Leitura: ' + esc(r.desc) + '.')) : '');
            promptText = r.errs.length ? '' :
                'Monte um plano de aula a partir desta habilidade da BNCC, que copiei do documento oficial:\n"(' + r.code + ') [COLE AQUI O TEXTO DA HABILIDADE]"\n' +
                'Turma: ' + S('turma').value + '.\nTempo e recursos: ' + S('tempo').value + '.\n' +
                'Organize em: objetivos com verbos observáveis, sequência com tempo de cada momento, atividade prática, como verificar a aprendizagem e uma adaptação para quem tiver mais dificuldade.\n' +
                'No final, mostre em que momento da aula cada parte da habilidade é trabalhada.\nNão acrescente outras habilidades nem outros códigos.';
            S('prompt').textContent = promptText || 'Corrija o código antes de montar o pedido.';
            S('out').innerHTML = cell('Etapa', r.etapa) + cell('Situação', r.errs.length ? 'impossível' : r.warns.length ? 'conferir com atenção' : 'formato válido') +
                cell('Próximo passo', r.errs.length ? 'o código foi digitado errado ou inventado: procure a habilidade certa no documento oficial' : 'copie o texto da habilidade no documento oficial e cole no pedido', true);
        }
        S('in').addEventListener('input', draw);
        ['turma', 'tempo'].forEach(k => S(k).addEventListener('input', draw));
        $$('.pf-chip', root).forEach(b => b.addEventListener('click', () => { S('in').value = b.dataset.c; draw(); }));
        S('copy').addEventListener('click', e => { if (promptText) copy(promptText, e.currentTarget); });
        draw();
        return () => draw();
    }

    /* =====================================================================
       3. REVISOR DE QUESTÕES
       ===================================================================== */
    function initQuestoes(root) {
        const F = [['longa', 'certa mais longa'], ['gram', 'pista na gramática'], ['abs', 'palavras absolutas'], ['duas', 'duas certas'], ['neg', 'negação escondida'], ['sempq', 'enunciado sem pergunta'], ['absurdo', 'distratores absurdos']];
        const Q = [
            { st: 'A baleia é um ___ que vive no mar.', alt: ['peixe', 'anfíbio', 'mamífero de grande porte que respira o ar atmosférico por meio de pulmões', 'ave'], flaws: ['longa', 'gram'],
              fix: 'Qual destes animais é um mamífero? a) tubarão b) baleia c) polvo d) cavalo-marinho. As alternativas têm o mesmo tamanho e a mesma forma; os distratores vivem no mar, como a baleia.' },
            { st: 'Sobre a água, é correto afirmar que:', alt: ['sempre ferve a 50 °C', 'nunca congela', 'pode mudar de estado físico', 'jamais evapora no inverno'], flaws: ['abs', 'absurdo'],
              fix: 'Em qual situação a água passa do estado líquido para o gasoso? a) quando a roupa seca no varal b) quando se forma gelo no congelador c) quando aparecem gotas na garrafa gelada d) quando a neve derrete. Os distratores são mudanças de estado reais, que os alunos confundem.' },
            { st: 'Leia com atenção. Qual alternativa não apresenta um mamífero?', alt: ['cachorro', 'gato', 'galinha', 'morcego'], flaws: ['neg'],
              fix: 'Qual destes animais é uma ave? a) morcego b) galinha c) cachorro d) gato. Se precisar da negação, destaque: "Qual alternativa NÃO apresenta um mamífero?"' },
            { st: 'Quanto é 25% de 80?', alt: ['20', '1/4 de 80', '25', '40'], flaws: ['duas'],
              fix: 'Quanto é 25% de 80? a) 20 b) 25 c) 40 d) 105. Os distratores mostram erros comuns: confundir 25% com 25, calcular 50% e somar 25 com 80.' },
            { st: 'O Brasil é um país de grande extensão territorial, com muitas regiões e culturas, e sua capital foi transferida em 1960.', alt: ['Rio de Janeiro', 'Brasília', 'Salvador', 'São Paulo'], flaws: ['sempq'],
              fix: 'Em 1960, a capital do Brasil foi transferida para qual cidade? a) Rio de Janeiro b) Brasília c) Salvador d) São Paulo. Agora há uma pergunta clara.' }
        ];
        let checked = false;
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage" id="qz-list">' +
                Q.map((q, i) => '<div class="pf-q" data-i="' + i + '"><div class="st"><b>' + (i + 1) + '.</b> ' + esc(q.st) + '</div><ol type="a">' + q.alt.map(a => '<li>' + esc(a) + '</li>').join('') + '</ol>' +
                    '<div class="pf-flags">' + F.map(f => '<label class="pf-flag" data-f="' + f[0] + '"><input type="checkbox" value="' + f[0] + '">' + f[1] + '</label>').join('') + '</div><div class="pf-fix" hidden></div></div>').join('') +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="pf-btns"><button class="btn primary" id="qz-check"><i class="fa-solid fa-list-check"></i> conferir</button><button class="btn" id="qz-reset"><i class="fa-solid fa-rotate-left"></i> recomeçar</button></div>' +
                '<div class="readout" id="qz-out"></div>' +
                '<div class="ctl"><label>Os defeitos</label><div class="pf-box" style="font-size:.84rem">' + ul([
                    '<b>Certa mais longa:</b> a correta tem muitos detalhes; as erradas, não.',
                    '<b>Pista na gramática:</b> artigo ou concordância que só combina com a certa.',
                    '<b>Palavras absolutas:</b> "sempre", "nunca", "jamais" denunciam as erradas.',
                    '<b>Duas certas:</b> duas alternativas dizem a mesma coisa.',
                    '<b>Negação escondida:</b> "não" sem destaque no enunciado.',
                    '<b>Sem pergunta:</b> o enunciado não pergunta nada.',
                    '<b>Distratores absurdos:</b> ninguém escolheria; acerta-se por eliminação.']) + '</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Leia cada questão e marque os defeitos que encontrar (pode haver mais de um). Depois, clique em conferir: verde é acerto, vermelho é defeito que passou, amarelo é marcação a mais. Cada questão mostra uma versão melhor.</div>' +
              '<div class="lab-note"><strong>Depois.</strong> Use a mesma lista para revisar as questões que a IA criar para você. Os defeitos mais frequentes nas questões geradas por IA são a certa mais longa e os distratores fracos.</div>' +
            '</div>';
        const S = k => $('#qz-' + k, root);
        function draw() {
            let hit = 0, miss = 0, extra = 0, total = 0;
            $$('.pf-q', root).forEach(box => {
                const q = Q[+box.dataset.i];
                total += q.flaws.length;
                $$('.pf-flag', box).forEach(l => {
                    const f = l.dataset.f, m = $('input', l).checked, t = q.flaws.includes(f);
                    l.classList.remove('hit', 'miss', 'extra');
                    if (checked) { if (t && m) { hit++; l.classList.add('hit'); } else if (t) { miss++; l.classList.add('miss'); } else if (m) { extra++; l.classList.add('extra'); } }
                });
                const fx = $('.pf-fix', box); fx.hidden = !checked; fx.innerHTML = '<b>Versão melhor:</b> ' + esc(q.fix);
            });
            const marked = $$('.pf-flag input:checked', root).length;
            S('out').innerHTML = checked
                ? cell('Defeitos encontrados', hit + ' de ' + total) + cell('Passaram', miss) + cell('Marcados a mais', extra) + cell('Resultado', miss ? 'releia as questões com contorno vermelho' : extra ? 'todos os defeitos achados; reveja os amarelos' : 'olho de revisor: tudo certo', true)
                : cell('Marcações', marked) + cell('Defeitos escondidos', total) + cell('Dica', 'leia as alternativas comparando tamanho, forma e palavras como "sempre" e "nunca"', true);
        }
        root.addEventListener('change', e => { if (e.target.closest('.pf-flag') && !checked) draw(); });
        S('check').addEventListener('click', () => { checked = true; draw(); });
        S('reset').addEventListener('click', () => { checked = false; $$('.pf-flag input', root).forEach(i => { i.checked = false; }); draw(); });
        draw();
        return () => draw();
    }

    /* =====================================================================
       4. MONTADOR DE RUBRICA
       ===================================================================== */
    function initRubrica(root) {
        const LV4 = ['Iniciante', 'Em desenvolvimento', 'Proficiente', 'Avançado'], LV3 = ['Iniciante', 'Proficiente', 'Avançado'];
        const VAGO = /\b(bom|boa|bons|boas|ruim|ruins|ótim[oa]s?|otim[oa]s?|excelente|regular|adequad[oa]s?|satisfatóri[oa]s?|insatisfatóri[oa]s?|capricho|caprichad[oa]|bonit[oa]|legal|esforço|esforçad[oa]|razoável|fraco|fraca)\b/i;
        const TPL = {
            texto: { atv: 'Texto de opinião', obj: 'Defender uma opinião com argumentos e exemplos', crit: [
                ['Organização', 'Ideias soltas, sem parágrafos', 'Parágrafos, mas sem ligação entre eles', 'Introdução, desenvolvimento e conclusão ligados', 'Organização clara, com conectivos variados'],
                ['Argumentos', 'Opinião sem justificativa', 'Uma justificativa geral', 'Dois argumentos, cada um com exemplo', 'Argumentos com exemplo e resposta a uma objeção'],
                ['Língua escrita', 'Muitos erros que dificultam a leitura', 'Erros frequentes, mas o texto é compreensível', 'Poucos erros, que não atrapalham a leitura', 'Pontuação e concordância corretas em quase todo o texto']] },
            oral: { atv: 'Apresentação oral', obj: 'Explicar um tema para a turma com clareza', crit: [
                ['Conteúdo', 'Informações erradas ou ausentes', 'Algumas informações corretas, sem explicação', 'Explica os pontos principais corretamente', 'Explica e relaciona com um exemplo novo'],
                ['Comunicação', 'Lê o tempo todo, voz baixa', 'Lê em boa parte, às vezes audível', 'Fala de frente para a turma, em voz audível', 'Fala com naturalidade e responde a perguntas'],
                ['Recursos visuais', 'Sem recurso visual', 'Recurso com muito texto', 'Recurso com tópicos e imagens que ajudam', 'Recurso que organiza a fala e prende a atenção']] },
            exp: { atv: 'Relatório de experimento', obj: 'Registrar e explicar um experimento de Ciências', crit: [
                ['Hipótese', 'Não apresenta hipótese', 'Hipótese sem relação com a pergunta', 'Hipótese que responde à pergunta', 'Hipótese com justificativa'],
                ['Registro', 'Sem dados', 'Dados incompletos', 'Dados completos em tabela', 'Dados em tabela e gráfico, com unidades'],
                ['Conclusão', 'Sem conclusão', 'Conclusão que repete os dados', 'Conclusão que confirma ou refuta a hipótese', 'Conclusão que explica o resultado e propõe novo teste']] },
            vazio: { atv: '', obj: '', crit: [['', '', '', '', ''], ['', '', '', '', '']] }
        };
        let R = store.get('rubrica', null);
        if (!R || !R.crit) R = JSON.parse(JSON.stringify(TPL.texto)), R.nv = 4, R.pts = '1,2,3,4';
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="ctl"><label>Atividade</label><input class="pf-in" id="rb-atv"></div><div class="ctl"><label>Objetivo</label><input class="pf-in" id="rb-obj"></div></div>' +
                '<h4>Critérios e níveis</h4><div class="pf-tw pf-rub" id="rb-grid"></div>' +
                '<div class="pf-btns"><button class="btn" id="rb-add"><i class="fa-solid fa-plus"></i> critério</button><button class="btn" id="rb-del"><i class="fa-solid fa-minus"></i> último critério</button></div>' +
                '<h4>Pronta para copiar</h4><div class="pf-box" id="rb-prev"></div>' +
                '<h4>Versão para os alunos</h4><div class="pf-box" id="rb-aluno"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Começar de um modelo</label><select id="rb-tpl"><option value="">escolha...</option><option value="texto">Texto de opinião</option><option value="oral">Apresentação oral</option><option value="exp">Relatório de experimento</option><option value="vazio">Em branco</option></select></div>' +
                seg('rb-nv', [['4', '4 níveis'], ['3', '3 níveis']], R.nv) +
                '<div class="ctl"><label>Pontos por nível (separados por vírgula)</label><input class="pf-in" id="rb-pts"></div>' +
                '<div class="pf-btns"><button class="btn" id="rb-copy"><i class="fa-regular fa-copy"></i> copiar rubrica</button><button class="btn" id="rb-copya"><i class="fa-regular fa-copy"></i> copiar versão aluno</button><button class="btn" id="rb-down"><i class="fa-solid fa-download"></i> baixar .md</button></div>' +
                '<div class="readout" id="rb-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Escolha um modelo ou comece em branco. Escreva cada nível pelo que o aluno <b>faz</b>. Palavras vagas como "bom", "adequado" e "satisfatório" ficam destacadas em amarelo. A rubrica fica salva neste navegador.</div>' +
              '<div class="lab-note"><strong>Depois.</strong> Entregue a versão para os alunos antes da atividade. Para rascunhar devolutivas, cole a rubrica num assistente de IA com suas anotações (sem nome do aluno); a nota é sua.</div>' +
            '</div>';
        const S = k => $('#rb-' + k, root);
        const levels = () => +R.nv === 3 ? LV3 : LV4;
        const cols = () => +R.nv === 3 ? [1, 3, 4] : [1, 2, 3, 4];
        function pts() { const p = String(R.pts || '').split(',').map(x => x.trim()); return levels().map((_, i) => p[i] || ''); }
        function grid() {
            S('grid').innerHTML = '<table><thead><tr><th>Critério</th>' + levels().map(l => '<th>' + l + '</th>').join('') + '</tr></thead><tbody>' +
                R.crit.map((c, i) => '<tr><td><input data-r="' + i + '" data-c="0" value="' + esc(c[0]) + '" placeholder="critério"></td>' + cols().map(j => '<td><input data-r="' + i + '" data-c="' + j + '" value="' + esc(c[j] || '') + '" placeholder="o que o aluno faz"></td>').join('') + '</tr>').join('') + '</tbody></table>';
            flag();
        }
        function flag() { $$('#rb-grid input', root).forEach(i => i.classList.toggle('vago', +i.dataset.c > 0 && VAGO.test(i.value))); }
        function md() {
            const L = levels(), p = pts(), C = cols();
            let s = '# Rubrica: ' + (R.atv || '[atividade]') + '\n\nObjetivo: ' + (R.obj || '[objetivo]') + '\n\n| Critério | ' + L.map((l, i) => l + (p[i] ? ' (' + p[i] + ')' : '')).join(' | ') + ' |\n|' + '---|'.repeat(L.length + 1) + '\n';
            R.crit.forEach(c => { s += '| ' + (c[0] || '') + ' | ' + C.map(j => (c[j] || '').replace(/\|/g, '/')).join(' | ') + ' |\n'; });
            return s;
        }
        function aluno() {
            const top = +R.nv === 3 ? 3 : 3;
            return 'Antes de entregar, marque o que você já consegue:\n' + R.crit.filter(c => c[0]).map(c => '[ ] ' + c[0] + ': eu consigo ' + lower(c[top] || c[4] || '')).join('\n');
        }
        const lower = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
        function draw() {
            const L = levels(), p = pts(), C = cols();
            S('prev').innerHTML = '<p><b>' + esc(R.atv || '[atividade]') + '</b> · objetivo: ' + esc(R.obj || '[objetivo]') + '</p>' +
                table(['Critério'].concat(L.map((l, i) => l + (p[i] ? ' <span class="pf-small">(' + esc(p[i]) + ')</span>' : ''))), R.crit.map(c => ['<b>' + esc(c[0] || '') + '</b>'].concat(C.map(j => esc(c[j] || '')))));
            S('aluno').innerHTML = esc(aluno()).replace(/\n/g, '<br>');
            const cells = R.crit.reduce((a, c) => a + C.filter(j => (c[j] || '').trim()).length, 0), tot = R.crit.length * C.length;
            const vagos = R.crit.reduce((a, c) => a + C.filter(j => VAGO.test(c[j] || '')).length, 0);
            const maxp = p.map(Number).filter(x => !isNaN(x)).pop();
            S('out').innerHTML = cell('Critérios', R.crit.length) + cell('Níveis preenchidos', cells + ' de ' + tot) + cell('Palavras vagas', vagos ? '<span class="pf-warn">' + vagos + '</span>' : '<span class="pf-ok">0</span>') +
                cell('Pontuação máxima', maxp ? maxp * R.crit.length : '—') +
                cell('Revisão', vagos ? 'troque as palavras em amarelo pelo que o aluno faz' : cells < tot ? 'complete os níveis vazios' : 'pronta: confira se cada critério mede o objetivo', true);
            store.set('rubrica', R);
        }
        function sync() { S('atv').value = R.atv; S('obj').value = R.obj; S('pts').value = R.pts; grid(); draw(); }
        S('grid').addEventListener('input', e => { const i = e.target; if (!i.dataset.r) return; R.crit[+i.dataset.r][+i.dataset.c] = i.value; flag(); draw(); });
        S('atv').addEventListener('input', e => { R.atv = e.target.value; draw(); });
        S('obj').addEventListener('input', e => { R.obj = e.target.value; draw(); });
        S('pts').addEventListener('input', e => { R.pts = e.target.value; draw(); });
        $$('input[name="rb-nv"]', root).forEach(i => i.addEventListener('change', () => { R.nv = +radio(root, 'rb-nv'); R.pts = R.nv === 3 ? '1,2,3' : '1,2,3,4'; sync(); }));
        S('tpl').addEventListener('change', e => { const t = TPL[e.target.value]; if (!t) return; const nv = R.nv; R = JSON.parse(JSON.stringify(t)); R.nv = nv; R.pts = nv === 3 ? '1,2,3' : '1,2,3,4'; e.target.value = ''; sync(); });
        S('add').addEventListener('click', () => { R.crit.push(['', '', '', '', '']); grid(); draw(); });
        S('del').addEventListener('click', () => { if (R.crit.length > 1) { R.crit.pop(); grid(); draw(); } });
        S('copy').addEventListener('click', e => copy(md(), e.currentTarget));
        S('copya').addEventListener('click', e => copy(aluno(), e.currentTarget));
        S('down').addEventListener('click', () => download('rubrica.md', md() + '\n\n## Versão para os alunos\n\n' + aluno().replace(/\n/g, '\n\n')));
        sync();
        return () => draw();
    }

    /* =====================================================================
       5. ADAPTADOR DE TEXTO
       ===================================================================== */
    function initAdaptar(root) {
        const R = [['curtas', 'Frases curtas', 'fa-scissors', 'var(--green)'], ['partes', 'Partes com título', 'fa-heading', 'var(--sky)'], ['negrito', 'Palavras-chave', 'fa-bold', 'var(--amber)'], ['glossario', 'Glossário', 'fa-book', 'var(--violet)'],
            ['perguntas', 'Perguntas no caminho', 'fa-circle-question', 'var(--rose)'], ['formato', 'Fonte e espaço', 'fa-text-height', 'var(--teal)'], ['visual', 'Apoio visual', 'fa-image', 'var(--orange)'], ['checklist', 'Tarefa em passos', 'fa-list-check', 'var(--accent)'], ['rotina', 'Antecipar e ser literal', 'fa-calendar-check', 'var(--sky-d)']];
        const PERFIS = { nenhum: [], dislexia: ['curtas', 'partes', 'negrito', 'glossario', 'formato'], tdah: ['partes', 'perguntas', 'visual', 'checklist', 'formato'], tea: ['rotina', 'partes', 'visual', 'checklist', 'curtas'], todos: R.map(r => r[0]) };
        const T = {
            titulo: 'Fotossíntese: como as plantas produzem alimento',
            secs: [
                { t: 'O que é', ic: '🌱', long: 'A fotossíntese, processo fundamental para a manutenção da vida no planeta, consiste na produção de alimento pelas plantas, que utilizam a energia proveniente da luz solar para transformar substâncias simples em glicose, a qual será utilizada como fonte de energia.', short: 'A fotossíntese é o jeito como a planta produz o próprio alimento. Ela usa a energia da luz do sol. O alimento produzido se chama glicose. A glicose dá energia para a planta viver.', q: 'Que energia a planta usa na fotossíntese?' },
                { t: 'Do que a planta precisa', ic: '💧', long: 'Para que esse processo ocorra, a planta necessita absorver água do solo por meio das raízes e capturar o gás carbônico presente no ar através de pequenas aberturas existentes nas folhas, denominadas estômatos.', short: 'A planta precisa de água e de gás carbônico. A água vem do solo e entra pelas raízes. O gás carbônico vem do ar e entra pelas folhas. Ele entra por pequenos furos chamados estômatos.', q: 'Por onde a água entra na planta?' },
                { t: 'Onde acontece', ic: '🍃', long: 'Nas folhas, a clorofila, pigmento verde presente nos cloroplastos, é responsável pela captação da luz, possibilitando a ocorrência das reações químicas que resultam na produção de glicose e na liberação de oxigênio para a atmosfera.', short: 'A fotossíntese acontece principalmente nas folhas. As folhas têm clorofila, que é verde. A clorofila captura a luz do sol. Com a luz, a planta produz glicose e solta oxigênio no ar.', q: 'O que a clorofila faz?' },
                { t: 'Por que é importante', ic: '🌍', long: 'Dessa forma, além de garantir a sobrevivência dos vegetais, a fotossíntese é essencial para os demais seres vivos, uma vez que o oxigênio liberado é utilizado na respiração e as plantas constituem a base das cadeias alimentares.', short: 'A fotossíntese é importante para todos os seres vivos. O oxigênio que a planta solta é usado na nossa respiração. As plantas também são o primeiro alimento das cadeias alimentares.', q: 'Por que a fotossíntese é importante para nós?' }
            ],
            chave: ['fotossíntese', 'luz do sol', 'luz solar', 'glicose', 'água', 'gás carbônico', 'estômatos', 'clorofila', 'oxigênio', 'cadeias alimentares'],
            gloss: [['Glicose', 'açúcar que serve de alimento e energia para a planta'], ['Estômatos', 'pequenos furos nas folhas por onde o ar entra e sai'], ['Clorofila', 'substância verde das folhas que captura a luz'], ['Cadeia alimentar', 'a sequência de quem come quem na natureza']],
            tarefa: { long: 'Após a leitura, elabore um esquema explicativo do processo, indicando os elementos necessários, o local de ocorrência e os produtos resultantes, e responda às questões do livro.', passos: ['Leia o texto.', 'Desenhe uma planta.', 'Escreva no desenho: de onde vem a água e de onde vem o gás carbônico.', 'Pinte a folha e escreva: "aqui acontece a fotossíntese".', 'Desenhe uma seta saindo da folha e escreva: "oxigênio".', 'Responda às 4 perguntas do texto.'] }
        };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<div id="ad-ex"><h4>Texto (6º ano, Ciências)</h4><div class="pf-doc" id="ad-doc"></div></div>' +
                '<div id="ad-mine" hidden><h4>Cole o seu texto</h4><textarea class="pf-ta" id="ad-ta" placeholder="Cole aqui o texto que você quer adaptar."></textarea>' +
                  '<div class="ctl"><label>Conceitos que devem ser mantidos (separe por vírgula)</label><input class="pf-in" id="ad-keep" placeholder="Ex.: fotossíntese, clorofila, glicose"></div>' +
                  '<div class="ctl"><label>Para quem</label><input class="pf-in" id="ad-quem" value="um aluno do 6º ano que lê devagar e se cansa com textos longos"></div>' +
                  '<h4>Frases longas do seu texto</h4><div class="pf-box" id="ad-ana"></div>' +
                  '<h4>Pedido pronto para a IA</h4><div class="pf-box pf-prompt" id="ad-prompt"></div>' +
                  '<div class="pf-btns"><button class="btn" id="ad-copy"><i class="fa-regular fa-copy"></i> copiar o pedido</button></div></div>' +
              '</div>' +
              '<div class="lab-side">' +
                seg('ad-mode', [['ex', 'ver o exemplo'], ['mine', 'meu texto']], 'ex') +
                '<div class="ctl"><label>Perfil (liga os recursos sugeridos)</label><select id="ad-perfil"><option value="nenhum">original, sem adaptação</option><option value="dislexia">dificuldade de leitura / dislexia</option><option value="tdah">atenção / TDAH</option><option value="tea">previsibilidade / TEA</option><option value="todos">todos os recursos</option></select></div>' +
                '<div class="ctl"><label>Recursos</label>' + pills('ad', R, []) + '</div>' +
                '<div class="readout" id="ad-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> No exemplo, escolha um perfil ou ligue os recursos um a um e veja o mesmo texto mudar. Repare que os conceitos (fotossíntese, clorofila, glicose) continuam lá: <b>adaptar é mudar a forma, não o objetivo</b>.</div>' +
              '<div class="lab-note"><strong>Com o seu texto.</strong> Em "meu texto", cole um texto real: a ferramenta destaca as frases longas e monta o pedido de adaptação com os recursos escolhidos, para você colar no assistente de IA. Nada sai do seu navegador. Depois, compare o resultado com o original.</div>' +
            '</div>';
        const S = k => $('#ad-' + k, root);
        const on = () => { const o = {}; R.forEach(r => { o[r[0]] = S(r[0]).checked; }); return o; };
        const sentences = t => (t.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()).filter(Boolean);
        const wc = s => (s.match(/[\wÀ-ÿ]+/g) || []).length;
        function bold(s) {
            let out = esc(s);
            T.chave.slice().sort((a, b) => b.length - a.length).forEach(k => { out = out.replace(new RegExp('(^|[^\\wÀ-ÿ>])(' + k + ')(?![\\wÀ-ÿ])', 'gi'), '$1<b>$2</b>'); });
            return out;
        }
        let promptText = '';
        function drawEx(o) {
            let h = '';
            if (o.rotina) h += '<div class="rot"><b>O que vamos fazer hoje:</b><br>1. Ler o texto sobre fotossíntese (4 partes curtas).<br>2. Responder às perguntas.<br>3. Fazer um desenho da planta.<br>Tempo: 30 minutos.</div>';
            h += '<h5 style="margin-top:0">' + esc(T.titulo) + '</h5>';
            if (o.partes) {
                T.secs.forEach(s => {
                    h += '<h5>' + (o.visual ? '<span class="ic">' + s.ic + '</span>' : '') + esc(s.t) + '</h5>';
                    const txt = o.curtas ? s.short : s.long;
                    h += '<p>' + (o.negrito ? bold(txt) : esc(txt)) + '</p>';
                    if (o.perguntas) h += '<div class="ask">❓ ' + esc(s.q) + '</div>';
                });
            } else {
                const txt = T.secs.map(s => o.curtas ? s.short : s.long).join(' ');
                h += '<p>' + (o.negrito ? bold(txt) : esc(txt)) + '</p>';
                if (o.perguntas) h += T.secs.map(s => '<div class="ask">❓ ' + esc(s.q) + '</div>').join('');
                if (o.visual) h += '<p>🌱 💧 🍃 🌍</p>';
            }
            if (o.glossario) h += '<div class="gl"><b>Palavras importantes</b><br>' + T.gloss.map(g => '<b>' + g[0] + ':</b> ' + g[1]).join('<br>') + '</div>';
            h += '<h5>Tarefa</h5>';
            h += o.checklist ? '<ul class="chk">' + T.tarefa.passos.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '<p>' + esc(o.rotina ? 'Faça um desenho da planta mostrando de onde vem a água, de onde vem o gás carbônico, onde acontece a fotossíntese e o que sai da folha. Depois, responda às perguntas do texto.' : T.tarefa.long) + '</p>';
            S('doc').innerHTML = h;
            S('doc').classList.toggle('acc', o.formato);
            const txt = T.secs.map(s => o.curtas ? s.short : s.long).join(' '), ss = sentences(txt), avg = ss.reduce((a, s) => a + wc(s), 0) / ss.length;
            const CONC = ['fotossíntese', 'luz', 'glicose', 'água', 'gás carbônico', 'estômatos', 'clorofila', 'oxigênio', 'cadeias alimentares'];
            const longas = ss.filter(s => wc(s) > 20).length, kept = CONC.filter(k => new RegExp(k, 'i').test(txt)).length;
            const n = R.filter(r => o[r[0]]).length;
            S('out').innerHTML = cell('Palavras por frase (média)', avg.toFixed(1)) + cell('Frases com mais de 20 palavras', longas) + cell('Conceitos mantidos', kept + ' de ' + CONC.length) + cell('Recursos ligados', n + ' de ' + R.length) +
                cell('Leitura', n === 0 ? 'texto original: frases longas, sem divisões, alinhamento justificado' : o.curtas && o.formato ? 'texto mais fácil de decodificar, sem perder os conceitos da aula' : 'ligue "frases curtas" e "fonte e espaço" para o maior efeito na leitura', true);
        }
        function drawMine(o) {
            const t = S('ta').value, ss = sentences(t), keep = S('keep').value.trim(), quem = S('quem').value.trim();
            const longas = ss.filter(s => wc(s) > 15);
            S('ana').innerHTML = t.trim() ? (longas.length ? '<p>' + ss.map(s => wc(s) > 15 ? '<span class="pf-long">' + esc(s) + '</span> ' + small('(' + wc(s) + ' palavras)') : esc(s)).join(' ') + '</p>' : P('<span class="pf-ok">Nenhuma frase com mais de 15 palavras.</span>')) : P(small('Cole um texto para ver a análise.'));
            const REC = { curtas: 'frases de no máximo 15 palavras, em ordem direta', partes: 'dividir em partes curtas, cada uma com um título', negrito: 'palavras-chave em negrito (sem sublinhado nem itálico)', glossario: 'um glossário no final com as palavras difíceis', perguntas: 'uma pergunta simples depois de cada parte', formato: 'parágrafos de até 4 linhas (eu vou usar fonte sem serifa, tamanho 14, espaçamento 1,5, alinhado à esquerda)', visual: 'uma sugestão de imagem ou ícone para cada parte', checklist: 'a tarefa final dividida em passos numerados, com uma caixa para marcar cada um', rotina: 'no início, um quadro "o que vamos fazer" com as etapas e o tempo; instruções literais, sem ironia nem duplo sentido' };
            const sel = R.filter(r => o[r[0]]).map(r => REC[r[0]]);
            promptText = 'Adapte o texto abaixo para ' + (quem || '[para quem]') + '.\n' +
                (keep ? 'Mantenha estes conceitos, que são objetivo da aula: ' + keep + '.\n' : 'Mantenha os conceitos que são objetivo da aula: [liste os termos].\n') +
                'Regras:\n' + (sel.length ? sel.map(x => '- ' + x + ';').join('\n') : '- [ligue os recursos ao lado];') +
                '\nNão acrescente informações que não estão no texto original.\nTexto:\n' + (t.trim() || '[cole o texto]');
            S('prompt').textContent = promptText;
            const avg = ss.length ? ss.reduce((a, s) => a + wc(s), 0) / ss.length : 0;
            S('out').innerHTML = cell('Frases', ss.length) + cell('Palavras por frase (média)', ss.length ? avg.toFixed(1) : '—') + cell('Frases longas (mais de 15)', longas.length) + cell('Recursos no pedido', sel.length) +
                cell('Depois de adaptar', 'compare com o original: conceitos mantidos, nada inventado, perguntas respondíveis', true);
        }
        function draw() {
            syncPills(root);
            const mode = radio(root, 'ad-mode'), o = on();
            S('ex').hidden = mode !== 'ex'; S('mine').hidden = mode !== 'mine';
            if (mode === 'ex') drawEx(o); else drawMine(o);
        }
        S('perfil').addEventListener('change', e => { const p = PERFIS[e.target.value] || []; R.forEach(r => { S(r[0]).checked = p.includes(r[0]); }); draw(); });
        $$('input', root).forEach(i => i.addEventListener('change', draw));
        ['ta', 'keep', 'quem'].forEach(k => S(k).addEventListener('input', draw));
        S('copy').addEventListener('click', e => copy(promptText, e.currentTarget));
        draw();
        return () => draw();
    }

    /* =====================================================================
       6. MONTE UMA TRILHA GAMIFICADA
       ===================================================================== */
    function initGamificacao(root) {
        /* [id, rótulo, ícone, cor, aprendizagem, engajamento, risco, texto na trilha] */
        const E = [
            ['retorno', 'Retorno imediato', 'fa-bolt', 'var(--green)', 3, 1, 0, 'cada desafio mostra na hora se acertou e por quê'],
            ['denovo', 'Tentar de novo', 'fa-rotate', 'var(--teal)', 3, 1, 0, 'quem errar recebe uma dica e tenta outra vez'],
            ['niveis', 'Níveis crescentes', 'fa-stairs', 'var(--sky)', 2, 2, 0, 'os desafios ficam mais difíceis a cada fase'],
            ['escolha', 'Escolha de caminho', 'fa-signs-post', 'var(--accent)', 1, 2, 0, 'na fase 2, o aluno escolhe entre dois desafios'],
            ['coletiva', 'Meta coletiva', 'fa-people-group', 'var(--violet)', 1, 2, 0, 'se a turma somar 80% de acertos, desbloqueia a aula-surpresa'],
            ['narrativa', 'Narrativa', 'fa-book-open', 'var(--rose)', 1, 2, 1, 'uma história liga as fases'],
            ['pontos', 'Pontos', 'fa-star', 'var(--amber)', 0, 2, 1, 'cada desafio vale pontos'],
            ['emblemas', 'Emblemas', 'fa-medal', 'var(--orange)', 0, 1, 1, 'quem completa uma fase ganha um emblema'],
            ['ranking', 'Ranking público', 'fa-ranking-star', 'var(--red)', -1, 1, 3, 'um ranking com o nome de todos fica no mural'],
            ['tempo', 'Tempo cronometrado', 'fa-stopwatch', '#ef4444', -1, 2, 2, 'cada desafio tem 30 segundos'],
            ['premio', 'Prêmios', 'fa-gift', 'var(--fuchsia)', -1, 2, 2, 'o primeiro lugar ganha um prêmio']
        ];
        const TEMAS = {
            fracoes: { n: 'Frações (5º ano)', hist: 'A turma precisa dividir as pizzas da festa da escola sem brigas', f: ['Fase 1 · Partes iguais: pintar 1/2, 1/4 e 1/8 de figuras', 'Fase 2 · Frações equivalentes: provar com tiras de papel que 1/2 = 2/4', 'Fase 3 · Problemas: dividir 3 pizzas para 4 pessoas'] },
            agua: { n: 'Ciclo da água (6º ano)', hist: 'Uma gota de água conta a sua viagem pelo planeta', f: ['Fase 1 · Estados físicos: classificar exemplos do dia a dia', 'Fase 2 · Evaporação e condensação: explicar o experimento da garrafa gelada', 'Fase 3 · O ciclo completo: desenhar a viagem da gota'] },
            pontuacao: { n: 'Pontuação (4º ano)', hist: 'Uma carta chegou sem pontuação e ninguém entende a mensagem', f: ['Fase 1 · Ponto final e interrogação', 'Fase 2 · Vírgula em listas', 'Fase 3 · Travessão e dois-pontos em diálogos'] }
        };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Esboço da trilha</h4><div class="pf-box" id="gm-trilha"></div>' +
                '<h4>Equilíbrio</h4><div class="pf-gauge" id="gm-gauge"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Tema</label><select id="gm-tema">' + Object.keys(TEMAS).map(k => '<option value="' + k + '">' + TEMAS[k].n + '</option>').join('') + '</select></div>' +
                '<div class="ctl"><label>Elementos de jogo</label>' + pills('gm', E.map(e => [e[0], e[1], e[2], e[3]]), ['pontos', 'ranking', 'premio']) + '</div>' +
                '<div class="pf-btns"><button class="btn" id="gm-bom"><i class="fa-solid fa-scale-balanced"></i> sugestão equilibrada</button><button class="btn" id="gm-copy"><i class="fa-regular fa-copy"></i> copiar pedido</button></div>' +
                '<div class="readout" id="gm-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> A trilha começa com pontos, ranking e prêmios, uma combinação comum. Veja o medidor de risco e troque por retorno imediato, tentar de novo e meta coletiva. O medidor de aprendizagem sobe; o engajamento continua alto.</div>' +
              '<div class="lab-note"><strong>Os pesos.</strong> Os medidores são uma simplificação didática do que a pesquisa sobre aprendizagem indica: retorno imediato e prática com nova tentativa ajudam a aprender; ranking público, tempo curto e prêmios tendem a desviar o foco e expor quem tem dificuldade.</div>' +
            '</div>';
        const S = k => $('#gm-' + k, root);
        let promptText = '';
        function draw() {
            syncPills(root);
            const sel = E.filter(e => S(e[0]).checked), t = TEMAS[S('tema').value];
            const sum = i => sel.reduce((a, e) => a + e[i], 0);
            const ap = Math.max(0, Math.min(1, (sum(4) + 2) / 12)), en = Math.max(0, Math.min(1, sum(5) / 10)), ri = Math.max(0, Math.min(1, sum(6) / 7));
            const bar = (lab, f, col) => '<div><span>' + lab + '</span><div class="b"><i style="width:' + Math.round(f * 100) + '%;background:' + col + '"></i></div><b>' + Math.round(f * 100) + '%</b></div>';
            S('gauge').innerHTML = bar('Aprendizagem', ap, 'var(--green)') + bar('Engajamento', en, 'var(--sky)') + bar('Risco', ri, ri > 0.5 ? 'var(--red)' : ri > 0.25 ? 'var(--amber)' : 'var(--green)');
            const has = id => sel.some(e => e[0] === id);
            let h = '<p><b>' + esc(t.n) + '</b>' + (has('narrativa') ? ' · <i>' + esc(t.hist) + '</i>' : '') + '</p>';
            h += ol(t.f.map((f, i) => esc(f) + (has('escolha') && i === 1 ? ' ' + small('(ou um desafio alternativo, à escolha)') : '') + (has('niveis') ? ' ' + small('· nível ' + (i + 1)) : '')));
            h += sel.length ? '<p><b>Como funciona:</b></p>' + ul(sel.map(e => esc(e[7]) + (e[4] < 0 ? ' <span class="pf-bad">⚠</span>' : ''))) : P(small('Nenhum elemento de jogo: é uma sequência comum de atividades.'));
            S('trilha').innerHTML = h;
            const avisos = [];
            if (has('ranking')) avisos.push('ranking público expõe quem tem dificuldade e costuma desmotivar quem está no fim');
            if (has('tempo')) avisos.push('tempo curto premia a rapidez, não o raciocínio; evite em conteúdo novo');
            if (has('premio')) avisos.push('prêmios podem virar o objetivo principal');
            if (!has('retorno')) avisos.push('sem retorno imediato, o aluno não sabe o que errou');
            S('out').innerHTML = cell('Elementos', sel.length) + cell('Equilíbrio', ap >= 0.6 && ri <= 0.25 ? '<span class="pf-ok">bom</span>' : ri > 0.5 ? '<span class="pf-bad">arriscado</span>' : '<span class="pf-warn">pode melhorar</span>') +
                cell('Atenção', avisos.length ? avisos.map(a => '• ' + a).join('<br>') : 'nenhum alerta: o jogo está a serviço do conteúdo', true);
            promptText = 'Crie uma trilha gamificada sobre ' + t.n + ' com 3 fases:\n' + t.f.map(f => '- ' + f).join('\n') + '\nElementos de jogo: ' + (sel.map(e => e[1].toLowerCase()).join(', ') || 'nenhum') + '.\n' +
                (has('narrativa') ? 'Narrativa: ' + t.hist + '.\n' : '') + 'Para cada fase: 3 desafios, a resposta de cada um, uma dica para quem errar e o retorno que o aluno recebe.\nNo final, uma produção que mostre o que a turma aprendeu.';
        }
        $$('input,select', root).forEach(i => i.addEventListener('change', draw));
        S('bom').addEventListener('click', () => { const B = ['retorno', 'denovo', 'niveis', 'coletiva', 'narrativa']; E.forEach(e => { S(e[0]).checked = B.includes(e[0]); }); draw(); });
        S('copy').addEventListener('click', e => copy(promptText, e.currentTarget));
        draw();
        return () => draw();
    }

    return { init: { pedido: initPedido, bncc: initBncc, questoes: initQuestoes, rubrica: initRubrica, adaptar: initAdaptar, gamificacao: initGamificacao } };
})();
