/* Educação inclusiva e neuroeducação: simuladores e ferramentas Registro ABC, Ciclo da crise, Montador de PEI,
   Planejador DUA, Cronômetro de fluência e Sondagem e grupos. Tudo roda no navegador; os dados que o professor
   digita ficam só no localStorage deste aparelho (prefixo prof.inc.) e podem ser apagados na própria ferramenta.
   As situações do registro ABC e do ciclo da crise são fictícias, escritas para treinar o olhar. */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';

    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const cell = (lab, val, wide) => '<div' + (wide ? ' class="wide"' : '') + '><span>' + lab + '</span><b>' + val + '</b></div>';
    const P = s => '<p>' + s + '</p>';
    const ul = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
    const small = s => '<span class="pf-small">' + s + '</span>';
    const nf = (x, d) => (+x).toLocaleString('pt-BR', { maximumFractionDigits: d || 0 });
    const today = () => new Date().toISOString().slice(0, 10);
    const store = {
        get(k, d) { try { const v = JSON.parse(localStorage.getItem('prof.inc.' + k)); return v === null ? d : v; } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem('prof.inc.' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } },
        del(k) { try { localStorage.removeItem('prof.inc.' + k); } catch (e) { /* nada */ } }
    };
    function copy(text, btn) {
        const done = () => { if (!btn) return; const o = btn.innerHTML; btn.innerHTML = '<i class="fa-solid fa-check"></i> Copiado'; setTimeout(() => { btn.innerHTML = o; }, 1500); };
        const fallback = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { /* nada */ } ta.remove(); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    }
    function download(name, text, type) {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: (type || 'text/markdown') + ';charset=utf-8' })); a.download = name;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    }

    (function css() {
        if (document.getElementById('pf-lab-css')) return;
        const st = document.createElement('style'); st.id = 'pf-lab-css';
        st.textContent = [
            '.pf-stage{display:flex;flex-direction:column;gap:14px;min-height:460px;padding:18px;background:var(--well2);border:1px solid var(--line);border-radius:16px;min-width:0}',
            '.pf-stage h4{margin:0;font-family:var(--head);font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}',
            '.pf-box{padding:14px 16px;background:var(--well);border:1px solid var(--line2);border-radius:12px;font-size:.92rem;line-height:1.6;color:var(--text3);overflow-wrap:anywhere}',
            '.pf-box p{margin:.45em 0}.pf-box p:first-child{margin-top:0}.pf-box p:last-child{margin-bottom:0}.pf-box ul,.pf-box ol{margin:.4em 0;padding-left:1.3em}',
            '.pf-tw{overflow-x:auto}.pf-tw table{border-collapse:collapse;width:100%;font-size:.86rem}.pf-tw th,.pf-tw td{border:1px solid var(--line2);padding:6px 8px;text-align:left;vertical-align:top}.pf-tw th{background:rgba(148,163,184,.08);color:var(--hi)}',
            '.pf-btns{display:flex;flex-wrap:wrap;gap:8px}.pf-btns .btn{padding:8px 12px;font-size:.8rem}',
            '.pf-small{font-size:.8rem;color:var(--muted)}',
            '.pf-in,.pf-ta,.pf-sel{width:100%;padding:8px 10px;color:var(--text);background:var(--bg2);border:1px solid var(--line2);border-radius:9px;font:500 .88rem var(--sans)}',
            '.pf-ta{min-height:70px;resize:vertical;line-height:1.5}.pf-in:focus,.pf-ta:focus,.pf-sel:focus{outline:none;border-color:var(--accent)}',
            '.pf-ok{color:var(--green)}.pf-bad{color:var(--red)}.pf-warn{color:var(--amber)}',
            '.pf-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pf-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}',
            '.pf-card{padding:12px 14px;border:1px solid var(--line2);border-left:3px solid var(--c,var(--accent));border-radius:12px;background:var(--well)}',
            '.pf-card h5{margin:0 0 6px;font-family:var(--head);font-size:.95rem;color:var(--hi)}',
            '.pf-note{display:grid;grid-template-columns:1fr 160px;gap:10px;align-items:center;padding:8px 10px;border:1px solid var(--line2);border-radius:10px;background:var(--well);font-size:.88rem}',
            '.pf-note.ok{border-color:var(--green)}.pf-note.no{border-color:var(--red)}',
            '.pf-opts{display:grid;gap:8px}.pf-opt{text-align:left;padding:10px 12px;border:1px solid var(--line2);border-radius:10px;background:var(--bg2);color:var(--text);font:500 .88rem var(--sans);cursor:pointer}',
            '.pf-opt:hover{border-color:var(--accent)}.pf-opt.best{border-color:var(--green);background:rgba(52,211,153,.12)}.pf-opt.ok{border-color:var(--amber);background:rgba(251,191,36,.1)}.pf-opt.bad{border-color:var(--red);background:rgba(248,113,113,.12)}',
            '.pf-phases{display:flex;gap:4px}.pf-phases button{flex:1;padding:6px 2px;border:1px solid var(--line2);border-radius:8px;background:var(--bg2);color:var(--muted);font:700 .7rem var(--sans);cursor:pointer}',
            '.pf-phases button.on{color:var(--hi);border-color:var(--c);background:color-mix(in srgb,var(--c) 30%,transparent)}.pf-phases button.done{color:var(--hi)}',
            '.pf-wave{height:70px}',
            '.pf-chk{display:grid;gap:4px;font-size:.84rem;list-style:none;padding:0;margin:0}.pf-chk li{display:flex;gap:8px}',
            '.pf-meta{display:grid;grid-template-columns:150px 1fr 34px;gap:8px;align-items:start}.pf-meta .pf-hint{grid-column:2/4;font-size:.76rem;margin-top:-4px}',
            '.pf-x{padding:6px 9px;border:1px solid var(--line2);border-radius:8px;background:var(--bg2);color:var(--muted);cursor:pointer}',
            '.pf-sug{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.pf-sug button{padding:3px 8px;border:1px dashed var(--line2);border-radius:99px;background:none;color:var(--muted);font:600 .72rem var(--sans);cursor:pointer}.pf-sug button:hover{color:var(--hi);border-color:var(--accent)}',
            '.pf-doc{padding:18px 22px;border-radius:12px;background:#f8fafc;color:#0f172a;line-height:1.5;font-size:.9rem}',
            '.pf-doc h2{margin:0 0 4px;font-family:var(--head);font-size:1.2rem}.pf-doc h3{margin:14px 0 6px;font-family:var(--head);font-size:.98rem;color:#1e3a8a;border-bottom:1px solid #cbd5e1;padding-bottom:3px}',
            '.pf-doc table{border-collapse:collapse;width:100%;font-size:.84rem}.pf-doc th,.pf-doc td{border:1px solid #cbd5e1;padding:5px 7px;text-align:left;vertical-align:top}.pf-doc th{background:#e2e8f0}.pf-doc ul{margin:.3em 0;padding-left:1.2em}.pf-doc .vz{color:#b45309}',
            '.pf-sec{border:1px solid var(--line2);border-radius:12px;padding:12px 14px;background:var(--well)}.pf-sec>summary{cursor:pointer;font-family:var(--head);font-weight:700;color:var(--hi)}.pf-sec[open]>summary{margin-bottom:10px}.pf-sec .ctl{margin-bottom:8px}',
            '.pf-col{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.pf-col .pf-card label{display:flex;gap:7px;align-items:flex-start;font-size:.84rem;margin:5px 0;cursor:pointer}.pf-col input{accent-color:var(--accent);margin-top:3px}',
            '.pf-gauge{display:grid;gap:8px}.pf-gauge>div{display:grid;grid-template-columns:130px 1fr 34px;gap:8px;align-items:center;font-size:.84rem}.pf-gauge .b{height:14px;background:var(--bg2);border-radius:6px;overflow:hidden;border:1px solid var(--line)}.pf-gauge .b>i{display:block;height:100%;transition:width .3s}',
            '.pf-read{padding:18px 20px;border-radius:12px;background:#fffdf5;color:#0f172a;font-family:Verdana,Arial,sans-serif;font-size:1.15rem;line-height:2;user-select:none}',
            '.pf-read .w{padding:1px 2px;border-radius:4px;cursor:pointer}.pf-read .w:hover{background:#e0e7ff}.pf-read .w.err{background:#fecaca;text-decoration:line-through;text-decoration-color:#dc2626}.pf-read .w.last{outline:3px solid #16a34a}.pf-read .w.after{color:#94a3b8}',
            '.pf-timer{font:800 2.2rem var(--mono);color:var(--hi);text-align:center}.pf-timer.run{color:var(--amber)}.pf-timer.end{color:var(--red)}',
            '.pf-st input,.pf-st select{width:100%;min-width:64px;padding:5px 6px;color:var(--text);background:var(--bg2);border:1px solid var(--line2);border-radius:7px;font:500 .82rem var(--sans)}',
            '.pf-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
            '.pf-tag{display:inline-block;margin:2px 3px 2px 0;padding:2px 8px;border-radius:99px;background:rgba(148,163,184,.15);font:700 .76rem var(--mono);color:var(--text)}',
            '.lab-panel .readout .wide b{font-family:var(--sans);font-size:.88rem;font-weight:600;line-height:1.45}',
            '@media (max-width:1100px){.lab-panel .lab-grid>.lab-side{order:-1}.pf-stage{min-height:0}}',
            '@media (max-width:700px){.pf-row,.pf-row3,.pf-col,.pf-groups{grid-template-columns:1fr}.pf-note{grid-template-columns:1fr}.pf-meta{grid-template-columns:1fr}.pf-meta .pf-hint{grid-column:1}}',
            '@media (max-width:560px){.pf-stage{padding:12px;min-height:0}.pf-gauge>div{grid-template-columns:100px 1fr 34px}.pf-phases button{font-size:.6rem}}',
            '@media print{.topbar,.lab-tabs,.lab-side,.lab-under,.pf-noprint,.foot{display:none!important}.pf-doc{background:#fff}}'
        ].join('\n');
        document.head.appendChild(st);
    })();

    /* =====================================================================
       1. REGISTRO ABC
       ===================================================================== */
    function initAbc(root) {
        const CAT = [['A', 'A · antes'], ['B', 'B · comportamento'], ['C', 'C · depois'], ['R', 'rótulo (não é registro)']];
        const FUN = [['fuga', 'fugir ou evitar'], ['atencao', 'obter atenção'], ['obter', 'obter algo'], ['sensorial', 'sensorial']];
        const SC = [
            { t: '3º ano · aula de Língua Portuguesa', items: [['A professora pediu para copiar o texto do quadro no caderno.', 'A'], ['Rasgou a folha e jogou no chão.', 'B'], ['Foi levado para a coordenação.', 'C'], ['Não fez a cópia naquele dia.', 'C'], ['Ele é preguiçoso e não gosta de estudar.', 'R']], f: 'fuga',
              why: 'Nos registros da semana, o comportamento aparece quando começa a cópia, e a consequência o tira dela. Sair da sala deu a ele exatamente o que buscava.',
              plan: ['entregar o texto impresso e pedir que grife as palavras-chave, em vez de copiar tudo', 'dividir a cópia em partes curtas, com checklist', 'ensinar a pedir ajuda ou pausa com um cartão', 'investigar com a equipe se há dificuldade de escrita ou de visão'] },
            { t: '5º ano · atividade em grupos', items: [['A professora estava atendendo um grupo no fundo da sala.', 'A'], ['Fez barulhos com a boca e imitou um animal.', 'B'], ['A turma riu e a professora chamou a atenção dele em voz alta.', 'C'], ['Ele parou por dois minutos e recomeçou.', 'C'], ['Ele só quer aparecer.', 'R']], f: 'atencao',
              why: 'O comportamento acontece quando a atenção do adulto está em outro lugar, e a consequência traz a atenção de todos: risos da turma e a professora falando com ele.',
              plan: ['dar atenção planejada quando ele trabalha bem (passar pela mesa, elogio descritivo)', 'dar a ele um papel de destaque positivo (ajudante, cronometrista do grupo)', 'combinar um sinal discreto para quando precisar da professora', 'evitar a bronca em público, que dá a plateia que ele busca'] },
            { t: 'Educação infantil · 4 anos · parque', items: [['Hora do parque, com muitas crianças gritando e o sinal tocando.', 'A'], ['Tapou os ouvidos, se agachou e começou a balançar o corpo.', 'B'], ['A auxiliar o levou para a sala, mais silenciosa.', 'C'], ['Em cinco minutos, ele se acalmou e brincou com blocos.', 'C'], ['Ele é antissocial.', 'R']], f: 'sensorial',
              why: 'O comportamento acontece num ambiente com muito barulho e cede quando o estímulo diminui. Ele regula uma sobrecarga sensorial; não está fugindo de uma tarefa.',
              plan: ['antecipar o parque com a rotina visual e avisar antes do sinal', 'oferecer fone abafador e um canto mais calmo no parque', 'testar um horário de parque com menos turmas', 'ensinar a pedir pausa com um cartão'] },
            { t: '1º ano · hora do jogo no tablet', items: [['Outra criança pegou o tablet que ele estava esperando.', 'A'], ['Bateu na criança e puxou o tablet.', 'B'], ['Ficou com o tablet até o fim da atividade.', 'C'], ['Ele é agressivo.', 'R']], f: 'obter',
              why: 'O comportamento aparece quando um objeto desejado é negado, e a consequência entrega o objeto. Bater "funcionou" para conseguir o tablet.',
              plan: ['ensinar e treinar a frase "posso usar quando você terminar?"', 'usar fila visual e cronômetro para a vez de cada um', 'garantir que ele receba a vez logo depois de esperar, para a espera valer a pena', 'devolver o tablet a quem estava usando e reparar com a criança atingida'] }
        ];
        let si = 0, checked = false;
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4 id="ab-t"></h4>' +
                '<div id="ab-items" style="display:grid;gap:8px"></div>' +
                '<h4>Hipótese de função</h4><div class="pf-btns" id="ab-fun">' + FUN.map(f => '<label class="btn" style="cursor:pointer"><input type="radio" name="ab-f" value="' + f[0] + '" style="margin-right:6px">' + f[1] + '</label>').join('') + '</div>' +
                '<div class="pf-box" id="ab-res" hidden></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Situação</label><select class="pf-sel" id="ab-sc">' + SC.map((s, i) => '<option value="' + i + '">' + (i + 1) + '. ' + s.t + '</option>').join('') + '</select></div>' +
                '<div class="pf-btns"><button class="btn primary" id="ab-check"><i class="fa-solid fa-list-check"></i> conferir</button><button class="btn" id="ab-reset"><i class="fa-solid fa-rotate-left"></i> recomeçar</button></div>' +
                '<div class="readout" id="ab-out"></div>' +
                '<div class="ctl"><label>As funções</label><div class="pf-box" style="font-size:.84rem">' + ul(['<b>Fugir ou evitar:</b> sair de uma tarefa ou situação.', '<b>Obter atenção:</b> do adulto ou dos colegas.', '<b>Obter algo:</b> um objeto, a vez, uma atividade.', '<b>Sensorial:</b> aliviar ou buscar uma sensação.']) + '</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Classifique cada anotação como antes (A), comportamento (B) ou depois (C). Uma delas é um rótulo, que não deveria estar no registro. Depois, escolha a hipótese de função e confira.</div>' +
              '<div class="lab-note"><strong>Na escola.</strong> Uma hipótese nasce de vários registros, não de um só, e é testada com uma mudança de estratégia. As situações aqui são fictícias. Registros reais são dados sensíveis: guarde com acesso restrito.</div>' +
            '</div>';
        const S = k => $('#ab-' + k, root);
        const order = [];
        function build() {
            const sc = SC[si]; checked = false;
            order.length = 0; sc.items.forEach((_, i) => order.push(i));
            for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
            S('t').textContent = sc.t;
            S('items').innerHTML = order.map(i => '<div class="pf-note" data-i="' + i + '"><span>' + esc(sc.items[i][0]) + '</span><select class="pf-sel"><option value="">classificar...</option>' + CAT.map(c => '<option value="' + c[0] + '">' + c[1] + '</option>').join('') + '</select></div>').join('');
            $$('input[name="ab-f"]', root).forEach(r => { r.checked = false; });
            S('res').hidden = true;
        }
        function draw() {
            const sc = SC[si];
            let ok = 0, tot = sc.items.length, done = 0;
            $$('#ab-items .pf-note', root).forEach(n => {
                const i = +n.dataset.i, v = $('select', n).value;
                if (v) done++;
                n.classList.remove('ok', 'no');
                if (checked) { if (v === sc.items[i][1]) { ok++; n.classList.add('ok'); } else n.classList.add('no'); }
            });
            const fsel = (root.querySelector('input[name="ab-f"]:checked') || {}).value;
            if (checked) {
                const fOk = fsel === sc.f;
                S('res').hidden = false;
                S('res').innerHTML = P((fOk ? '<b class="pf-ok"><i class="fa-solid fa-circle-check"></i> Hipótese coerente com o registro.</b> ' : '<b class="pf-warn"><i class="fa-solid fa-circle-info"></i> A hipótese mais provável é: ' + FUN.find(f => f[0] === sc.f)[1] + '.</b> ') + esc(sc.why)) +
                    P('<b>O que testar:</b>') + ul(sc.plan.map(esc)) +
                    P(small('O rótulo (' + esc(sc.items.find(x => x[1] === 'R')[0]) + ') não entra no registro: ele julga a pessoa e não ajuda a agir.'));
                S('out').innerHTML = cell('Classificações certas', ok + ' de ' + tot) + cell('Função', fOk ? '<span class="pf-ok">certa</span>' : '<span class="pf-warn">reveja</span>') +
                    cell('Leitura', ok === tot && fOk ? 'registro limpo e hipótese coerente' : 'os contornos vermelhos mostram as anotações a rever', true);
            } else S('out').innerHTML = cell('Classificadas', done + ' de ' + tot) + cell('Função', fsel ? FUN.find(f => f[0] === fsel)[1] : '—') + cell('Dica', 'procure o que veio logo antes e o que o comportamento "conseguiu" logo depois', true);
        }
        S('items').addEventListener('change', () => { if (!checked) draw(); });
        S('fun').addEventListener('change', () => { if (!checked) draw(); });
        S('sc').addEventListener('change', e => { si = +e.target.value; build(); draw(); });
        S('check').addEventListener('click', () => { checked = true; draw(); });
        S('reset').addEventListener('click', () => { build(); draw(); });
        build(); draw();
        return () => draw();
    }

    /* =====================================================================
       2. O CICLO DA CRISE
       ===================================================================== */
    function initCrise(root) {
        const PH = [['Calma', 'var(--green)', 10], ['Gatilho', 'var(--lime)', 30], ['Agitação', 'var(--amber)', 50], ['Aceleração', 'var(--orange)', 72], ['Pico', 'var(--red)', 95], ['Desaceleração', 'var(--violet)', 55], ['Recuperação', 'var(--sky)', 20]];
        /* opções: [texto, nota 2=melhor 1=aceitável 0=prejudica, retorno] */
        const SC = {
            fund: { n: 'Lucas, 8 anos, 3º ano', fases: [
                { s: 'Lucas chega bem, cumprimenta e organiza o material. A rotina do dia está no quadro.', o: [['Elogiar de forma descritiva e, num momento calmo, treinar com ele o cartão de pausa', 2, 'Ensinar estratégias na calma é o que permite usá-las depois.'], ['Não fazer nada de especial: está tudo bem', 1, 'Funciona hoje, mas a calma é o melhor momento para ensinar estratégias de regulação.'], ['Avisar na frente da turma que hoje ele "vai se comportar"', 0, 'Expõe o aluno e cria expectativa negativa logo no começo.']] },
                { s: 'A professora anuncia que a aula de Educação Física foi cancelada e que haverá uma prova surpresa de Matemática.', o: [['Antecipar com calma o que muda e oferecer uma escolha: começar pela questão que ele quiser', 2, 'Previsibilidade e escolha reduzem a sensação de perda de controle.'], ['Dar a prova sem explicação', 0, 'Mudança sem aviso e sem escolha é um gatilho comum.'], ['Dizer que reclamar não adianta', 0, 'Minimizar a frustração tende a aumentá-la.']] },
                { s: 'Lucas fica inquieto, aperta o lápis com força, olha fixo para a folha e para de escrever.', o: [['Aproximar com calma e oferecer, em voz baixa, uma pausa ou um copo de água', 2, 'Agir na agitação muitas vezes evita a escalada.'], ['Cobrar: "vamos, a prova não vai se fazer sozinha"', 0, 'Aumentar a exigência agora acelera a crise.'], ['Fingir que não viu', 1, 'Às vezes ele se reorganiza sozinho, mas perde-se a chance de ajudar cedo.']] },
                { s: 'Lucas diz que a prova é "idiota", empurra a carteira e se recusa a continuar, falando cada vez mais alto.', o: [['Falar pouco e baixo, dar espaço e lembrar a escolha: "pode ir ao canto da calma e voltar depois"', 2, 'Sem plateia e sem disputa, a escalada tende a perder força.'], ['Discutir: "idiota é a sua atitude"', 0, 'Entrar em disputa de poder alimenta a crise.'], ['Ameaçar: "mais uma e você vai para a direção"', 0, 'Ameaças no auge da agitação costumam precipitar o pico.']] },
                { s: 'Lucas grita, chora e derruba o material da mesa. Alguns colegas se assustam.', o: [['Garantir a segurança: afastar os colegas e objetos, ficar por perto em silêncio e chamar apoio', 2, 'No pico, a prioridade é a segurança. Palavras não chegam.'], ['Explicar as regras da escola', 0, 'O cérebro em crise não processa argumentos.'], ['Segurar os braços dele para ele parar', 0, 'Contenção física só em risco iminente e conforme o protocolo da escola; costuma piorar.']] },
                { s: 'Lucas para de gritar, senta no chão, parece cansado e confuso.', o: [['Oferecer água e espaço, com uma tarefa simples (ajudar a recolher o material)', 2, 'Tarefa simples ajuda a voltar sem exigir conversa.'], ['Aproveitar para dar o sermão', 0, 'Pode reacender a crise.'], ['Exigir que termine a prova agora', 0, 'Exigência alta na desaceleração costuma reiniciar o ciclo.']] },
                { s: 'Lucas volta à rotina, envergonhado. No dia seguinte, está tranquilo.', o: [['Acolher hoje; no dia seguinte, conversar sobre o que aconteceu, registrar e combinar o plano de apoio com a família', 2, 'A conversa na calma permite aprender com o episódio.'], ['Não falar mais no assunto', 1, 'Evita constrangimento, mas perde-se a chance de aprender e prevenir.'], ['Contar o episódio para a turma, como exemplo', 0, 'Expõe o aluno e prejudica a relação.']] }
            ] },
            inf: { n: 'Bia, 4 anos, educação infantil', fases: [
                { s: 'Bia brinca de massinha, tranquila. A rotina visual mostra: massinha, lanche, parque.', o: [['Brincar de "termômetro das emoções" e treinar a respiração do balão', 2, 'Estratégias se aprendem na calma, brincando.'], ['Não fazer nada de especial', 1, 'Está tudo bem, mas é a melhor hora para ensinar.'], ['Avisar que, se chorar hoje, fica sem parque', 0, 'Ameaça antecipada gera ansiedade.']] },
                { s: 'A professora avisa que a massinha acabou e é hora do lanche, mas Bia ainda não terminou o bolo de massinha.', o: [['Avisar antes ("mais dois minutos"), mostrar a rotina e guardar o bolo num potinho para depois', 2, 'Aviso prévio e "guardar para depois" tornam a transição possível.'], ['Recolher a massinha de repente', 0, 'Interrupção brusca é gatilho comum na infância.'], ['Deixar ficar com a massinha no lanche', 1, 'Evita o conflito agora, mas não ensina a transição.']] },
                { s: 'Bia faz bico, aperta a massinha contra o peito e diz "não!".', o: [['Abaixar na altura dela e nomear: "você está triste porque queria terminar o bolo"', 2, 'Nomear a emoção ajuda a criança a se regular.'], ['Dizer "não precisa chorar por isso"', 0, 'Minimizar o sentimento não ajuda a regular.'], ['Puxar a massinha', 0, 'Força escala a crise.']] },
                { s: 'Bia joga a massinha no chão, chora alto e esperneia.', o: [['Ficar por perto, falar pouco e com voz baixa, oferecendo colo ou o cantinho da calma', 2, 'Co-regulação: o adulto calmo empresta a calma.'], ['Mandar para o "cantinho do pensamento" sozinha', 0, 'Sozinha e como castigo, a criança pequena não consegue se regular.'], ['Rir ou filmar', 0, 'Humilha e quebra a confiança.']] },
                { s: 'Bia se joga no chão, grita e bate a cabeça de leve no chão.', o: [['Proteger: colocar uma almofada, afastar objetos e colegas, ficar perto em silêncio e chamar apoio', 2, 'Segurança primeiro. Avise a família depois.'], ['Explicar que bater a cabeça faz mal', 0, 'Não é hora de explicar.'], ['Deixar sozinha até parar', 0, 'Há risco físico: um adulto precisa ficar perto.']] },
                { s: 'Bia para de chorar, soluça e pede colo.', o: [['Acolher no colo, oferecer água e voltar devagar para a rotina', 2, 'Reconectar sem sermão.'], ['Dizer "viu o que acontece quando você faz birra?"', 0, 'Culpa não ensina regulação.'], ['Mandar direto para o lanche sem acolher', 1, 'Volta à rotina, mas sem reconexão.']] },
                { s: 'Bia lancha e brinca no parque normalmente.', o: [['Mais tarde, contar uma história curta sobre "quando a gente fica triste" e registrar o episódio para conversar com a família', 2, 'A história ajuda a nomear; o registro ajuda a prevenir.'], ['Esquecer o assunto', 1, 'Tudo bem hoje, mas perde-se a chance de prevenir.'], ['Contar às outras famílias', 0, 'Exposição indevida.']] }
            ] }
        };
        let sc = 'fund', ph = 0, ans = {};
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<svg class="pf-wave" id="cr-wave" viewBox="0 0 700 70" preserveAspectRatio="none"></svg>' +
                '<div class="pf-phases" id="cr-ph">' + PH.map((p, i) => '<button type="button" data-i="' + i + '" style="--c:' + p[1] + '">' + (i + 1) + '. ' + p[0] + '</button>').join('') + '</div>' +
                '<div class="pf-card" id="cr-card"></div>' +
                '<div class="pf-opts" id="cr-opts"></div>' +
                '<div class="pf-box" id="cr-fb" hidden></div>' +
                '<div class="pf-btns"><button class="btn" id="cr-prev"><i class="fa-solid fa-arrow-left"></i> fase anterior</button><button class="btn primary" id="cr-next">próxima fase <i class="fa-solid fa-arrow-right"></i></button></div>' +
                '<div id="cr-plan" hidden><h4>Rascunho do plano de apoio</h4><div class="pf-box" id="cr-plantxt"></div><div class="pf-btns" style="margin-top:8px"><button class="btn" id="cr-copy"><i class="fa-regular fa-copy"></i> copiar o rascunho</button></div></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Situação</label><select class="pf-sel" id="cr-sc"><option value="fund">Lucas, 8 anos, 3º ano</option><option value="inf">Bia, 4 anos, educação infantil</option></select></div>' +
                '<div class="readout" id="cr-out"></div>' +
                '<div class="ctl"><label>Lembrete</label><div class="pf-box" style="font-size:.84rem">' + ul(['Em risco físico ou problema de saúde, chame ajuda imediatamente.', 'No pico: segurança, presença calma, poucas palavras.', 'A conversa sobre o que houve fica para depois.']) + '</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Percorra as sete fases. Em cada uma, leia o que está acontecendo e escolha o que fazer. O retorno mostra o efeito provável. No fim, as melhores escolhas viram o rascunho de um plano de apoio.</div>' +
              '<div class="lab-note"><strong>Importante.</strong> As situações são fictícias e simplificadas. Cada criança é única: o plano de apoio real é feito pela equipe, com a família, a partir de registros. Siga o protocolo da sua escola.</div>' +
            '</div>';
        const S = k => $('#cr-' + k, root);
        function wave() {
            const W = 700, pts = PH.map((p, i) => [40 + i * (W - 80) / 6, 66 - p[2] * 0.6]);
            let d = 'M' + pts[0][0] + ',' + pts[0][1];
            for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ' C' + mx + ',' + y0 + ' ' + mx + ',' + y1 + ' ' + x1 + ',' + y1; }
            S('wave').innerHTML = '<path d="' + d + '" fill="none" stroke="rgba(148,163,184,.5)" stroke-width="3"/>' + pts.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === ph ? 9 : 5) + '" fill="' + PH[i][1] + '" stroke="#0c1220" stroke-width="2"/>').join('');
        }
        function draw() {
            const F = SC[sc].fases[ph], a = ans[sc + ph];
            wave();
            $$('#cr-ph button', root).forEach((b, i) => { b.classList.toggle('on', i === ph); b.classList.toggle('done', ans[sc + i] !== undefined); });
            S('card').style.setProperty('--c', PH[ph][1]);
            S('card').innerHTML = '<h5>Fase ' + (ph + 1) + ' · ' + PH[ph][0] + '</h5><p style="margin:0;color:var(--text3)">' + esc(F.s) + '</p>';
            const idx = [0, 1, 2].sort((x, y) => ((x * 7 + ph * 3) % 5) - ((y * 7 + ph * 3) % 5));
            S('opts').innerHTML = idx.map(i => '<button type="button" class="pf-opt' + (a === i ? ' ' + ['bad', 'ok', 'best'][F.o[i][1]] : '') + '" data-i="' + i + '">' + esc(F.o[i][0]) + '</button>').join('');
            S('fb').hidden = a === undefined;
            if (a !== undefined) { const o = F.o[a], b = F.o.find(x => x[1] === 2); S('fb').innerHTML = P(['<b class="pf-bad">Tende a piorar.</b> ', '<b class="pf-warn">Aceitável.</b> ', '<b class="pf-ok">Boa escolha.</b> '][o[1]] + esc(o[2])) + (o[1] < 2 ? P(small('Melhor opção: ' + esc(b[0]) + '.')) : ''); }
            S('prev').disabled = ph === 0; S('next').disabled = ph === PH.length - 1;
            const n = SC[sc].fases.filter((_, i) => ans[sc + i] !== undefined).length, best = SC[sc].fases.filter((f, i) => ans[sc + i] !== undefined && f.o[ans[sc + i]][1] === 2).length;
            S('out').innerHTML = cell('Fases respondidas', n + ' de 7') + cell('Melhores escolhas', best + ' de ' + n) + cell('Fase atual', PH[ph][0] + ' · ' + (ph <= 1 ? 'prevenir' : ph <= 3 ? 'desescalar' : ph === 4 ? 'segurança' : 'reconectar'), true);
            const done = n === 7;
            S('plan').hidden = !done;
            if (done) S('plantxt').innerHTML = esc(planText()).replace(/\n/g, '<br>');
        }
        function planText() {
            const f = SC[sc].fases, bestOf = i => f[i].o.find(x => x[1] === 2)[0], worstOf = i => f[i].o.filter(x => x[1] === 0).map(x => x[0].toLowerCase());
            return 'Plano de apoio (rascunho) · ' + SC[sc].n + '\n' +
                'Gatilhos observados: ' + f[1].s + '\n' +
                'Sinais de alerta: ' + f[2].s + '\n' +
                'O que ajuda:\n- na calma: ' + bestOf(0).toLowerCase() + '\n- no gatilho: ' + bestOf(1).toLowerCase() + '\n- na agitação: ' + bestOf(2).toLowerCase() + '\n- na aceleração: ' + bestOf(3).toLowerCase() + '\n- no pico: ' + bestOf(4).toLowerCase() + '\n- depois: ' + bestOf(5).toLowerCase() + '; ' + bestOf(6).toLowerCase() + '\n' +
                'O que piora: ' + [2, 3, 4].map(worstOf).flat().slice(0, 4).join('; ') + '\n' +
                'Quem chamar: [coordenação / professor de AEE]\nRevisar com a família em: [data]';
        }
        S('opts').addEventListener('click', e => { const b = e.target.closest('.pf-opt'); if (!b) return; ans[sc + ph] = +b.dataset.i; draw(); });
        S('ph').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ph = +b.dataset.i; draw(); });
        S('prev').addEventListener('click', () => { if (ph > 0) { ph--; draw(); } });
        S('next').addEventListener('click', () => { if (ph < 6) { ph++; draw(); } });
        S('sc').addEventListener('change', e => { sc = e.target.value; ph = 0; draw(); });
        S('copy').addEventListener('click', e => copy(planText(), e.currentTarget));
        draw();
        return () => draw();
    }

    /* =====================================================================
       3. MONTADOR DE PEI
       ===================================================================== */
    function initPei(root) {
        const AREAS = ['Leitura e escrita', 'Matemática', 'Comunicação', 'Autonomia', 'Convivência', 'Outra'];
        const VAGO = /\b(melhorar|desenvolver|compreender|aprender|conhecer|ter mais|ser mais|participar mais|evoluir|progredir|estimular|trabalhar|potencializar|adquirir)\b/i;
        const COND = /\b(com |usando|utilizando|sem ajuda|com apoio|quando|durante|em situaç|a partir de|diante de|no |na |nas |nos )/i;
        const CRIT = /(\d+\s*(de|em)\s*\d+|\d+\s*%|\d+\s*(vezes|acertos|erros|palavras|minutos|frases|tentativas|atividades|dias|aulas|contribuiç)|pelo menos|no mínimo|até \d+ erros)/i;
        const PRAZO = /\b(até|ao fim|ao final|durante o|em \d+ semanas|no bimestre|no trimestre|no semestre|janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|\d{1,2}\/\d{1,2})/i;
        const SUG = {
            cur: ['priorizar os objetivos essenciais do bimestre', 'mesmo conteúdo com menor quantidade de itens', 'conteúdo com outra profundidade, conforme o estudo de caso'],
            did: ['texto impresso ampliado (fonte 18)', 'palavras-chave em negrito', 'instruções em passos numerados', 'apoio visual (imagens e esquemas)', 'material concreto', 'comunicação alternativa (prancha de símbolos)', 'tutoria de um colega', 'rotina visual da aula', 'pausas programadas'],
            ava: ['tempo maior', 'ledor', 'escriba', 'prova em partes', 'resposta oral', 'sala com menos estímulos', 'enunciados curtos e literais', 'até 5 questões por página']
        };
        const EMPTY = { est: '', ano: '', ini: '', fim: '', resp: '', dataEc: '', pot: '', int: '', bar: '', apo: '', metas: [{ a: AREAS[0], t: '' }], aee: '', cur: '', did: '', ava: '', aco: '', freq: 'semanal', quem: '', dev: [{ d: '', t: '' }] };
        const EX = { est: 'M. S.', ano: '3º ano B', ini: '2027-02-08', fim: '2027-12-15', resp: 'Profa. regente: Ana; AEE: Carlos; Coordenação: Júlia', dataEc: '2027-02-20',
            pot: 'Memória visual muito boa; gosta de desenhar e de animais; ajuda os colegas; entende bem histórias contadas.', int: 'Dinossauros, desenho, jogos de encaixe.',
            bar: 'Atividades só com texto escrito longo; cópia do quadro; instruções faladas com vários passos de uma vez; barulho intenso no refeitório.', apo: 'Rotina visual; instruções uma de cada vez; sentar perto da professora; pausas curtas.',
            metas: [{ a: 'Leitura e escrita', t: 'Ler em voz alta um texto de 40 palavras com até 3 erros, usando régua de leitura, em 4 de 5 tentativas, até o fim do 1º bimestre.' }, { a: 'Autonomia', t: 'Organizar o material na mochila usando o checklist ilustrado, sem ajuda, em 4 de 5 dias, até abril.' }, { a: 'Convivência', t: 'Melhorar o comportamento no recreio.' }],
            aee: 'No AEE (terças e quintas, contraturno): consciência fonológica e leitura de palavras com o vocabulário do projeto de Ciências da sala comum; treino do checklist da mochila. Professora regente e AEE trocam o material da semana às sextas.',
            cur: 'Priorizar os objetivos essenciais de leitura e escrita do bimestre.', did: 'Texto impresso ampliado (fonte 18), palavras-chave em negrito, instruções em passos numerados, rotina visual, pausas programadas.', ava: 'Tempo maior, ledor, prova em partes, resposta oral nas questões de compreensão.',
            aco: 'Ficha semanal por meta (tentativas, acertos, apoio usado); leitura cronometrada a cada 2 semanas.', freq: 'semanal', quem: 'Leitura: professora regente; mochila: professor de AEE; recreio: coordenação.',
            dev: [{ d: '2027-03-10', t: 'Apresentação do PEI à família; combinado o checklist da mochila também em casa.' }, { d: '2027-05-05', t: '' }] };
        let D = store.get('pei', null) || JSON.parse(JSON.stringify(EMPTY));
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<details class="pf-sec" open><summary>1. Identificação</summary>' +
                  '<div class="pf-row"><div class="ctl"><label>Estudante (iniciais ou como a rede orienta)</label><input class="pf-in" data-k="est"></div><div class="ctl"><label>Ano e turma</label><input class="pf-in" data-k="ano"></div></div>' +
                  '<div class="pf-row3"><div class="ctl"><label>Vigência: início</label><input class="pf-in" type="date" data-k="ini"></div><div class="ctl"><label>Vigência: fim</label><input class="pf-in" type="date" data-k="fim"></div><div class="ctl"><label>Data do estudo de caso</label><input class="pf-in" type="date" data-k="dataEc"></div></div>' +
                  '<div class="ctl"><label>Responsáveis</label><input class="pf-in" data-k="resp" placeholder="professor regente, AEE, coordenação"></div></details>' +
                '<details class="pf-sec" open><summary>2. Resumo do estudo de caso</summary>' +
                  '<div class="pf-row"><div class="ctl"><label>Potencialidades</label><textarea class="pf-ta" data-k="pot"></textarea></div><div class="ctl"><label>Interesses</label><textarea class="pf-ta" data-k="int"></textarea></div></div>' +
                  '<div class="pf-row"><div class="ctl"><label>Barreiras observadas</label><textarea class="pf-ta" data-k="bar"></textarea></div><div class="ctl"><label>Apoios que já funcionam</label><textarea class="pf-ta" data-k="apo"></textarea></div></div></details>' +
                '<details class="pf-sec" open><summary>3. Metas do período</summary><div id="pe-metas" style="display:grid;gap:10px"></div><div class="pf-btns" style="margin-top:8px"><button class="btn" id="pe-addm"><i class="fa-solid fa-plus"></i> meta</button></div></details>' +
                '<details class="pf-sec"><summary>4. Atividades do AEE articuladas com a sala comum (item I)</summary><textarea class="pf-ta" data-k="aee" placeholder="O que se faz no AEE, quando, e como conversa com a sala comum"></textarea></details>' +
                '<details class="pf-sec"><summary>5. Medidas de acessibilidade (item II)</summary>' +
                  ['cur', 'did', 'ava'].map(k => '<div class="ctl"><label>' + { cur: 'Curricular', did: 'Didático-pedagógica', ava: 'Avaliativa' }[k] + '</label><textarea class="pf-ta" data-k="' + k + '"></textarea><div class="pf-sug" data-s="' + k + '">' + SUG[k].map(s => '<button type="button">+ ' + esc(s) + '</button>').join('') + '</div></div>').join('') + '</details>' +
                '<details class="pf-sec"><summary>6. Acompanhamento e monitoramento (item III)</summary>' +
                  '<div class="ctl"><label>O que registrar</label><textarea class="pf-ta" data-k="aco"></textarea></div>' +
                  '<div class="pf-row"><div class="ctl"><label>Frequência</label><select class="pf-sel" data-k="freq"><option value="semanal">semanal</option><option value="quinzenal">quinzenal</option><option value="mensal">mensal</option></select></div><div class="ctl"><label>Quem registra cada meta</label><input class="pf-in" data-k="quem"></div></div></details>' +
                '<details class="pf-sec"><summary>7. Devolutivas às famílias (item IV)</summary><div id="pe-dev" style="display:grid;gap:8px"></div><div class="pf-btns" style="margin-top:8px"><button class="btn" id="pe-addd"><i class="fa-solid fa-plus"></i> devolutiva</button></div></details>' +
                '<h4>Documento</h4><div class="pf-doc" id="pe-doc"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Conteúdo mínimo (Portaria MEC 421/2026, art. 11)</label><ul class="pf-chk" id="pe-chk"></ul></div>' +
                '<div class="readout" id="pe-out"></div>' +
                '<div class="pf-btns pf-noprint"><button class="btn" id="pe-copy"><i class="fa-regular fa-copy"></i> copiar</button><button class="btn" id="pe-down"><i class="fa-solid fa-download"></i> baixar .md</button><button class="btn" id="pe-ficha"><i class="fa-solid fa-table"></i> ficha de acompanhamento</button></div>' +
                '<div class="pf-btns pf-noprint"><button class="btn" id="pe-ex"><i class="fa-solid fa-flask"></i> exemplo fictício</button><button class="btn" id="pe-clear"><i class="fa-solid fa-trash"></i> apagar tudo</button></div>' +
                '<p class="pf-small">Os dados ficam só neste navegador. Em computador compartilhado, apague ao terminar.</p>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Preencha os blocos em tópicos curtos. A lista ao lado mostra os itens do conteúdo mínimo que ainda faltam. Metas sem condição, critério ou prazo aparecem destacadas, com o que falta. Clique em "exemplo fictício" para ver um PEI preenchido.</div>' +
              '<div class="lab-note"><strong>Antes de usar.</strong> Siga o modelo e as orientações da sua rede, quando houver. O PEI nasce do estudo de caso, é feito em articulação entre o professor regente, o AEE e a família, e deve ser revisado pelo menos uma vez por ano.</div>' +
            '</div>';
        const S = k => $('#pe-' + k, root);
        function metaCheck(t) {
            const s = t.trim(); if (!s) return null;
            const miss = [];
            if (VAGO.test(s) && !CRIT.test(s)) miss.push('verbo observável');
            if (!COND.test(s)) miss.push('condição');
            if (!CRIT.test(s)) miss.push('critério');
            if (!PRAZO.test(s)) miss.push('prazo');
            return miss;
        }
        function metasHtml() {
            S('metas').innerHTML = D.metas.map((m, i) => {
                const c = metaCheck(m.t);
                return '<div class="pf-meta"><select class="pf-sel" data-m="' + i + '" data-f="a">' + AREAS.map(a => '<option' + (a === m.a ? ' selected' : '') + '>' + a + '</option>').join('') + '</select>' +
                    '<textarea class="pf-ta" style="min-height:52px" data-m="' + i + '" data-f="t" placeholder="O que vai fazer, em que condição, com que critério, até quando">' + esc(m.t) + '</textarea>' +
                    '<button type="button" class="pf-x" data-delm="' + i + '" title="remover"><i class="fa-solid fa-xmark"></i></button>' +
                    '<div class="pf-hint" data-hint="' + i + '">' + hint(c) + '</div></div>';
            }).join('');
        }
        const hint = c => c === null ? small('Ex.: Ler em voz alta um texto de 40 palavras com até 3 erros, usando régua de leitura, em 4 de 5 tentativas, até o fim do bimestre.') : c.length ? '<span class="pf-warn">Falta: ' + c.join(', ') + '.</span>' : '<span class="pf-ok">Meta observável.</span>';
        function devHtml() {
            S('dev').innerHTML = D.dev.map((d, i) => '<div class="pf-meta" style="grid-template-columns:150px 1fr 34px"><input class="pf-in" type="date" data-d="' + i + '" data-f="d" value="' + esc(d.d) + '"><input class="pf-in" data-d="' + i + '" data-f="t" value="' + esc(d.t) + '" placeholder="o que foi conversado e combinado"><button type="button" class="pf-x" data-deld="' + i + '"><i class="fa-solid fa-xmark"></i></button></div>').join('');
        }
        function fill() {
            $$('[data-k]', root).forEach(el => { el.value = D[el.dataset.k] || (el.tagName === 'SELECT' ? 'semanal' : ''); });
            metasHtml(); devHtml(); draw();
        }
        const dt = s => s ? s.split('-').reverse().join('/') : '';
        const lines = s => String(s || '').split(/\n|;\s*/).map(x => x.trim()).filter(Boolean);
        function md() {
            const m = D.metas.filter(x => x.t.trim());
            return '# Plano Educacional Individualizado (PEI)\n\n' +
                '**Estudante:** ' + (D.est || '[ ]') + '  \n**Ano e turma:** ' + (D.ano || '[ ]') + '  \n**Vigência:** ' + (dt(D.ini) || '[ ]') + ' a ' + (dt(D.fim) || '[ ]') + '  \n**Estudo de caso realizado em:** ' + (dt(D.dataEc) || '[ ]') + '  \n**Responsáveis:** ' + (D.resp || '[ ]') + '\n\n' +
                '## 1. Resumo do estudo de caso\n\n**Potencialidades:** ' + (D.pot || '[ ]') + '\n\n**Interesses:** ' + (D.int || '[ ]') + '\n\n**Barreiras observadas:** ' + (D.bar || '[ ]') + '\n\n**Apoios que já funcionam:** ' + (D.apo || '[ ]') + '\n\n' +
                '## 2. Metas do período\n\n' + (m.length ? m.map((x, i) => (i + 1) + '. **' + x.a + ':** ' + x.t).join('\n') : '[ ]') + '\n\n' +
                '## 3. Atividades no AEE articuladas com a sala comum\n\n' + (D.aee || '[ ]') + '\n\n' +
                '## 4. Medidas de acessibilidade\n\n**Curricular:** ' + (D.cur || '[ ]') + '\n\n**Didático-pedagógica:** ' + (D.did || '[ ]') + '\n\n**Avaliativa:** ' + (D.ava || '[ ]') + '\n\n' +
                '## 5. Acompanhamento e monitoramento\n\n**O que registrar:** ' + (D.aco || '[ ]') + '\n\n**Frequência:** ' + D.freq + '\n\n**Quem registra:** ' + (D.quem || '[ ]') + '\n\n' +
                '## 6. Devolutivas às famílias\n\n| Data | Registro |\n|---|---|\n' + (D.dev.filter(x => x.d || x.t).map(x => '| ' + (dt(x.d) || '') + ' | ' + (x.t || 'prevista').replace(/\|/g, '/') + ' |').join('\n') || '| | |') + '\n\n' +
                '_Revisão: pelo menos uma vez por ano, com atualização contínua a partir do acompanhamento._\n';
        }
        function ficha() {
            const m = D.metas.filter(x => x.t.trim());
            let s = '# Ficha de acompanhamento do PEI · ' + (D.est || '') + '\n\nFrequência: ' + D.freq + '\n\n';
            m.forEach((x, i) => { s += '## Meta ' + (i + 1) + ' (' + x.a + ')\n\n' + x.t + '\n\n| Semana | Tentativas | Conseguiu | Apoio usado | Observação |\n|---|---|---|---|---|\n' + [1, 2, 3, 4, 5, 6, 7, 8].map(w => '| ' + w + ' | | | | |').join('\n') + '\n\n'; });
            return s + 'Decisão a cada 4 semanas: avançando (manter e retirar apoio aos poucos) · estagnado (mudar estratégia) · meta atingida (nova meta) · regredindo (investigar e conversar com a família).\n';
        }
        function draw() {
            const m = D.metas.filter(x => x.t.trim()), checks = m.map(x => metaCheck(x.t)), obs = checks.filter(c => c && !c.length).length;
            const C = [
                ['I · Atividades do AEE articuladas com o regente', D.aee.trim().length > 15],
                ['II · Medidas de acessibilidade', (D.cur + D.did + D.ava).trim().length > 15],
                ['III · Acompanhamento e monitoramento', D.aco.trim().length > 10],
                ['IV · Registro das devolutivas às famílias', D.dev.some(x => x.d && x.t.trim())]
            ];
            const X = [['Resumo do estudo de caso', (D.pot + D.bar).trim().length > 10], ['Metas observáveis', m.length > 0 && obs === m.length], ['Vigência', !!(D.ini && D.fim)]];
            const li = c => '<li><i class="fa-solid ' + (c[1] ? 'fa-circle-check pf-ok' : 'fa-circle pf-bad') + '"></i><span>' + c[0] + '</span></li>';
            S('chk').innerHTML = C.map(li).join('') + '<li style="margin-top:6px" class="pf-small">Recomendados</li>' + X.map(li).join('');
            const okC = C.filter(c => c[1]).length;
            S('out').innerHTML = cell('Conteúdo mínimo', okC + ' de 4') + cell('Metas observáveis', obs + ' de ' + m.length) +
                cell('Situação', okC === 4 && obs === m.length && m.length ? '<span class="pf-ok">completo para revisão da equipe</span>' : 'complete os itens marcados em vermelho' + (m.length && obs < m.length ? ' e reescreva as metas destacadas' : ''), true);
            S('doc').innerHTML = renderMd(md());
            $$('[data-hint]', root).forEach(h => { const i = +h.dataset.hint; h.innerHTML = hint(metaCheck(D.metas[i].t)); });
            store.set('pei', D);
        }
        function renderMd(s) {
            const out = []; let inT = false, inL = false;
            const inl = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_(.+?)_/g, '<i>$1</i>').replace(/\[ \]/g, '<span class="vz">[preencher]</span>');
            s.split('\n').forEach(l => {
                if (/^\|/.test(l)) { if (/^\|---/.test(l)) return; const c = l.split('|').slice(1, -1).map(x => x.trim()); if (!inT) { out.push('<table><tr>' + c.map(x => '<th>' + inl(x) + '</th>').join('') + '</tr>'); inT = true; } else out.push('<tr>' + c.map(x => '<td>' + inl(x) + '</td>').join('') + '</tr>'); return; }
                if (inT) { out.push('</table>'); inT = false; }
                if (/^\d+\. /.test(l)) { if (!inL) { out.push('<ol>'); inL = true; } out.push('<li>' + inl(l.replace(/^\d+\. /, '')) + '</li>'); return; }
                if (inL) { out.push('</ol>'); inL = false; }
                if (/^# /.test(l)) out.push('<h2>' + inl(l.slice(2)) + '</h2>');
                else if (/^## /.test(l)) out.push('<h3>' + inl(l.slice(3)) + '</h3>');
                else if (l.trim()) out.push('<p style="margin:.35em 0">' + inl(l.replace(/ {2}$/, '')) + '</p>');
            });
            if (inT) out.push('</table>'); if (inL) out.push('</ol>');
            return out.join('');
        }
        root.addEventListener('input', e => {
            const el = e.target;
            if (el.dataset.k) { D[el.dataset.k] = el.value; draw(); }
            else if (el.dataset.m !== undefined) { D.metas[+el.dataset.m][el.dataset.f] = el.value; draw(); }
            else if (el.dataset.d !== undefined) { D.dev[+el.dataset.d][el.dataset.f] = el.value; draw(); }
        });
        root.addEventListener('change', e => { const el = e.target; if (el.dataset.m !== undefined) { D.metas[+el.dataset.m][el.dataset.f] = el.value; draw(); } });
        root.addEventListener('click', e => {
            const dm = e.target.closest('[data-delm]'), dd = e.target.closest('[data-deld]'), sg = e.target.closest('.pf-sug button');
            if (dm) { D.metas.splice(+dm.dataset.delm, 1); if (!D.metas.length) D.metas.push({ a: AREAS[0], t: '' }); metasHtml(); draw(); }
            if (dd) { D.dev.splice(+dd.dataset.deld, 1); if (!D.dev.length) D.dev.push({ d: '', t: '' }); devHtml(); draw(); }
            if (sg) { const k = sg.parentNode.dataset.s, txt = sg.textContent.replace(/^\+ /, ''); D[k] = D[k].trim() ? D[k].trim().replace(/[.;,]$/, '') + ', ' + txt : txt.charAt(0).toUpperCase() + txt.slice(1); $('[data-k="' + k + '"]', root).value = D[k]; draw(); }
        });
        S('addm').addEventListener('click', () => { if (D.metas.length < 6) { D.metas.push({ a: AREAS[0], t: '' }); metasHtml(); draw(); } });
        S('addd').addEventListener('click', () => { D.dev.push({ d: '', t: '' }); devHtml(); draw(); });
        S('copy').addEventListener('click', e => copy(md(), e.currentTarget));
        S('down').addEventListener('click', () => download('pei-' + (D.est || 'estudante').replace(/[^\wÀ-ÿ]+/g, '') + '.md', md()));
        S('ficha').addEventListener('click', () => download('ficha-acompanhamento-pei.md', ficha()));
        S('ex').addEventListener('click', () => { D = JSON.parse(JSON.stringify(EX)); fill(); });
        S('clear').addEventListener('click', () => { D = JSON.parse(JSON.stringify(EMPTY)); store.del('pei'); fill(); });
        fill();
        return () => draw();
    }

    /* =====================================================================
       4. PLANEJADOR DUA
       ===================================================================== */
    function initDua(root) {
        const PR = [
            { id: 'eng', n: 'Engajamento', q: 'Como despertar e manter o interesse?', c: 'var(--rose)', o: ['uma pergunta que liga o conteúdo à vida dos alunos', 'escolha entre dois temas ou desafios', 'desafios em níveis (básico, médio, desafio)', 'metas curtas com retorno imediato', 'trabalho em dupla ou grupo com papéis definidos', 'momento de autoavaliação ("eu consigo...")'] },
            { id: 'rep', n: 'Representação', q: 'Como apresentar o conteúdo?', c: 'var(--sky)', o: ['explicação oral com desenho ou esquema no quadro', 'texto curto com palavras-chave em negrito', 'material concreto para manipular', 'vídeo ou áudio com legenda', 'glossário com imagens das palavras novas', 'leitura do texto em voz alta pelo professor'] },
            { id: 'exp', n: 'Ação e expressão', q: 'Como o aluno mostra o que aprendeu?', c: 'var(--green)', o: ['escrever um parágrafo', 'desenhar um esquema com legendas', 'explicar oralmente ou gravar um áudio', 'montar ou construir um modelo', 'responder com alternativas ou cartões', 'apoio para escrever: banco de palavras e modelo de resposta'] }
        ];
        const OBJ = ['explicar as etapas do ciclo da água', 'comparar frações com o mesmo denominador', 'identificar a ideia principal de um parágrafo', 'produzir um texto narrativo com começo, meio e fim', 'localizar países e oceanos no mapa-múndi'];
        let promptText = '';
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<div class="ctl"><label>Objetivo (igual para todos)</label><input class="pf-in" id="du-obj" value="' + OBJ[0] + '" list="du-list"><datalist id="du-list">' + OBJ.map(o => '<option value="' + o + '">').join('') + '</datalist></div>' +
                '<div class="pf-col">' + PR.map(p => '<div class="pf-card" style="--c:' + p.c + '"><h5>' + p.n + '</h5><span class="pf-small">' + p.q + '</span>' + p.o.map((o, i) => '<label><input type="checkbox" data-p="' + p.id + '" value="' + i + '">' + o + '</label>').join('') + '</div>').join('') + '</div>' +
                '<h4>Equilíbrio</h4><div class="pf-gauge" id="du-g"></div>' +
                '<h4>Plano</h4><div class="pf-box" id="du-plan"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="readout" id="du-out"></div>' +
                '<div class="pf-btns"><button class="btn" id="du-copy"><i class="fa-regular fa-copy"></i> copiar plano</button><button class="btn" id="du-ia"><i class="fa-solid fa-wand-magic-sparkles"></i> copiar pedido para a IA</button></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Escreva o objetivo e marque pelo menos duas opções em cada princípio. O medidor mostra o equilíbrio. Se o objetivo é escrever, a ferramenta avisa: a escrita não pode ser trocada por desenho; o apoio vem em outros pontos.</div>' +
              '<div class="lab-note"><strong>Depois.</strong> Copie o plano para o seu planejamento ou o pedido para a IA detalhar as atividades. O critério de avaliação é o mesmo para todos, qualquer que seja a forma de resposta.</div>' +
            '</div>';
        const S = k => $('#du-' + k, root);
        function draw() {
            const obj = S('obj').value.trim() || '[objetivo]', sel = {};
            PR.forEach(p => { sel[p.id] = $$('input[data-p="' + p.id + '"]:checked', root).map(i => p.o[+i.value]); });
            const bar = p => { const n = sel[p.id].length, f = Math.min(1, n / 3); return '<div><span>' + p.n + '</span><div class="b"><i style="width:' + Math.round(f * 100) + '%;background:' + (n >= 2 ? p.c : 'var(--red)') + '"></i></div><b>' + n + '</b></div>'; };
            S('g').innerHTML = PR.map(bar).join('');
            const escrita = /\b(produzir|escrever|redigir|texto narrativo|texto)\b/i.test(obj), trocou = sel.exp.some(o => /desenhar|oralmente|montar|alternativas/.test(o));
            let h = P('<b>Objetivo:</b> ' + esc(obj)) + PR.map(p => P('<b>' + p.n + ':</b>') + (sel[p.id].length ? ul(sel[p.id].map(esc)) : P(small('nenhuma opção marcada')))).join('');
            h += P('<b>Avaliação:</b> o mesmo critério para todos: ' + esc(obj) + ', qualquer que seja a forma de resposta.');
            S('plan').innerHTML = h;
            const low = PR.filter(p => sel[p.id].length < 2).map(p => p.n.toLowerCase());
            S('out').innerHTML = cell('Opções marcadas', PR.reduce((a, p) => a + sel[p.id].length, 0)) + cell('Princípios com 2 ou mais', (3 - low.length) + ' de 3') +
                cell('Leitura', (low.length ? 'acrescente opções em: ' + low.join(', ') + '. ' : 'plano equilibrado. ') + (escrita && trocou ? '<span class="pf-warn">O objetivo envolve escrita: as opções de desenho ou fala servem de apoio, mas a produção escrita precisa acontecer.</span>' : ''), true);
            promptText = 'Planeje uma aula com o Desenho Universal para a Aprendizagem.\nObjetivo (igual para todos): ' + obj + '.\nTurma: [ano e características].\n' +
                PR.map(p => p.n + ': ' + (sel[p.id].join('; ') || '[sugira 2 opções]') + '.').join('\n') + '\nDetalhe cada opção como atividade, com materiais simples e sem custo, e diga como avaliar todos com o mesmo critério.';
        }
        root.addEventListener('change', draw); S('obj').addEventListener('input', draw);
        S('copy').addEventListener('click', e => copy(S('plan').innerText, e.currentTarget));
        S('ia').addEventListener('click', e => copy(promptText, e.currentTarget));
        draw();
        return () => draw();
    }

    /* =====================================================================
       5. CRONÔMETRO DE FLUÊNCIA
       ===================================================================== */
    function initFluencia(root) {
        const TX = [
            { n: 'O gato Tom (curto, 1º e 2º anos)', t: 'O gato Tom mora na casa da vovó. Ele gosta de dormir no sofá e de tomar leite. Todo dia, a vovó fala: Tom, vem comer! O gato pula da janela e corre para a cozinha. Depois do almoço, Tom deita no sol e dorme de novo. A vovó ri e diz que ele é o gato mais preguiçoso da rua. Mas, à noite, Tom fica acordado e caça os ratos do quintal.', q: ['Onde o gato Tom mora?', 'Por que a vovó diz que ele é preguiçoso?', 'O que Tom faz à noite?'] },
            { n: 'A horta da escola (médio, 3º e 4º anos)', t: 'Os alunos do terceiro ano resolveram fazer uma horta no fundo da escola. Primeiro, eles limparam o terreno e tiraram as pedras. Depois, misturaram a terra com adubo feito de cascas de frutas. Cada grupo escolheu o que plantar: alface, cenoura, tomate e cheiro-verde. Eles regavam as plantas todas as manhãs, antes da aula. Quando choveu forte, precisaram cobrir as mudas com garrafas cortadas. Depois de dois meses, colheram as primeiras alfaces. A merendeira fez uma salada para a escola inteira, e todos quiseram saber quem tinha plantado.', q: ['O que os alunos fizeram antes de plantar?', 'Por que cobriram as mudas com garrafas?', 'Por que todos quiseram saber quem tinha plantado?'] },
            { n: 'O rio que mudou de cor (longo, 5º ano)', t: 'Durante muitos anos, o rio que atravessa a cidade foi motivo de orgulho para os moradores. As crianças nadavam nas suas águas limpas e os pescadores voltavam para casa com cestos cheios. Com o crescimento da cidade, porém, as casas e as fábricas passaram a jogar esgoto no rio sem nenhum tratamento. A água ficou escura e com mau cheiro, e os peixes começaram a desaparecer. Preocupados, os alunos de uma escola da região decidiram investigar o problema. Eles coletaram amostras, entrevistaram pescadores antigos e apresentaram os resultados na câmara municipal. A apresentação chamou a atenção dos vereadores, que aprovaram a construção de uma estação de tratamento. Hoje, alguns peixes voltaram a aparecer, e os moradores acompanham de perto a recuperação do rio.', q: ['O que fazia os moradores terem orgulho do rio?', 'O que causou a mudança na cor da água?', 'Por que a apresentação dos alunos foi importante?'] }
        ];
        let words = [], errs = new Set(), comp = new Set(), last = -1, state = 'pronto', left = 60, tick = null, started = 0;
        let H = store.get('fluencia', []);
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<div class="pf-read" id="fl-read"></div>' +
                '<div id="fl-comp" hidden><h4>Compreensão (marque as respostas certas)</h4><div class="pf-box" id="fl-q"></div></div>' +
                '<div id="fl-own" hidden><h4>Cole o texto que o aluno vai ler</h4><textarea class="pf-ta" id="fl-ta" style="min-height:120px"></textarea><div class="pf-btns" style="margin-top:6px"><button class="btn" id="fl-use"><i class="fa-solid fa-check"></i> usar este texto</button></div></div>' +
                '<h4>Histórico deste aparelho</h4><div class="pf-box" id="fl-hist"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Texto</label><select class="pf-sel" id="fl-tx">' + TX.map((t, i) => '<option value="' + i + '">' + t.n + '</option>').join('') + '<option value="own">meu texto</option></select></div>' +
                '<div class="ctl"><label>Aluno (iniciais ou número)</label><input class="pf-in" id="fl-al" placeholder="ex.: A07"></div>' +
                '<div class="pf-timer" id="fl-tm">1:00</div>' +
                '<div class="pf-btns"><button class="btn primary" id="fl-go"><i class="fa-solid fa-play"></i> iniciar</button><button class="btn" id="fl-stop"><i class="fa-solid fa-stop"></i> parar</button><button class="btn" id="fl-reset"><i class="fa-solid fa-rotate-left"></i> zerar</button></div>' +
                '<p class="pf-small" id="fl-tip"></p>' +
                '<div class="readout" id="fl-out"></div>' +
                '<div class="pf-btns"><button class="btn" id="fl-save"><i class="fa-solid fa-floppy-disk"></i> salvar no histórico</button><button class="btn" id="fl-csv"><i class="fa-solid fa-download"></i> baixar CSV</button><button class="btn" id="fl-clear"><i class="fa-solid fa-trash"></i> apagar histórico</button></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Dê ao aluno uma cópia do texto. Clique em iniciar quando ele começar a ler. Enquanto ele lê, clique nas palavras lidas errado ou puladas (clique de novo para desfazer; autocorreções contam como certas). Quando o tempo acabar, clique na última palavra que ele leu. Depois, faça as perguntas de compreensão.</div>' +
              '<div class="lab-note"><strong>Como ler o resultado.</strong> PCPM são as palavras lidas corretamente por minuto. Precisão abaixo de 90% indica texto difícil demais para ler sozinho. As referências variam entre redes e textos: compare o aluno com ele mesmo ao longo do semestre. Os dados ficam só neste aparelho.</div>' +
            '</div>';
        const S = k => $('#fl-' + k, root);
        function setText(t) { words = t.trim().split(/\s+/).filter(Boolean); errs = new Set(); last = -1; render(); }
        function cur() { const v = S('tx').value; return v === 'own' ? null : TX[+v]; }
        function render() {
            S('read').innerHTML = words.map((w, i) => '<span class="w' + (errs.has(i) ? ' err' : '') + (i === last ? ' last' : '') + (last >= 0 && i > last ? ' after' : '') + '" data-i="' + i + '">' + esc(w) + '</span>').join(' ');
            const c = cur(); S('comp').hidden = !c || state !== 'fim';
            if (c) S('q').innerHTML = c.q.map((q, i) => '<label style="display:flex;gap:8px;margin:4px 0"><input type="checkbox" class="fl-qc" data-q="' + i + '">' + esc(q) + '</label>').join('');
            stats();
        }
        function secs() { return state === 'pronto' ? 0 : Math.min(60, Math.max(1, 60 - left)); }
        function result() {
            const read = last >= 0 ? last + 1 : 0, e = [...errs].filter(i => last < 0 || i <= last).length, t = secs() || 60;
            const cor = Math.max(0, read - e), pcpm = read ? Math.round(cor * 60 / t) : 0, prec = read ? cor / read : 0;
            return { read, e, t, cor, pcpm, prec, comp: comp.size };
        }
        function stats() {
            const r = result();
            S('tm').textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
            S('tm').className = 'pf-timer' + (state === 'lendo' ? ' run' : state === 'fim' ? ' end' : '');
            S('tip').textContent = state === 'pronto' ? 'Pronto para começar.' : state === 'lendo' ? 'Clique nas palavras lidas errado.' : last < 0 ? 'Tempo encerrado: clique na última palavra lida.' : 'Confira e faça as perguntas. Para corrigir um erro depois do tempo, use Shift + clique na palavra.';
            S('out').innerHTML = cell('Palavras lidas', last >= 0 ? r.read : '—') + cell('Erros', r.e) + cell('PCPM', last >= 0 ? '<span style="font-size:1.3rem">' + r.pcpm + '</span>' : '—') +
                cell('Precisão', last >= 0 ? (r.prec * 100).toFixed(0) + '%' : '—') + cell('Tempo', r.t + ' s') + cell('Compreensão', cur() ? r.comp + ' de 3' : '—') +
                cell('Leitura', last < 0 ? 'aguardando a última palavra' : r.prec < 0.9 ? '<span class="pf-warn">texto difícil para leitura independente: trabalhe decodificação e fluência</span>' : cur() && r.comp <= 1 ? '<span class="pf-warn">lê com precisão, mas compreende pouco: trabalhe vocabulário e compreensão</span>' : '<span class="pf-ok">leitura precisa; acompanhe a evolução do PCPM</span>', true);
        }
        function hist() {
            if (!H.length) { S('hist').innerHTML = P(small('Nenhum registro salvo.')); return; }
            const by = {}; H.forEach(h => { (by[h.al] = by[h.al] || []).push(h); });
            S('hist').innerHTML = Object.keys(by).sort().map(al => {
                const L = by[al].sort((a, b) => a.d < b.d ? -1 : 1), mx = Math.max(60, ...L.map(x => x.pcpm));
                const W = 220, Hh = 50, pts = L.map((x, i) => [L.length === 1 ? W / 2 : 10 + i * (W - 20) / (L.length - 1), Hh - 6 - (x.pcpm / mx) * (Hh - 12)]);
                const svg = '<svg width="' + W + '" height="' + Hh + '" style="vertical-align:middle"><polyline points="' + pts.map(p => p.join(',')).join(' ') + '" fill="none" stroke="#34d399" stroke-width="2"/>' + pts.map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#34d399"/>').join('') + '</svg>';
                return '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:6px 0"><span class="pf-tag">' + esc(al) + '</span>' + svg + small(L.map(x => x.d.split('-').reverse().slice(0, 2).join('/') + ': ' + x.pcpm + ' (' + Math.round(x.prec * 100) + '%)').join(' · ')) + '</div>';
            }).join('');
        }
        function stop() { if (tick) clearInterval(tick); tick = null; if (state === 'lendo') { state = 'fim'; render(); } }
        S('go').addEventListener('click', () => {
            if (state === 'lendo') return;
            errs = new Set(); comp = new Set(); last = -1; left = 60; state = 'lendo'; started = Date.now(); render();
            tick = setInterval(() => { left = Math.max(0, 60 - Math.floor((Date.now() - started) / 1000)); if (left === 0) stop(); else stats(); }, 250);
        });
        S('stop').addEventListener('click', stop);
        S('reset').addEventListener('click', () => { if (tick) clearInterval(tick); tick = null; state = 'pronto'; left = 60; errs = new Set(); comp = new Set(); last = -1; render(); });
        S('read').addEventListener('click', e => {
            const w = e.target.closest('.w'); if (!w) return; const i = +w.dataset.i;
            if (state === 'lendo') { errs.has(i) ? errs.delete(i) : errs.add(i); w.classList.toggle('err'); stats(); }
            else if (state === 'fim') { if (e.shiftKey) { errs.has(i) ? errs.delete(i) : errs.add(i); } else last = i; render(); }
        });
        root.addEventListener('change', e => { if (e.target.classList.contains('fl-qc')) { const q = +e.target.dataset.q; e.target.checked ? comp.add(q) : comp.delete(q); stats(); } });
        S('tx').addEventListener('change', () => { const c = cur(); S('own').hidden = !!c; if (c) setText(c.t); else setText(S('ta').value || 'Cole um texto ao lado e clique em usar este texto.'); S('reset').click(); });
        S('use').addEventListener('click', () => { setText(S('ta').value); S('reset').click(); });
        S('save').addEventListener('click', e => {
            if (last < 0) return;
            const r = result(), al = (S('al').value || 'sem identificação').trim().slice(0, 12);
            H.push({ al, d: today(), txt: S('tx').value, pcpm: r.pcpm, prec: +r.prec.toFixed(3), comp: cur() ? r.comp : null, erros: r.e, lidas: r.read, t: r.t });
            store.set('fluencia', H); hist();
            const b = e.currentTarget, o = b.innerHTML; b.innerHTML = '<i class="fa-solid fa-check"></i> salvo'; setTimeout(() => { b.innerHTML = o; }, 1300);
        });
        S('csv').addEventListener('click', () => download('fluencia.csv', 'aluno;data;texto;pcpm;precisao;compreensao;erros;lidas;segundos\n' + H.map(h => [h.al, h.d, h.txt, h.pcpm, String(h.prec).replace('.', ','), h.comp == null ? '' : h.comp, h.erros, h.lidas, h.t].join(';')).join('\n'), 'text/csv'));
        S('clear').addEventListener('click', () => { H = []; store.del('fluencia'); hist(); });
        setText(TX[0].t); hist();
        return () => stats();
    }

    /* =====================================================================
       6. SONDAGEM E GRUPOS
       ===================================================================== */
    function initSondagem(root) {
        const HIP = [['pre', 'pré-silábica'], ['sil', 'silábica'], ['sa', 'silábico-alfabética'], ['alf', 'alfabética']];
        const G = [
            { id: 1, n: 'Princípio alfabético', c: 'var(--rose)', a: ['consciência fonológica: sílabas, rimas e sons iniciais', 'letras móveis para montar e ler palavras simples', 'relações letra-som, poucas por semana, com revisão diária'] },
            { id: 2, n: 'Decodificação e fluência', c: 'var(--amber)', a: ['leitura repetida de textos curtos, com modelo do professor', 'sílabas complexas e palavras frequentes', 'leitura em eco e em dupla'] },
            { id: 3, n: 'Compreensão', c: 'var(--sky)', a: ['vocabulário antes da leitura', 'perguntas de inferência: "como você sabe?"', 'resumir com as próprias palavras e achar a ideia principal'] },
            { id: 4, n: 'Ampliação', c: 'var(--green)', a: ['textos mais longos e de gêneros variados', 'produção escrita com revisão', 'ajudar como tutor em duplas'] }
        ];
        const EX = [['A01', 'alf', 72, 96, 3, 8], ['A02', 'sil', 12, 60, 1, 5], ['A03', 'alf', 40, 88, 1, 6], ['A04', 'sa', 20, 75, 2, 4], ['A05', 'alf', 65, 95, 1, 7], ['A06', 'pre', 0, 0, 0, 3], ['A07', 'alf', 55, 92, 3, 9], ['A08', 'alf', 35, 85, 2, 6], ['A09', 'sa', 25, 80, 1, 5], ['A10', 'alf', 80, 98, 3, 10]];
        let R = store.get('sondagem', null) || { ref: 60, rows: [['', 'alf', '', '', '', '']] };
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>A turma</h4><div class="pf-tw pf-st" id="so-tab"></div>' +
                '<div class="pf-btns"><button class="btn" id="so-add"><i class="fa-solid fa-plus"></i> aluno</button><button class="btn" id="so-ex"><i class="fa-solid fa-flask"></i> exemplo fictício</button><button class="btn" id="so-clear"><i class="fa-solid fa-trash"></i> apagar tudo</button></div>' +
                '<h4>Grupos sugeridos</h4><div class="pf-groups" id="so-g"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>PCPM de referência para o ano</label><input class="pf-in" type="number" min="0" id="so-ref"><span class="pf-small">Use a referência da sua rede. Abaixo dela, o aluno vai para fluência.</span></div>' +
                '<div class="readout" id="so-out"></div>' +
                '<div class="ctl"><label>Hipóteses de escrita na turma</label><div class="pf-gauge" id="so-h"></div></div>' +
                '<div class="pf-btns"><button class="btn" id="so-copy"><i class="fa-regular fa-copy"></i> copiar grupos</button><button class="btn" id="so-csv"><i class="fa-solid fa-download"></i> baixar CSV</button></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Uma linha por aluno, com iniciais ou números. Registre a hipótese de escrita, o PCPM e a precisão da leitura de 1 minuto, a compreensão (0 a 3 perguntas certas) e a matemática (0 a 10). Os grupos aparecem sozinhos. Os dados ficam só neste aparelho.</div>' +
              '<div class="lab-note"><strong>Critérios.</strong> Grupo 1: hipóteses pré-silábica, silábica e silábico-alfabética. Grupo 2: alfabéticos com precisão abaixo de 90% ou PCPM abaixo da referência. Grupo 3: leem com fluência, mas acertaram 0 ou 1 pergunta. Grupo 4: fluência e compreensão. Matemática abaixo de 5 gera uma lista de reforço à parte. Grupos são flexíveis: reavalie a cada 2 ou 3 semanas.</div>' +
            '</div>';
        const S = k => $('#so-' + k, root);
        const num = v => v === '' || v == null || isNaN(+v) ? null : +v;
        function group(r) {
            if (!r[0]) return null;
            if (r[1] !== 'alf') return 1;
            const pc = num(r[2]), pr = num(r[3]), co = num(r[4]);
            if ((pr !== null && pr < 90) || (pc !== null && pc < R.ref)) return 2;
            if (co !== null && co <= 1) return 3;
            return 4;
        }
        function table() {
            S('tab').innerHTML = '<table><thead><tr><th>Aluno</th><th>Hipótese de escrita</th><th>PCPM</th><th>Precisão %</th><th>Compreensão 0-3</th><th>Matemática 0-10</th><th></th></tr></thead><tbody>' +
                R.rows.map((r, i) => '<tr><td><input data-r="' + i + '" data-c="0" value="' + esc(r[0]) + '" maxlength="10" placeholder="A01"></td><td><select data-r="' + i + '" data-c="1">' + HIP.map(h => '<option value="' + h[0] + '"' + (h[0] === r[1] ? ' selected' : '') + '>' + h[1] + '</option>').join('') + '</select></td>' +
                    [2, 3, 4, 5].map(c => '<td><input type="number" min="0" data-r="' + i + '" data-c="' + c + '" value="' + esc(r[c]) + '"></td>').join('') + '<td><button type="button" class="pf-x" data-del="' + i + '"><i class="fa-solid fa-xmark"></i></button></td></tr>').join('') + '</tbody></table>';
        }
        function draw() {
            const named = R.rows.filter(r => r[0]);
            const by = { 1: [], 2: [], 3: [], 4: [] }; named.forEach(r => by[group(r)].push(r[0]));
            const mat = named.filter(r => num(r[5]) !== null && num(r[5]) < 5).map(r => r[0]);
            S('g').innerHTML = G.map(g => '<div class="pf-card" style="--c:' + g.c + '"><h5>' + g.id + '. ' + g.n + ' <span class="pf-small">(' + by[g.id].length + ')</span></h5>' + (by[g.id].length ? by[g.id].map(a => '<span class="pf-tag">' + esc(a) + '</span>').join('') : small('ninguém')) + ul(g.a.map(esc)) + '</div>').join('') +
                '<div class="pf-card" style="--c:var(--violet)"><h5>Reforço em matemática <span class="pf-small">(' + mat.length + ')</span></h5>' + (mat.length ? mat.map(a => '<span class="pf-tag">' + esc(a) + '</span>').join('') : small('ninguém')) + ul(['material concreto, depois desenho, depois números', 'problemas lidos em voz alta', 'prática curta e frequente']) + '</div>';
            const cnt = HIP.map(h => named.filter(r => r[1] === h[0]).length), tot = named.length || 1;
            S('h').innerHTML = HIP.map((h, i) => '<div><span>' + h[1] + '</span><div class="b"><i style="width:' + Math.round(cnt[i] / tot * 100) + '%;background:' + ['var(--red)', 'var(--orange)', 'var(--amber)', 'var(--green)'][i] + '"></i></div><b>' + cnt[i] + '</b></div>').join('');
            const pcs = named.filter(r => r[1] === 'alf' && num(r[2]) !== null).map(r => num(r[2])), med = pcs.length ? pcs.slice().sort((a, b) => a - b)[Math.floor(pcs.length / 2)] : null;
            S('out').innerHTML = cell('Alunos', named.length) + cell('Alfabéticos', cnt[3]) + cell('PCPM mediano (alfabéticos)', med === null ? '—' : med) + cell('Prioridade', !named.length ? 'registre a turma ou veja o exemplo fictício' : by[1].length + by[2].length ? (by[1].length + by[2].length) + ' alunos nos grupos 1 e 2: comece a intervenção por eles' : 'turma lê com fluência: foque em compreensão e ampliação', true);
            store.set('sondagem', R);
        }
        function text() {
            const named = R.rows.filter(r => r[0]), by = { 1: [], 2: [], 3: [], 4: [] }; named.forEach(r => by[group(r)].push(r[0]));
            return G.map(g => g.id + '. ' + g.n + ': ' + (by[g.id].join(', ') || '—') + '\n   Foco: ' + g.a.join('; ')).join('\n') + '\nReforço em matemática: ' + (named.filter(r => num(r[5]) !== null && num(r[5]) < 5).map(r => r[0]).join(', ') || '—');
        }
        S('tab').addEventListener('input', e => { const el = e.target; if (el.dataset.r === undefined) return; R.rows[+el.dataset.r][+el.dataset.c] = el.value; draw(); });
        S('tab').addEventListener('change', e => { const el = e.target; if (el.dataset.r === undefined) return; R.rows[+el.dataset.r][+el.dataset.c] = el.value; draw(); });
        S('tab').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (!b) return; R.rows.splice(+b.dataset.del, 1); if (!R.rows.length) R.rows.push(['', 'alf', '', '', '', '']); table(); draw(); });
        S('ref').addEventListener('input', e => { R.ref = +e.target.value || 0; draw(); });
        S('add').addEventListener('click', () => { R.rows.push(['', 'alf', '', '', '', '']); table(); draw(); });
        S('ex').addEventListener('click', () => { R = { ref: 60, rows: EX.map(r => r.map(String)) }; S('ref').value = 60; table(); draw(); });
        S('clear').addEventListener('click', () => { R = { ref: 60, rows: [['', 'alf', '', '', '', '']] }; store.del('sondagem'); S('ref').value = 60; table(); draw(); });
        S('copy').addEventListener('click', e => copy(text(), e.currentTarget));
        S('csv').addEventListener('click', () => download('sondagem.csv', 'aluno;hipotese;pcpm;precisao;compreensao;matematica;grupo\n' + R.rows.filter(r => r[0]).map(r => r.concat([group(r)]).map((x, i) => i === 1 ? HIP.find(h => h[0] === x)[1] : x).join(';')).join('\n'), 'text/csv'));
        S('ref').value = R.ref; table(); draw();
        return () => draw();
    }

    return { init: { abc: initAbc, crise: initCrise, pei: initPei, dua: initDua, fluencia: initFluencia, sondagem: initSondagem } };
})();
