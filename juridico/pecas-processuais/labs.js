/* Peças cíveis e trabalhistas: simuladores Qual é a peça?, Checklist da inicial e Mapa de recursos.
   Tudo roda no navegador. Os casos e as peças são fictícios. Prazos em dias úteis, pela regra geral:
   confira hipóteses de prazo em dobro, a redação vigente da lei e o calendário do tribunal. */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';
    const J = MATH.jk, $ = J.$, $$ = J.$$, esc = J.esc, cell = J.cell, P = J.P, ul = J.ul, small = J.small;

    /* =====================================================================
       1. QUAL É A PEÇA?
       ===================================================================== */
    function initQual(root) {
        const PECAS = ['Petição inicial', 'Contestação', 'Réplica', 'Agravo de instrumento', 'Apelação', 'Embargos de declaração', 'Cumprimento de sentença', 'Impugnação ao cumprimento de sentença', 'Embargos à execução', 'Recurso inominado', 'Reclamação trabalhista', 'Contestação trabalhista', 'Recurso ordinário', 'Recurso de revista'];
        const Q = [
            { a: 'civ', s: 'Ana procurou você: comprou um sofá, pagou e a loja não entregou nem devolveu o dinheiro. O valor é de R$ 9.000 e ela quer também indenização. Ainda não há processo.', ok: ['Petição inicial'], f: 'Ainda não há processo: é preciso iniciar a ação. Pelo valor e pela matéria de consumo, pode ser no Juizado Especial Cível (Lei nº 9.099/1995) ou no procedimento comum (CPC, arts. 319 e 320).' },
            { a: 'civ', s: 'A empresa do seu cliente foi citada numa ação de cobrança, procedimento comum. A audiência de conciliação terminou sem acordo ontem.', ok: ['Contestação'], f: 'Contestação em 15 dias úteis, contados da audiência de conciliação sem acordo (CPC, art. 335, I).' },
            { a: 'civ', s: 'No meio do processo, o juiz indeferiu o pedido de tutela de urgência para retirar o nome do seu cliente de cadastro de inadimplentes.', ok: ['Agravo de instrumento'], f: 'Decisão interlocutória sobre tutela provisória: agravo de instrumento, interposto no tribunal em 15 dias úteis (CPC, art. 1.015, I).' },
            { a: 'civ', s: 'A sentença julgou improcedente o pedido do seu cliente, no procedimento comum, analisando todos os pedidos.', ok: ['Apelação'], f: 'Contra sentença: apelação em 15 dias úteis, interposta no juízo de primeiro grau (CPC, arts. 1.009 e 1.010).' },
            { a: 'civ', s: 'A sentença analisou os danos materiais, mas não disse nada sobre o pedido de danos morais.', ok: ['Embargos de declaração'], f: 'Omissão: embargos de declaração em 5 dias úteis (CPC, arts. 1.022, II, e 1.023), que interrompem o prazo da apelação (art. 1.026).' },
            { a: 'civ', s: 'O réu contestou alegando que já pagou a dívida, juntando comprovantes. O juiz intimou o seu cliente, autor, para se manifestar.', ok: ['Réplica'], f: 'Fato extintivo alegado na contestação: réplica em 15 dias úteis (CPC, art. 350).' },
            { a: 'civ', s: 'A sentença condenou o réu a pagar R$ 30.000 ao seu cliente e transitou em julgado. O réu não pagou.', ok: ['Cumprimento de sentença'], f: 'Requerimento de cumprimento de sentença com demonstrativo (CPC, arts. 523 e 524). Sem pagamento em 15 dias, multa de 10% e honorários de 10%.' },
            { a: 'civ', s: 'Seu cliente foi intimado para pagar em cumprimento de sentença e o prazo de 15 dias passou. Ele entende que o valor cobrado tem juros a mais.', ok: ['Impugnação ao cumprimento de sentença'], f: 'Impugnação em 15 dias após o prazo para pagamento, alegando excesso de execução e declarando o valor correto com demonstrativo (CPC, art. 525, §§ 1º, V, e 4º).' },
            { a: 'civ', s: 'Seu cliente foi citado numa execução de nota promissória e diz que a assinatura não é dele.', ok: ['Embargos à execução'], f: 'Execução de título extrajudicial: embargos à execução em 15 dias, independentemente de penhora (CPC, arts. 914 e 915).' },
            { a: 'civ', s: 'O Juizado Especial Cível julgou improcedente o pedido do seu cliente contra uma companhia aérea.', ok: ['Recurso inominado'], f: 'Contra sentença do Juizado Especial Cível: recurso inominado em 10 dias, para a Turma Recursal (Lei nº 9.099/1995, art. 42).' },
            { a: 'trab', s: 'Um ex-empregado procurou você: saiu há 8 meses e diz que nunca recebeu as horas extras que fazia.', ok: ['Reclamação trabalhista'], f: 'Iniciar a ação: reclamação trabalhista com pedidos certos, determinados e com valor (CLT, art. 840, § 1º), dentro de 2 anos da saída (Constituição, art. 7º, XXIX).' },
            { a: 'trab', s: 'A empresa do seu cliente recebeu a notificação de uma reclamação trabalhista. A audiência é daqui a 20 dias, no processo eletrônico.', ok: ['Contestação trabalhista'], f: 'Contestação, que pode ser apresentada pelo sistema até a audiência (CLT, art. 847, parágrafo único).' },
            { a: 'trab', s: 'A Vara do Trabalho condenou a empresa do seu cliente a pagar horas extras. Vocês querem reformar a sentença.', ok: ['Recurso ordinário'], f: 'Contra sentença de Vara do Trabalho: recurso ordinário em 8 dias úteis, com depósito recursal e custas (CLT, arts. 895 e 899).' },
            { a: 'trab', s: 'O TRT manteve a condenação em recurso ordinário, contrariando súmula do TST. O processo é do rito ordinário.', ok: ['Recurso de revista'], f: 'Contra acórdão do TRT em recurso ordinário: recurso de revista em 8 dias úteis, com transcendência e prequestionamento (CLT, arts. 896 e 896-A).' },
            { a: 'trab', s: 'O acórdão do TRT não enfrentou o argumento sobre a validade do acordo coletivo, essencial para o recurso de revista.', ok: ['Embargos de declaração'], f: 'Omissão: embargos de declaração em 5 dias (CLT, art. 897-A), inclusive para prequestionar a matéria antes do recurso de revista.' }
        ];
        let filt = 'todos', i = 0, ans = null, score = J.store.get('qual.score', { ok: 0, n: 0 });
        const list = () => Q.filter(q => filt === 'todos' || q.a === filt);
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4 id="ql-h"></h4><div class="pf-box" id="ql-s" style="font-size:1rem"></div>' +
                '<div class="jk-opt" id="ql-o"></div>' +
                '<div class="pf-box" id="ql-f" hidden></div>' +
                '<div class="pf-btns"><button class="btn primary" id="ql-next"><i class="fa-solid fa-arrow-right"></i> próxima situação</button></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Área</label>' + J.seg('ql-a', [['todos', 'todas'], ['civ', 'cível e consumidor'], ['trab', 'trabalho']], 'todos') + '</div>' +
                '<div class="readout" id="ql-out"></div>' +
                '<div class="pf-btns"><button class="btn" id="ql-zero"><i class="fa-solid fa-rotate-left"></i> zerar placar</button></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Método.</strong> Três perguntas: em que fase o processo está, a que ato você responde e em que justiça e rito o caso tramita. A resposta mostra o fundamento e o prazo pela regra geral.</div>' +
              '<div class="lab-note"><strong>Para a 2ª fase da OAB.</strong> Errar a peça custa quase toda a nota. Treine até identificar a peça em menos de um minuto.</div>' +
            '</div>';
        function opts(q) {
            const pool = PECAS.filter(p => !q.ok.includes(p) && (q.a === 'trab' ? !['Petição inicial', 'Contestação', 'Réplica', 'Cumprimento de sentença', 'Impugnação ao cumprimento de sentença', 'Embargos à execução', 'Recurso inominado'].includes(p) || p === 'Apelação' : !['Reclamação trabalhista', 'Contestação trabalhista', 'Recurso de revista'].includes(p)));
            const seed = Q.indexOf(q) * 7 + 3, wrong = pool.slice().sort((a, b) => ((a.length * seed) % 11) - ((b.length * seed) % 11)).slice(0, 3);
            return q.ok.concat(wrong).sort((a, b) => ((a.charCodeAt(0) + seed) % 5) - ((b.charCodeAt(0) + seed) % 5));
        }
        function draw() {
            const L = list(); if (i >= L.length) i = 0; const q = L[i];
            $('#ql-h', root).textContent = 'Situação ' + (i + 1) + ' de ' + L.length + (q.a === 'trab' ? ' · trabalho' : ' · cível');
            $('#ql-s', root).innerHTML = P(esc(q.s));
            $('#ql-o', root).innerHTML = opts(q).map(o => '<button type="button" data-o="' + esc(o) + '"' + (ans ? ' disabled' : '') + ' class="' + (ans ? (q.ok.includes(o) ? 'ok' : o === ans ? 'bad' : '') : '') + '">' + esc(o) + '</button>').join('');
            const f = $('#ql-f', root); f.hidden = !ans;
            if (ans) f.innerHTML = P((q.ok.includes(ans) ? '<b class="pf-ok"><i class="fa-solid fa-circle-check"></i> Isso.</b> ' : '<b class="pf-bad"><i class="fa-solid fa-circle-xmark"></i> Não é essa.</b> A peça é: <b>' + esc(q.ok[0]) + '</b>. ') + esc(q.f));
            $('#ql-out', root).innerHTML = cell('Acertos', score.ok + ' de ' + score.n) + cell('Aproveitamento', score.n ? Math.round(score.ok / score.n * 100) + '%' : '—');
        }
        root.addEventListener('click', e => {
            const b = e.target.closest('#ql-o button'); if (!b || ans) return;
            ans = b.dataset.o; const q = list()[i];
            score.n++; if (q.ok.includes(ans)) score.ok++; J.store.set('qual.score', score); draw();
        });
        root.addEventListener('change', e => { if (e.target.name === 'ql-a') { filt = e.target.value; i = 0; ans = null; draw(); } });
        $('#ql-next', root).addEventListener('click', () => { i++; ans = null; draw(); });
        $('#ql-zero', root).addEventListener('click', () => { score = { ok: 0, n: 0 }; J.store.set('qual.score', score); draw(); });
        draw();
        return draw;
    }

    /* =====================================================================
       2. CHECKLIST DA INICIAL
       ===================================================================== */
    function initChecklist(root) {
        const R = {
            civ: { nome: 'Petição inicial cível (CPC, arts. 319 e 320)', itens: [
                ['juizo', 'Juízo a que é dirigida', 'art. 319, I'], ['qualif', 'Qualificação completa das partes (estado civil, união estável, profissão, CPF ou CNPJ, e-mail, domicílio)', 'art. 319, II'],
                ['fatos', 'Fatos e fundamentos jurídicos do pedido', 'art. 319, III'], ['pedido', 'Pedido com as suas especificações (certo e determinado)', 'art. 319, IV; arts. 322 e 324'],
                ['valor', 'Valor da causa, com o critério do art. 292', 'art. 319, V'], ['provas', 'Provas com que pretende demonstrar os fatos', 'art. 319, VI'],
                ['audiencia', 'Opção pela realização ou não de audiência de conciliação ou mediação', 'art. 319, VII'], ['docs', 'Documentos indispensáveis à propositura da ação', 'art. 320']],
              pres: ['juizo', 'fatos', 'pedido', 'provas', 'docs'],
              ex: '<h5>PETIÇÃO INICIAL</h5><p>EXCELENTÍSSIMO SENHOR JUIZ DE DIREITO DA VARA CÍVEL DA COMARCA DE [COMARCA].</p><p>[AUTOR], brasileiro, residente em [CIDADE], vem propor AÇÃO DE INDENIZAÇÃO contra [RÉU], pelos fatos e fundamentos a seguir.</p><p><b>Dos fatos.</b> O autor contratou a reforma do telhado com o réu, pagou R$ 18.000 (doc. 2) e, três meses depois, surgiram infiltrações em todos os cômodos (fotos, doc. 3).</p><p><b>Do direito.</b> O réu responde pelos vícios do serviço, devendo reparar os danos (Código Civil, arts. 186 e 927).</p><p><b>Dos pedidos.</b> Requer: a) a citação do réu; b) a condenação do réu ao pagamento de R$ 12.400,00 para os reparos, conforme orçamentos (doc. 4); c) a condenação em custas e honorários.</p><p>Protesta por todas as provas admitidas, em especial perícia de engenharia.</p><p>Termos em que pede deferimento. [CIDADE], [DATA]. [ADVOGADO], OAB [NÚMERO].</p>',
              falta: { qualif: 'faltam estado civil, profissão, CPF, e-mail e o endereço completo', valor: 'não há valor da causa (deveria ser R$ 12.400,00, o valor pretendido)', audiencia: 'não diz se quer ou não a audiência de conciliação' } },
            trab: { nome: 'Reclamação trabalhista (CLT, art. 840, § 1º)', itens: [
                ['juizo', 'Designação do juízo', 'art. 840, § 1º'], ['qualif', 'Qualificação das partes', 'art. 840, § 1º'],
                ['fatos', 'Breve exposição dos fatos de que resulte o dissídio', 'art. 840, § 1º'], ['certo', 'Pedido certo e determinado', 'art. 840, § 1º'],
                ['valor', 'Indicação do valor de cada pedido', 'art. 840, §§ 1º e 3º'], ['data', 'Data e assinatura', 'art. 840, § 1º'],
                ['rito', 'Rito compatível com o valor (sumaríssimo até 40 salários mínimos)', 'art. 852-A'], ['prescr', 'Ajuizamento em até 2 anos da saída, cobrando os últimos 5 anos', 'Constituição, art. 7º, XXIX']],
              pres: ['juizo', 'qualif', 'fatos', 'certo', 'data', 'rito', 'prescr'],
              ex: '<h5>RECLAMAÇÃO TRABALHISTA · RITO SUMARÍSSIMO</h5><p>EXCELENTÍSSIMO SENHOR JUIZ DA VARA DO TRABALHO DE [CIDADE].</p><p>[RECLAMANTE], vendedora, CPF [CPF], residente em [ENDEREÇO], move reclamação trabalhista contra [RECLAMADA], CNPJ [CNPJ], com sede em [ENDEREÇO].</p><p>A reclamante trabalhou de 03/2023 a 07/2026 como vendedora, das 8h às 19h, com 30 minutos de intervalo, de segunda a sábado, recebendo R$ 2.400 mensais. Nunca recebeu horas extras.</p><p><b>Pedidos:</b> a) horas extras com adicional de 50% e reflexos; b) intervalo intrajornada suprimido; c) honorários de sucumbência.</p><p>Dá à causa o valor de R$ 58.000,00. [CIDADE], [DATA]. [ADVOGADO], OAB [NÚMERO].</p>',
              falta: { valor: 'os pedidos não têm valor individual; só há o valor da causa (pedidos sem valor podem ser extintos, art. 840, § 3º; no sumaríssimo, art. 852-B, I)' } }
        };
        let k = 'civ', modo = 'ex', marks = {}, checked = false;
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4 id="ck-t"></h4><div class="jk-pet" id="ck-ex"></div>' +
                '<div class="pf-box" id="ck-msg"></div>' +
                '<h4 id="ck-ph" hidden>Pedido de revisão pronto para usar</h4><div class="pf-box pf-prompt" id="ck-prompt" hidden></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Peça</label>' + J.seg('ck-k', [['civ', 'inicial cível'], ['trab', 'reclamação trabalhista']], 'civ') + '</div>' +
                '<div class="ctl"><label>Modo</label>' + J.seg('ck-m', [['ex', 'treinar com o exemplo'], ['minha', 'checar a minha peça']], 'ex') + '</div>' +
                '<div class="ctl"><label>Marque o que a peça contém</label><ul class="jk-chk" id="ck-list"></ul></div>' +
                '<div class="pf-btns"><button class="btn primary" id="ck-go"><i class="fa-solid fa-list-check"></i> conferir</button><button class="btn" id="ck-copy" hidden><i class="fa-regular fa-copy"></i> copiar pedido</button></div>' +
                '<div class="readout" id="ck-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> No modo de treino, leia a peça fictícia e marque os requisitos que ela atende; ao conferir, veja o que faltou e por quê. No modo "checar a minha peça", marque os itens da sua peça e copie o pedido de revisão para usar na IA com a sua peça anonimizada.</div>' +
              '<div class="lab-note"><strong>Requisito não é tudo.</strong> Uma peça pode cumprir todos os requisitos formais e ainda ter tese fraca. O checklist evita a emenda e a extinção; a estratégia é com você.</div>' +
            '</div>';
        function draw() {
            const r = R[k];
            $('#ck-t', root).textContent = modo === 'ex' ? 'Peça fictícia para treino: ' + r.nome : r.nome;
            $('#ck-ex', root).hidden = modo !== 'ex'; $('#ck-ex', root).innerHTML = r.ex;
            $('#ck-list', root).innerHTML = r.itens.map(it => {
                const st = checked && modo === 'ex' ? (r.pres.includes(it[0]) === !!marks[it[0]] ? 'pf-ok' : 'pf-bad') : '';
                return '<li><label><input type="checkbox" data-i="' + it[0] + '"' + (marks[it[0]] ? ' checked' : '') + '><span class="' + st + '">' + esc(it[1]) + '<small>' + esc(it[2]) + '</small></span></label></li>';
            }).join('');
            const n = r.itens.filter(it => marks[it[0]]).length;
            if (modo === 'ex') {
                $('#ck-msg', root).innerHTML = checked ? P('<b>Requisitos que faltam nesta peça:</b>') + ul(r.itens.filter(it => !r.pres.includes(it[0])).map(it => '<b>' + esc(it[1]) + '</b>: ' + esc(r.falta[it[0]] || 'não atendido') + ' ' + small('(' + esc(it[2]) + ')'))) +
                    P(small('Em verde, as suas marcações certas; em vermelho, as que divergem da peça.')) : P('Leia a peça e marque, ao lado, os requisitos que ela atende. Depois, clique em "conferir".');
                const hits = r.itens.filter(it => r.pres.includes(it[0]) === !!marks[it[0]]).length;
                $('#ck-out', root).innerHTML = cell('Marcados', n + ' de ' + r.itens.length) + (checked ? cell('Avaliação correta', hits + ' de ' + r.itens.length) : '');
                $('#ck-ph', root).hidden = $('#ck-prompt', root).hidden = $('#ck-copy', root).hidden = true;
            } else {
                const miss = r.itens.filter(it => !marks[it[0]]);
                $('#ck-msg', root).innerHTML = miss.length ? P('<b>Ainda não marcados:</b>') + ul(miss.map(it => esc(it[1]) + ' ' + small('(' + esc(it[2]) + ')'))) : P('<b class="pf-ok"><i class="fa-solid fa-circle-check"></i> Todos os requisitos formais marcados.</b> Agora, revise a estratégia.');
                const txt = 'Revise a ' + (k === 'civ' ? 'petição inicial cível' : 'reclamação trabalhista') + ' abaixo (anonimizada). Para cada requisito da lista, diga se foi atendido, citando o trecho, e o que falta:\n' +
                    r.itens.map((it, j) => (j + 1) + '. ' + it[1] + ' (' + it[2] + ')').join('\n') +
                    '\nDepois, aponte pedidos sem fundamento, fundamentos sem pedido e fatos sem prova. Não cite julgados nem súmulas. Não reescreva a peça.\n"""\n[cole aqui a peça anonimizada]\n"""';
                $('#ck-prompt', root).textContent = txt;
                $('#ck-ph', root).hidden = $('#ck-prompt', root).hidden = $('#ck-copy', root).hidden = false;
                $('#ck-out', root).innerHTML = cell('Marcados', n + ' de ' + r.itens.length) + cell('Situação', miss.length ? miss.length + ' a verificar' : '<span class="pf-ok">completa</span>');
            }
        }
        root.addEventListener('change', e => {
            if (e.target.name === 'ck-k') { k = e.target.value; marks = {}; checked = false; }
            else if (e.target.name === 'ck-m') { modo = e.target.value; marks = {}; checked = false; }
            else if (e.target.dataset.i) marks[e.target.dataset.i] = e.target.checked;
            draw();
        });
        $('#ck-go', root).addEventListener('click', () => { checked = true; draw(); });
        $('#ck-copy', root).addEventListener('click', e => J.copy($('#ck-prompt', root).textContent, e.currentTarget));
        draw();
        return draw;
    }

    /* =====================================================================
       3. MAPA DE RECURSOS
       ===================================================================== */
    function initRecursos(root) {
        const D = {
            civ: [
                { d: 'Sentença (procedimento comum)', r: 'Apelação', p: '15 dias úteis', o: 'juízo de primeiro grau, com razões ao tribunal', f: 'CPC, arts. 1.003, § 5º, 1.009 e 1.010', x: 'preparo comprovado no ato (art. 1.007); questões interlocutórias não agraváveis vão em preliminar (art. 1.009, § 1º)' },
                { d: 'Decisão interlocutória sobre tutela provisória, mérito, gratuidade e outras do art. 1.015', r: 'Agravo de instrumento', p: '15 dias úteis', o: 'diretamente no tribunal', f: 'CPC, arts. 1.015 a 1.017', x: 'rol de taxatividade mitigada segundo o STJ: admite agravo quando houver urgência que torne inútil o julgamento na apelação' },
                { d: 'Qualquer decisão com omissão, contradição, obscuridade ou erro material', r: 'Embargos de declaração', p: '5 dias úteis', o: 'ao próprio prolator da decisão', f: 'CPC, arts. 1.022, 1.023 e 1.026', x: 'interrompem o prazo de outros recursos; protelatórios geram multa' },
                { d: 'Decisão monocrática do relator', r: 'Agravo interno', p: '15 dias úteis', o: 'ao órgão colegiado', f: 'CPC, art. 1.021', x: 'impugnar especificamente os fundamentos da decisão' },
                { d: 'Acórdão que contraria lei federal ou diverge de outro tribunal', r: 'Recurso especial (STJ)', p: '15 dias úteis', o: 'presidência ou vice-presidência do tribunal de origem', f: 'Constituição, art. 105, III; CPC, art. 1.029', x: 'prequestionamento e o regime de relevância regulamentado pela Lei nº 15.484/2026: confira a redação vigente' },
                { d: 'Acórdão que contraria a Constituição', r: 'Recurso extraordinário (STF)', p: '15 dias úteis', o: 'presidência ou vice-presidência do tribunal de origem', f: 'Constituição, art. 102, III; CPC, art. 1.029', x: 'repercussão geral e prequestionamento' },
                { d: 'Sentença do Juizado Especial Cível', r: 'Recurso inominado', p: '10 dias', o: 'Turma Recursal', f: 'Lei nº 9.099/1995, arts. 41 e 42', x: 'advogado obrigatório; preparo nas 48 horas seguintes à interposição' }
            ],
            trab: [
                { d: 'Sentença (decisão definitiva ou terminativa da Vara do Trabalho)', r: 'Recurso ordinário', p: '8 dias úteis', o: 'Vara de origem, com razões ao TRT', f: 'CLT, art. 895, I', x: 'depósito recursal e custas do empregador (art. 899), com redução e isenções legais' },
                { d: 'Acórdão do TRT em recurso ordinário', r: 'Recurso de revista', p: '8 dias úteis', o: 'presidência do TRT, para o TST', f: 'CLT, arts. 896 e 896-A', x: 'transcendência; trecho do prequestionamento (art. 896, § 1º-A); no sumaríssimo, só súmula do TST, súmula vinculante ou violação direta da Constituição (§ 9º)' },
                { d: 'Decisão com omissão ou contradição', r: 'Embargos de declaração', p: '5 dias úteis', o: 'ao próprio prolator', f: 'CLT, art. 897-A', x: 'servem para prequestionar antes do recurso de revista' },
                { d: 'Despacho que nega seguimento a recurso', r: 'Agravo de instrumento trabalhista', p: '8 dias úteis', o: 'ao juízo que denegou, para o tribunal competente', f: 'CLT, art. 897, b', x: 'depósito recursal próprio, quando exigido' },
                { d: 'Decisões na execução trabalhista', r: 'Agravo de petição', p: '8 dias úteis', o: 'juízo da execução, para o TRT', f: 'CLT, art. 897, a', x: 'delimitar as matérias e os valores impugnados' },
                { d: 'Decisão interlocutória comum', r: 'Em regra, irrecorrível de imediato', p: '—', o: '—', f: 'CLT, art. 893, § 1º', x: 'a matéria é discutida no recurso contra a decisão definitiva' }
            ]
        };
        let k = 'civ', sel = 0;
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Escolha a decisão</h4><div class="jk-opt" id="rc-list"></div>' +
                '<h4>Recurso cabível</h4><div class="pf-box" id="rc-card"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Justiça</label>' + J.seg('rc-k', [['civ', 'cível'], ['trab', 'do trabalho']], 'civ') + '</div>' +
                '<div class="readout" id="rc-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under"><div class="pf-box" id="rc-tab" style="overflow-x:auto"></div></div>';
        function draw() {
            const L = D[k], it = L[sel] || L[0];
            $('#rc-list', root).innerHTML = L.map((x, i) => '<button type="button" data-i="' + i + '" class="' + (i === sel ? 'ok' : '') + '">' + esc(x.d) + '</button>').join('');
            $('#rc-card', root).innerHTML = P('<b style="font-size:1.1rem">' + esc(it.r) + '</b>') + ul(['<b>Prazo:</b> ' + esc(it.p), '<b>Onde interpor:</b> ' + esc(it.o), '<b>Fundamento:</b> ' + esc(it.f), '<b>Atenção:</b> ' + esc(it.x)]);
            $('#rc-out', root).innerHTML = cell('Recurso', esc(it.r)) + cell('Prazo', esc(it.p)) + cell('Lembrete', 'prazos em dias úteis pela regra geral; confira prazo em dobro, a lei vigente e o calendário do tribunal', true);
            $('#rc-tab', root).innerHTML = J.table(['Decisão', 'Recurso', 'Prazo', 'Fundamento'], L.map(x => [esc(x.d), '<b>' + esc(x.r) + '</b>', esc(x.p), esc(x.f)]));
        }
        root.addEventListener('click', e => { const b = e.target.closest('#rc-list button'); if (!b) return; sel = +b.dataset.i; draw(); });
        root.addEventListener('change', e => { if (e.target.name === 'rc-k') { k = e.target.value; sel = 0; draw(); } });
        draw();
        return draw;
    }

    return { init: { qual: initQual, checklist: initChecklist, recursos: initRecursos } };
})();
