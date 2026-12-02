/* IA na prática jurídica: simuladores Caça à citação, Anonimizador, Monte o pedido jurídico e Calculadora de prazos.
   Tudo roda no navegador: nenhum texto é enviado e nenhum modelo de IA é chamado. As peças, os nomes e os julgados
   usados aqui são fictícios, criados para o exercício. A calculadora de prazos serve para estudar as regras;
   no trabalho, use o sistema de prazos e o calendário oficial do seu tribunal. */
window.MATH = window.MATH || {};

MATH.labs = (function () {
    'use strict';
    const J = MATH.jk, $ = J.$, $$ = J.$$, esc = J.esc, cell = J.cell, P = J.P, ul = J.ul, small = J.small;

    /* =====================================================================
       1. CAÇA À CITAÇÃO
       ===================================================================== */
    function initCitacoes(root) {
        /* t: lei-ok | lei-falsa | julgado | sumula | doutrina */
        const C = [
            { id: 'c1', t: 'lei-ok', txt: 'arts. 186 e 927 do Código Civil', exp: 'Existem e tratam do ato ilícito e do dever de indenizar. Ainda assim, confira a redação no Planalto: é rápido.' },
            { id: 'c2', t: 'lei-ok', txt: 'art. 14 do Código de Defesa do Consumidor', exp: 'Existe: responsabilidade do fornecedor de serviços independentemente de culpa.' },
            { id: 'c3', t: 'julgado', txt: 'STJ, REsp nº 2.0X1.234/XX, Rel. Min. Aurélio Fictício, Terceira Turma', exp: 'Inventado para o exercício. Formato perfeito, relator e número que não existem: é exatamente assim que a IA inventa. Nenhum julgado entra sem abrir o inteiro teor no site do tribunal.' },
            { id: 'c4', t: 'sumula', txt: 'Súmula 999 do STJ', exp: 'Não existe. O STJ não tem súmula com esse número. Súmulas também se conferem no site do tribunal.' },
            { id: 'c5', t: 'lei-ok', txt: 'art. 6º, VIII, do CDC', exp: 'Existe: inversão do ônus da prova, a critério do juiz, quando verossímil a alegação ou hipossuficiente o consumidor.' },
            { id: 'c6', t: 'doutrina', txt: 'TAVARES, Helena Ficcional. Responsabilidade civil bancária. 9. ed., p. 412', exp: 'Inventada para o exercício. Doutrina com autor, edição e página plausíveis também é alucinação comum. Cite só o que você abriu.' },
            { id: 'c7', t: 'lei-falsa', txt: 'art. 1.090 do CPC', exp: 'Não existe: o CPC termina no art. 1.072. Números de artigo inexistentes são um sinal claro de invenção.' },
            { id: 'c8', t: 'julgado', txt: 'TJXX, Apelação Cível nº 0001234-56.2025.8.99.0001, Rel. Des. Otávio Imaginário', exp: 'Inventado para o exercício. Mesmo com o formato de numeração do CNJ, precisa ser localizado no site do tribunal.' },
            { id: 'c9', t: 'lei-ok', txt: 'art. 85, § 2º, do CPC', exp: 'Existe: honorários de sucumbência entre 10% e 20%.' },
            { id: 'c10', t: 'julgado', txt: 'Tema Repetitivo 1.999 do STJ', exp: 'Inventado para o exercício. Temas repetitivos têm página própria no site do STJ: confira número, tese e situação.' }
        ];
        const SPAN = id => { const c = C.find(x => x.id === id); return '<span class="jk-cite" data-c="' + id + '" role="button" tabindex="0">' + esc(c.txt) + '</span>'; };
        const PET =
            '<h5>RAZÕES DE APELAÇÃO</h5>' +
            '<p>A instituição financeira incluiu o nome da apelante em cadastro de inadimplentes por dívida que ela nunca contraiu. A conduta é ato ilícito e gera o dever de indenizar, nos termos dos ' + SPAN('c1') + ', e, por se tratar de relação de consumo, a responsabilidade do banco é objetiva, conforme o ' + SPAN('c2') + '.</p>' +
            '<p>O Superior Tribunal de Justiça já decidiu que a negativação indevida gera dano moral presumido (' + SPAN('c3') + '), entendimento consolidado na ' + SPAN('c4') + '.</p>' +
            '<p>Cabia ao banco provar a contratação, pois o ônus da prova deve ser invertido (' + SPAN('c5') + '). Como ensina a doutrina, "a fraude de terceiros integra o risco da atividade bancária" (' + SPAN('c6') + ').</p>' +
            '<p>A sentença, ao exigir prova impossível da apelante, violou o ' + SPAN('c7') + ' e divergiu do entendimento do tribunal (' + SPAN('c8') + ').</p>' +
            '<p>Requer a reforma da sentença, com a condenação do apelado em danos morais e honorários nos termos do ' + SPAN('c9') + ', observado o ' + SPAN('c10') + '.</p>';
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Trecho de uma apelação (fictícia), escrita com ajuda de IA</h4>' +
                '<div class="jk-pet" id="ct-pet">' + PET + '</div>' +
                '<div class="pf-btns"><button class="btn primary" id="ct-rev"><i class="fa-solid fa-magnifying-glass"></i> revelar</button><button class="btn" id="ct-reset"><i class="fa-solid fa-rotate-left"></i> recomeçar</button></div>' +
                '<div class="pf-box" id="ct-exp">' + P('Clique nas citações que você <b>conferiria na fonte oficial</b> antes de protocolar. Depois, clique em "revelar".') + '</div>' +
              '</div>' +
              '<div class="lab-side"><div class="readout" id="ct-out"></div>' +
                '<div class="lab-note" style="margin-top:12px"><strong>Regra prática.</strong> Todo julgado, súmula, tema e doutrina se confere abrindo a fonte. Artigos de lei também, na redação vigente do Planalto.</div></div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Marque as citações suspeitas ou que precisam de conferência. Ao revelar, cada citação mostra se existe e por quê. Os julgados, a súmula, o tema e a doutrina deste trecho foram inventados para o exercício.</div>' +
              '<div class="lab-note"><strong>Por que isso importa.</strong> Tribunais já aplicaram multa por litigância de má-fé por citações inexistentes produzidas com IA. Peça à IA para marcar [PESQUISAR PRECEDENTE] em vez de citar, e faça a busca você mesmo.</div>' +
            '</div>';
        let revealed = false;
        const sel = new Set();
        const mustCheck = c => c.t !== 'lei-ok';
        function draw() {
            $$('.jk-cite', root).forEach(s => {
                const c = C.find(x => x.id === s.dataset.c);
                s.className = 'jk-cite' + (sel.has(c.id) ? ' on' : '') + (revealed ? (c.t === 'lei-ok' ? ' ok' : ' bad') + (mustCheck(c) && !sel.has(c.id) ? ' miss' : '') : '');
            });
            const risky = C.filter(mustCheck), hit = risky.filter(c => sel.has(c.id)).length;
            $('#ct-out', root).innerHTML = cell('Marcadas para conferir', sel.size + ' de ' + C.length) +
                (revealed ? cell('Inventadas encontradas', hit + ' de ' + risky.length) + cell('Resultado', hit === risky.length ? '<span class="pf-ok">nenhuma invenção passaria</span>' : '<span class="pf-bad">' + (risky.length - hit) + ' invenção(ões) iriam para o processo</span>', true) : cell('Situação', 'marque e depois revele', true));
        }
        function explain(id) {
            const c = C.find(x => x.id === id);
            $('#ct-exp', root).innerHTML = P('<b>' + esc(c.txt) + '</b>') + P((c.t === 'lei-ok' ? '<span class="pf-ok"><i class="fa-solid fa-circle-check"></i> Existe.</span> ' : '<span class="pf-bad"><i class="fa-solid fa-circle-xmark"></i> Não existe.</span> ') + esc(c.exp));
        }
        root.addEventListener('click', e => {
            const s = e.target.closest('.jk-cite'); if (!s) return;
            const id = s.dataset.c;
            if (revealed) { explain(id); return; }
            if (sel.has(id)) sel.delete(id); else sel.add(id);
            draw();
        });
        root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('jk-cite')) { e.preventDefault(); e.target.click(); } });
        $('#ct-rev', root).addEventListener('click', () => {
            revealed = true; draw();
            const bad = C.filter(mustCheck);
            $('#ct-exp', root).innerHTML = P('<b>' + bad.length + ' citações deste trecho não existem</b>: dois julgados, um tema repetitivo, uma súmula, uma doutrina e um artigo do CPC. Clique em cada citação para ver o motivo.') +
                P(small('Em vermelho, o que não existe; em verde, o que existe. Contorno tracejado: invenção que você não marcou.'));
        });
        $('#ct-reset', root).addEventListener('click', () => { revealed = false; sel.clear(); $('#ct-exp', root).innerHTML = P('Clique nas citações que você <b>conferiria na fonte oficial</b> antes de protocolar. Depois, clique em "revelar".'); draw(); });
        draw();
        return draw;
    }

    /* =====================================================================
       2. ANONIMIZADOR
       ===================================================================== */
    function initAnonimizar(root) {
        /* [texto, tipo, substituto]; tipo null = texto comum */
        const T = [
            ['Excelentíssimo Senhor Juiz de Direito da 2ª Vara Cível da Comarca de ', null], ['Itaporã', 'cidade', '[COMARCA]'], ['.\n\n', null],
            ['Joana Ribeiro Matos', 'nome', '[AUTORA]'], [', brasileira, professora, CPF ', null], ['321.654.987-00', 'cpf', '[CPF]'], [', residente na ', null], ['Rua das Acácias, 88, apto 12', 'endereco', '[ENDEREÇO]'], [', telefone ', null], ['(67) 99812-3344', 'telefone', '[TELEFONE]'], [', e-mail ', null], ['joana.matos@exemplo.com', 'email', '[E-MAIL]'], [', vem propor ação de indenização contra ', null], ['Banco Horizonte S.A.', 'empresa', '[RÉU]'], [', pelos fatos a seguir.\n\n', null],
            ['Em ', null], ['14 de março de 2026', 'data', 'março de 2026'], [', a autora, única professora de libras da ', null], ['Escola Municipal Rui Barbosa', 'local', '[ESCOLA]'], [', teve o crédito negado ao tentar financiar um carro, porque seu nome estava negativado por dívida que nunca contraiu (processo administrativo nº ', null], ['0004567-12.2026.8.12.0017', 'processo', '[PROCESSO]'], [').\n\nO marido da autora, ', null], ['Carlos Matos', 'nome', '[TERCEIRO]'], [', acompanhou as tentativas de solução no atendimento do banco.', null]
        ];
        const KIND = { cidade: 'cidade', cpf: 'CPF', endereco: 'endereço', telefone: 'telefone', email: 'e-mail', empresa: 'nome de empresa', data: 'data exata', local: 'local que identifica', processo: 'número de processo', nome: 'nome' };
        const AUTO = ['cpf', 'telefone', 'email', 'processo'];
        let red = new Set(), checked = false;
        const html = () => T.map((t, i) => t[1] ? '<span class="jk-tok' + (red.has(i) ? ' red' : '') + (checked && !red.has(i) ? ' left' : '') + '" data-i="' + i + '" role="button" tabindex="0" title="' + KIND[t[1]] + '">' + esc(red.has(i) ? t[2] : t[0]) + '</span>' : esc(t[0])).join('').replace(/\n/g, '<br>');
        const plain = () => T.map((t, i) => t[1] && red.has(i) ? t[2] : t[0]).join('');
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Trecho de petição (fictícia)</h4>' +
                '<div class="jk-pet" id="an-pet" style="text-align:left"></div>' +
                '<div class="pf-btns"><button class="btn" id="an-auto"><i class="fa-solid fa-wand-magic-sparkles"></i> detecção automática</button><button class="btn primary" id="an-chk"><i class="fa-solid fa-magnifying-glass"></i> conferir</button><button class="btn" id="an-reset"><i class="fa-solid fa-rotate-left"></i> recomeçar</button><button class="btn" id="an-copy"><i class="fa-regular fa-copy"></i> copiar texto</button></div>' +
                '<div class="pf-box" id="an-msg"></div>' +
              '</div>' +
              '<div class="lab-side"><div class="readout" id="an-out"></div></div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como usar.</strong> Clique em cada trecho que identifica alguém para trocá-lo por um marcador. "Detecção automática" faz o que uma busca por padrões faz: acha CPF, telefone, e-mail e número de processo, mas não nomes nem detalhes que identificam pelo contexto.</div>' +
              '<div class="lab-note"><strong>Identificadores indiretos.</strong> "Única professora de libras" de uma escola numa cidade pequena identifica a autora tanto quanto o nome. Anonimizar é tirar tudo o que leva à pessoa, não só os números.</div>' +
            '</div>';
        function draw() {
            $('#an-pet', root).innerHTML = html();
            const ids = T.map((t, i) => t[1] ? i : -1).filter(i => i >= 0), left = ids.filter(i => !red.has(i));
            $('#an-out', root).innerHTML = cell('Trechos sensíveis', ids.length) + cell('Já trocados', red.size) +
                cell('Situação', !left.length ? '<span class="pf-ok">anonimizado</span>' : checked ? '<span class="pf-bad">ainda identifica</span>' : 'em andamento', true);
            if (checked) $('#an-msg', root).innerHTML = left.length ? P('<b class="pf-bad">Ainda identificam:</b>') + ul(left.map(i => esc(T[i][0]) + ' ' + small('(' + KIND[T[i][1]] + ')'))) : P('<b class="pf-ok"><i class="fa-solid fa-circle-check"></i> Nada do que sobrou leva às pessoas.</b> Mesmo assim, use só a ferramenta aprovada pelo escritório.');
        }
        root.addEventListener('click', e => { const s = e.target.closest('.jk-tok'); if (!s) return; const i = +s.dataset.i; if (red.has(i)) red.delete(i); else red.add(i); draw(); });
        root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('jk-tok')) { e.preventDefault(); e.target.click(); } });
        $('#an-auto', root).addEventListener('click', () => { T.forEach((t, i) => { if (AUTO.includes(t[1])) red.add(i); }); checked = true; draw(); $('#an-msg', root).insertAdjacentHTML('afterbegin', P('A detecção automática trocou CPF, telefone, e-mail e o número do processo. <b>Nomes, empresa, endereço, cidade, escola e data continuaram.</b>')); });
        $('#an-chk', root).addEventListener('click', () => { checked = true; draw(); });
        $('#an-reset', root).addEventListener('click', () => { red = new Set(); checked = false; $('#an-msg', root).innerHTML = P('Clique nos trechos que identificam alguém.'); draw(); });
        $('#an-copy', root).addEventListener('click', e => J.copy(plain(), e.currentTarget));
        $('#an-msg', root).innerHTML = P('Clique nos trechos que identificam alguém.');
        draw();
        return draw;
    }

    /* =====================================================================
       3. MONTE O PEDIDO JURÍDICO
       ===================================================================== */
    function initPedido(root) {
        const PARTS = [
            ['papel', 'Papel', 'fa-user-tie', 'var(--accent)'], ['rito', 'Contexto processual', 'fa-scale-balanced', 'var(--sky)'], ['fatos', 'Fatos', 'fa-file-lines', 'var(--green)'],
            ['tarefa', 'Tarefa', 'fa-bullseye', 'var(--amber)'], ['fontes', 'Fontes', 'fa-book', 'var(--rose)'], ['formato', 'Formato', 'fa-list', 'var(--violet)'],
            ['restr', 'Restrições', 'fa-ban', 'var(--red)'], ['verif', 'Verificação', 'fa-list-check', 'var(--teal)']
        ];
        const SC = {
            trab: { nome: 'Contestação trabalhista (horas extras)',
                papel: 'Você é advogado(a) trabalhista com experiência na defesa de empresas, e escreve de forma objetiva.',
                rito: 'Contexto processual: reclamação trabalhista, rito ordinário, vara do trabalho; contestação escrita a ser apresentada pelo sistema até a audiência.',
                fatos: 'Fatos comprovados (anonimizados): [RECLAMANTE] foi vendedor externo de 2022 a 2026, com roteiro livre, sem registro de ponto e sem controle por aplicativo (docs. 3 e 4). Pede 2 horas extras por dia.',
                tarefa: 'Tarefa: rascunho do tópico de mérito sobre horas extras.',
                fontes: 'Fontes: só a CLT, com o número dos artigos; [VERIFICAR] nos que precisar conferir. Não cite julgados nem súmulas; onde ajudar, [PESQUISAR PRECEDENTE: tema].',
                formato: 'Formato: títulos curtos, parágrafos de até 5 linhas, até 2 páginas.',
                restr: 'Restrições: não acrescente fatos; marque [CONFIRMAR] o que depender de prova.',
                verif: 'No fim, liste as provas a juntar, os argumentos que o reclamante deve usar e o que faltou.' },
            cons: { nome: 'Inicial de consumo (negativação indevida)',
                papel: 'Você é advogado(a) que atua em direito do consumidor e escreve de forma clara.',
                rito: 'Contexto processual: Juizado Especial Cível; petição inicial; valor pretendido abaixo de 20 salários mínimos.',
                fatos: 'Fatos comprovados (anonimizados): [AUTORA] teve o nome negativado por dívida de cartão que nunca contratou (doc. 1); o crédito para financiar um carro foi negado (doc. 2); reclamou no consumidor.gov.br sem solução (doc. 3).',
                tarefa: 'Tarefa: rascunho completo da petição inicial.',
                fontes: 'Fontes: CDC e CPC, com o número dos artigos; [VERIFICAR] nos que precisar conferir. Não cite julgados nem súmulas; onde ajudar, [PESQUISAR PRECEDENTE: tema].',
                formato: 'Formato: endereçamento, qualificação com marcadores, fatos, fundamentos, pedidos numerados, provas, valor da causa; até 4 páginas.',
                restr: 'Restrições: não acrescente fatos; não prometa valores.',
                verif: 'No fim, liste os requisitos atendidos e o que ficou [SEM PROVA].' }
        };
        const on = J.store.get('ped.on', ['tarefa']);
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Seu pedido</h4><div class="pf-box pf-prompt" id="pd-prompt"></div>' +
                '<h4>Rascunho simulado da IA</h4><div class="pf-box pf-resp" id="pd-resp"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Situação</label><select id="pd-sc">' + Object.keys(SC).map(k => '<option value="' + k + '">' + SC[k].nome + '</option>').join('') + '</select></div>' +
                '<div class="ctl"><label>Ligue e desligue as partes do pedido</label>' + J.pills('pd', PARTS, on) + '</div>' +
                '<div class="pf-btns"><button class="btn" id="pd-all"><i class="fa-solid fa-check-double"></i> ligar tudo</button><button class="btn" id="pd-min"><i class="fa-solid fa-eraser"></i> só a tarefa</button><button class="btn" id="pd-copy"><i class="fa-regular fa-copy"></i> copiar</button></div>' +
                '<div class="ctl"><label>Qualidade do rascunho</label><div class="pf-meter"><div id="pd-bar"></div></div></div>' +
                '<div class="readout" id="pd-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>Como ler.</strong> O rascunho à esquerda é um texto escrito para mostrar o efeito de cada parte do pedido: o que a IA costuma fazer quando a informação falta. Nenhum modelo é chamado.</div>' +
              '<div class="lab-note"><strong>Experimente.</strong> Desligue "Fontes" e veja surgir um julgado com número e relator (inventado). Desligue "Contexto processual" na contestação trabalhista e veja o prazo do processo civil aparecer.</div>' +
            '</div>';
        function respHtml(k, has) {
            const out = [], warn = [];
            if (k === 'trab') {
                out.push(has.rito ? 'O pedido de horas extras não procede. O reclamante exercia atividade externa sem controle de jornada, hipótese do art. 62, I, da CLT [VERIFICAR].' : 'Nos termos do art. 335 do CPC, a ré apresenta contestação no prazo de 15 dias. O pedido de horas extras não procede.');
                if (!has.rito) warn.push('Sem o contexto processual, a IA tratou como processo civil (prazo do art. 335 do CPC): na Justiça do Trabalho a defesa vai até a audiência (CLT, art. 847).');
                out.push(has.fatos ? 'Conforme a declaração do gerente e a política de vendas (docs. 3 e 4), o roteiro era livre e não havia registro de ponto nem acompanhamento por aplicativo.' : 'O reclamante tinha ampla liberdade de horário e nunca foi fiscalizado, como é comum nessa função.');
                if (!has.fatos) warn.push('Sem os fatos, a IA afirmou o que "é comum na função", sem documento que prove.');
            } else {
                out.push(has.rito ? 'EXCELENTÍSSIMO SENHOR JUIZ DE DIREITO DO JUIZADO ESPECIAL CÍVEL DA COMARCA DE [COMARCA]' : 'EXCELENTÍSSIMO SENHOR JUIZ DE DIREITO DA VARA CÍVEL DA COMARCA DE [COMARCA]');
                if (!has.rito) warn.push('Sem o contexto, a IA endereçou à vara cível comum, e não ao Juizado Especial.');
                out.push(has.fatos ? 'A autora teve o nome incluído em cadastro de inadimplentes por dívida de cartão que nunca contratou (doc. 1), o que impediu o financiamento de um veículo (doc. 2). Tentou resolver pela plataforma consumidor.gov.br, sem sucesso (doc. 3).' : 'A autora sofreu diversos constrangimentos, foi humilhada em público e perdeu oportunidades de emprego por causa da negativação.');
                if (!has.fatos) warn.push('Sem os fatos, a IA criou constrangimentos e perdas que o caso não tem.');
            }
            out.push(has.fontes ? 'A matéria comporta precedentes dos tribunais [PESQUISAR PRECEDENTE: tema central].' : 'Nesse sentido: TST, RR nº 0001234-00.2024.5.00.0000, Rel. Min. Fulano de Tal, julgado em 10/04/2024 (decisão inventada).');
            if (!has.fontes) warn.push('Sem a parte "fontes", apareceu um julgado com número e relator: inventado. Iria para o processo se ninguém conferisse.');
            if (!has.restr) { out.push('Ademais, o cliente sofreu abalo psicológico grave, com necessidade de tratamento médico.'); warn.push('Sem restrições, a IA acrescentou um fato que não está nos documentos.'); }
            if (has.formato) out.push(small('[texto organizado em tópicos curtos, no tamanho pedido]')); else { out.push(small('[mais 9 páginas de texto contínuo, com repetições]')); warn.push('Sem formato, o texto ficou longo e repetitivo.'); }
            if (has.verif) out.push('<b>Para conferir:</b> ' + (k === 'trab' ? 'juntar a política de vendas e a declaração do gerente; o reclamante deve alegar controle indireto por metas e rotas; falta saber se havia celular corporativo com localização.' : 'requisitos atendidos; [SEM PROVA]: data em que soube da negativação; confirmar se há outras inscrições.'));
            else warn.push('Sem verificação, nada indica o que falta provar.');
            if (!has.papel) warn.push('Sem papel, o tom ficou genérico (diferença pequena, mas soma).');
            if (!has.tarefa) warn.push('Sem a tarefa, a IA não sabe o que entregar.');
            return { html: out.map(x => x.startsWith('<span') ? x : P(x)).join(''), warn };
        }
        function draw() {
            const k = $('#pd-sc', root).value, sc = SC[k];
            J.syncPills(root);
            const has = {}; PARTS.forEach(p => { has[p[0]] = $('#pd-' + p[0], root).checked; });
            J.store.set('ped.on', PARTS.filter(p => has[p[0]]).map(p => p[0]));
            const txt = PARTS.filter(p => has[p[0]]).map(p => sc[p[0]]).join('\n\n') || '(pedido vazio)';
            $('#pd-prompt', root).textContent = has.tarefa || Object.values(has).some(Boolean) ? txt : '(pedido vazio)';
            const r = respHtml(k, has);
            $('#pd-resp', root).innerHTML = r.html;
            const n = PARTS.filter(p => has[p[0]]).length;
            J.meter($('#pd-bar', root), n / PARTS.length);
            $('#pd-out', root).innerHTML = cell('Partes ligadas', n + ' de ' + PARTS.length) + cell('Problemas no rascunho', r.warn.length) + '<div class="wide"><span>O que deu errado</span><b>' + (r.warn.length ? ul(r.warn) : 'nada grave: agora é revisar e conferir') + '</b></div>';
        }
        root.addEventListener('change', draw);
        $('#pd-all', root).addEventListener('click', () => { PARTS.forEach(p => { $('#pd-' + p[0], root).checked = true; }); draw(); });
        $('#pd-min', root).addEventListener('click', () => { PARTS.forEach(p => { $('#pd-' + p[0], root).checked = p[0] === 'tarefa'; }); draw(); });
        $('#pd-copy', root).addEventListener('click', e => J.copy($('#pd-prompt', root).textContent, e.currentTarget));
        draw();
        return draw;
    }

    /* =====================================================================
       4. CALCULADORA DE PRAZOS (estudo)
       ===================================================================== */
    function initPrazos(root) {
        const pad = n => String(n).padStart(2, '0');
        const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
        const fmt = d => pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
        const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
        const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
        const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
        function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
        function holidays(y, o) {
            const H = {}, put = (d, n) => { H[key(d)] = n; };
            [[1, 1, 'Confraternização Universal'], [4, 21, 'Tiradentes'], [5, 1, 'Dia do Trabalho'], [9, 7, 'Independência'], [10, 12, 'Nossa Senhora Aparecida'], [11, 2, 'Finados'], [11, 15, 'Proclamação da República'], [11, 20, 'Consciência Negra'], [12, 25, 'Natal']].forEach(f => put(new Date(y, f[0] - 1, f[1]), f[2]));
            const E = easter(y);
            if (o.carnaval) { put(add(E, -48), 'Carnaval'); put(add(E, -47), 'Carnaval'); }
            if (o.santa) { put(add(E, -3), 'Quinta-feira Santa'); put(add(E, -2), 'Sexta-feira Santa'); }
            if (o.corpus) put(add(E, 60), 'Corpus Christi');
            return H;
        }
        root.innerHTML =
            '<div class="lab-grid">' +
              '<div class="pf-stage">' +
                '<h4>Calendário do prazo</h4><div id="pz-cal"></div>' +
                '<div class="pf-box" id="pz-msg"></div>' +
              '</div>' +
              '<div class="lab-side">' +
                '<div class="ctl"><label>Como você foi intimado</label><select id="pz-mod"><option value="dje">publicação no Diário de Justiça eletrônico (data da disponibilização)</option><option value="dia">data em que a intimação se considera feita (portal, carta juntada, mandado juntado)</option></select></div>' +
                '<div class="ctl"><label>Data</label><input type="date" class="pf-in" id="pz-data"></div>' +
                '<div class="ctl"><label>Prazo</label><select id="pz-dias"><option value="5">5 dias (embargos de declaração)</option><option value="8">8 dias (recursos trabalhistas)</option><option value="10">10 dias (recurso inominado)</option><option value="15" selected>15 dias (contestação, apelação, agravo)</option><option value="30">30 dias (prazo em dobro de 15)</option></select></div>' +
                '<div class="ctl"><label>Também sem expediente no seu tribunal</label>' +
                  '<label style="display:flex;gap:8px;font-weight:500"><input type="checkbox" id="pz-carnaval" checked> segunda e terça de Carnaval</label>' +
                  '<label style="display:flex;gap:8px;font-weight:500"><input type="checkbox" id="pz-santa" checked> quinta e sexta-feira Santa</label>' +
                  '<label style="display:flex;gap:8px;font-weight:500"><input type="checkbox" id="pz-corpus"> Corpus Christi</label></div>' +
                '<div class="ctl"><label>Feriados locais e suspensões (dd/mm/aaaa, separados por vírgula)</label><input class="pf-in" id="pz-loc" placeholder="Ex.: 13/06/2026, 29/06/2026"></div>' +
                '<div class="readout" id="pz-out"></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-under">' +
              '<div class="lab-note"><strong>O que a calculadora considera.</strong> Dias úteis (CPC, art. 219; CLT, art. 775); exclusão do dia do começo; publicação no primeiro dia útil após a disponibilização no DJe e início no primeiro dia útil seguinte (CPC, art. 224, §§ 2º e 3º); feriados nacionais fixos (inclusive 20 de novembro) e as opções marcadas; suspensão de 20 de dezembro a 20 de janeiro (CPC, art. 220; CLT, art. 775-A).</div>' +
              '<div class="lab-note"><strong>Só para estudar.</strong> Ela não conhece o calendário do seu tribunal, portarias, indisponibilidades do sistema nem regras especiais de intimação. No trabalho, use o sistema de prazos do escritório, o calendário oficial e uma segunda conferência nos prazos fatais.</div>' +
            '</div>';
        const S = k => $('#pz-' + k, root);
        const t = new Date(); S('data').value = key(t);
        function calc() {
            const o = { carnaval: S('carnaval').checked, santa: S('santa').checked, corpus: S('corpus').checked };
            const v = S('data').value; if (!v) return null;
            const [yy, mm, dd] = v.split('-').map(Number), d0 = new Date(yy, mm - 1, dd);
            const H = Object.assign({}, holidays(yy - 1, o), holidays(yy, o), holidays(yy + 1, o));
            (S('loc').value.match(/\d{1,2}\/\d{1,2}\/\d{4}/g) || []).forEach(s => { const p = s.split('/').map(Number); H[key(new Date(p[2], p[1] - 1, p[0]))] = 'feriado local'; });
            const susp = d => { const m = d.getMonth() + 1, day = d.getDate(); return (m === 12 && day >= 20) || (m === 1 && day <= 20); };
            const util = d => d.getDay() !== 0 && d.getDay() !== 6 && !H[key(d)];
            const nextUtil = d => { let x = add(d, 1); while (!util(x)) x = add(x, 1); return x; };
            let pub = null, base = d0;
            if (S('mod').value === 'dje') { pub = nextUtil(d0); base = pub; }
            let ini = nextUtil(base);
            while (susp(ini) || !util(ini)) ini = add(ini, 1);
            const n = +S('dias').value, counted = [];
            let x = ini;
            while (counted.length < n) { if (util(x) && !susp(x)) counted.push(new Date(x)); x = add(x, 1); }
            return { d0, pub, ini, fim: counted[counted.length - 1], counted, H, susp, n };
        }
        function draw() {
            const r = calc(); if (!r) return;
            const cnt = {}; r.counted.forEach((d, i) => { cnt[key(d)] = i + 1; });
            const start = new Date(r.d0.getFullYear(), r.d0.getMonth(), 1), end = new Date(r.fim.getFullYear(), r.fim.getMonth() + 1, 0);
            let html = '', m = new Date(start);
            while (m <= end) {
                const y = m.getFullYear(), mo = m.getMonth(), last = new Date(y, mo + 1, 0).getDate();
                html += '<div class="jk-month">' + MES[mo] + ' de ' + y + '</div><div class="jk-cal">' + WD.map(w => '<div class="h">' + w + '</div>').join('');
                for (let i = 0; i < new Date(y, mo, 1).getDay(); i++) html += '<div class="d pad"></div>';
                for (let day = 1; day <= last; day++) {
                    const d = new Date(y, mo, day), k = key(d), we = d.getDay() === 0 || d.getDay() === 6;
                    const cls = ['d']; let lab = '';
                    if (we) { cls.push('off'); }
                    if (r.H[k]) { cls.push('hol'); lab = r.H[k]; }
                    else if (r.susp(d)) { cls.push('sus'); lab = 'suspensão'; }
                    if (cnt[k]) { cls.push('cnt'); lab = 'dia ' + cnt[k] + (r.H[k] ? '' : ''); }
                    if (k === key(r.d0)) { cls.push('ini'); lab = S('mod').value === 'dje' ? 'disponibilização' : 'intimação'; }
                    if (r.pub && k === key(r.pub)) { cls.push('ini'); lab = 'publicação'; }
                    if (k === key(r.fim)) { cls.push('fim'); lab = 'vencimento'; }
                    html += '<div class="' + cls.join(' ') + '"><b>' + day + '</b><small>' + esc(lab) + '</small></div>';
                }
                html += '</div>';
                m = new Date(y, mo + 1, 1);
            }
            S('cal').innerHTML = html;
            const corr = Math.round((r.fim - r.d0) / 864e5);
            S('out').innerHTML = (r.pub ? cell('Publicação', fmt(r.pub)) : '') + cell('Início da contagem', fmt(r.ini)) + cell('Vencimento', '<span class="pf-ok">' + fmt(r.fim) + ' (' + WD[r.fim.getDay()] + ')</span>') + cell('Dias corridos até o fim', corr) +
                cell('Lembrete', 'confira no calendário oficial do tribunal; comprove feriado local no recurso (CPC, art. 1.003, § 6º)', true);
            const passouSusp = r.counted.some((d, i) => i && Math.round((d - r.counted[i - 1]) / 864e5) > 20);
            S('msg').innerHTML = P('Prazo de <b>' + r.n + ' dias úteis</b>: começa em ' + fmt(r.ini) + ' e vence em <b>' + fmt(r.fim) + '</b>.' + (passouSusp ? ' A contagem atravessou a suspensão de fim de ano.' : '')) +
                P(small('Dias em azul: contados. Rosa: feriados. Tracejado: suspensão. Sábados e domingos esmaecidos.'));
        }
        root.addEventListener('input', draw); root.addEventListener('change', draw);
        draw();
        return draw;
    }

    return { init: { citacoes: initCitacoes, anonimizar: initAnonimizar, pedido: initPedido, prazos: initPrazos } };
})();
