/* Avaliador de prompt: análise por regras, toda no navegador. Procura as 10 partes de um bom pedido,
   dá uma nota (soma dos pesos das partes encontradas), alerta sobre dados sensíveis e trechos sem preencher
   e monta uma versão melhorada com as partes que faltam. Endereço #m=<id> abre um item de "Meus prompts". */
(function () {
    'use strict';
    const K = window.PromptKit, MD = window.MeusDados || null, $ = K.$, esc = K.esc;
    const ST = K.store('ia.avaliador.v1');
    const DIA = '../dia-a-dia/#/teoria/', AV = '../avancado/#/teoria/';
    /* minúsculas e sem acento, com o mesmo comprimento do original (para achar o trecho que comprova cada parte) */
    const fold = s => Array.from(s).map(c => c.normalize('NFD')[0].toLowerCase()).join('');
    const B = '(?:^|[^a-z0-9])', E = '(?=$|[^a-z0-9])';
    const re = (palavras, extra) => new RegExp(B + '(' + palavras + ')' + E + (extra || ''), 'g');

    const PARTES = [
        { id: 'tarefa', nome: 'Tarefa clara', peso: 20, re: re('escreva|crie|monte|faca|explique|resuma|liste|sugira|revise|analise|compare|traduza|gere|elabore|prepare|organize|calcule|planeje|me ajude|ajude|corrija|transforme|reescreva|descreva|proponha|avalie|classifique|identifique|defina|redija|me de|quero que voce|preciso que voce|desenhe|simule|responda|ensine|encontre|recomende|indique|verifique|escrever|criar|montar|fazer|faz|cria|escreve|monta|gera|resume|explica|lista|me manda|me mostra'),
          porque: 'Um verbo de ação diz exatamente o que a IA deve entregar.', add: 'Tarefa: [PREENCHER: o que a IA deve fazer, começando com um verbo, como escreva, compare ou liste].', estude: [DIA + 'primeiro-pedido', 'Seu primeiro bom pedido'] },
        { id: 'contexto', nome: 'Contexto', peso: 15, re: re('contexto|sou|trabalho como|trabalho em|trabalho com|minha empresa|meu negocio|minha loja|estou|tenho|temos|nossa|nosso|situacao|cenario|hoje|atualmente|porque|pois|aconteceu'),
          porque: 'A IA não conhece a sua situação: sem contexto, ela supõe e a resposta fica genérica.', add: 'Contexto: [PREENCHER: quem você é, qual a situação e o que já aconteceu].', estude: [DIA + 'contexto', 'Contexto: quem, para quem e para quê'] },
        { id: 'objetivo', nome: 'Objetivo', peso: 10, re: re('para que|objetivo|meta|a fim de|finalidade|vou usar|sera usado|sera usada|quero conseguir|para eu|para conseguir|para vender|para apresentar|para decidir|para convencer|para aprender|para enviar|para publicar|para postar|com o objetivo'),
          porque: 'Saber para que serve a resposta muda o foco, o tamanho e o tom.', add: 'Objetivo: [PREENCHER: para que você vai usar a resposta].', estude: [DIA + 'contexto', 'Contexto: quem, para quem e para quê'] },
        { id: 'publico', nome: 'Público', peso: 10, re: re('publico|leitor|leitores|destinatario|para quem|cliente|clientes|alunos|criancas|iniciantes|leigos|equipe|diretoria|gestor|chefe|seguidores|usuarios|pacientes|idosos|adolescentes|turma|investidores'),
          porque: 'Escrever para um especialista ou para um iniciante pede vocabulário e exemplos diferentes.', add: 'Público: [PREENCHER: quem vai ler ou usar a resposta].', estude: [DIA + 'contexto', 'Contexto: quem, para quem e para quê'] },
        { id: 'formato', nome: 'Formato e tamanho', peso: 15, re: re('tabela|topicos|lista|itens|paragrafo|paragrafos|palavras|linhas|caracteres|passo a passo|formato|markdown|json|csv|titulo|titulos|subtitulos|secoes|em ate|no maximo|resumo|roteiro|checklist|e-mail|email|carta|post|slides|\\d+ (?:palavras|linhas|itens|topicos|paragrafos|opcoes|versoes|ideias|exemplos|perguntas|frases)'),
          porque: 'Dizer a forma (tabela, tópicos, tamanho) evita respostas longas demais ou difíceis de usar.', add: 'Formato: [PREENCHER: como quer a resposta, por exemplo tabela, 5 tópicos ou até 150 palavras].', estude: [DIA + 'formato', 'Formato, tamanho e tom'] },
        { id: 'tom', nome: 'Tom e linguagem', peso: 5, re: re('tom|linguagem|formal|informal|amigavel|tecnico|didatico|descontraido|empatico|empatica|simples|direto|direta|gentil|firme|profissional|leve|serio|acolhedor'),
          porque: 'O tom define como a mensagem soa para quem recebe.', add: 'Tom: [PREENCHER: por exemplo formal, próximo, direto, acolhedor].', estude: [DIA + 'formato', 'Formato, tamanho e tom'] },
        { id: 'papel', nome: 'Papel da IA', peso: 5, re: re('atue como|aja como|voce e um|voce e uma|seja um|seja uma|assuma o papel|como um especialista|como uma especialista|como um professor|como uma professora|como um consultor|como um redator|como um analista'),
          porque: 'Um papel puxa o vocabulário e os critérios de quem faz aquele trabalho.', add: 'Atue como [PREENCHER: o especialista adequado, por exemplo redator publicitário ou professor de matemática].', estude: [DIA + 'papeis', 'Papéis e limites'] },
        { id: 'exemplos', nome: 'Exemplos', peso: 5, re: re('exemplo|exemplos|por exemplo|como este|neste estilo|referencia|modelo a seguir'),
          porque: 'Um exemplo do que você quer vale mais que muitas explicações.', add: 'Exemplo do que eu gosto: [PREENCHER: cole um texto ou trecho no estilo que você quer].', estude: [DIA + 'exemplos', 'Mostre um exemplo'] },
        { id: 'restricoes', nome: 'Limites e restrições', peso: 10, re: re('nao use|nao invente|nao inclua|nao cite|nao faca|nao mencione|nao ultrapasse|nao escreva|evite|sem jargao|sem termos|sem emojis|sem exageros|apenas|somente|limite|proibido|nunca|ate \\d+'),
          porque: 'Dizer o que não fazer evita invenções, exageros e o que você teria de apagar depois.', add: 'Restrições: não invente dados nem fontes; [PREENCHER: o que mais deve ser evitado].', estude: [AV + 'estrutura', 'Estrutura: seções, marcações e ordem'] },
        { id: 'verificacao', nome: 'Verificação e fontes', peso: 5, re: re('verifique|confira|revise|cite as fontes|cite a fonte|fonte|fontes|se nao souber|se nao tiver certeza|nao tiver certeza|verificar|me pergunte|pergunte|aponte'),
          porque: 'Pedir que a IA sinalize incertezas ou pergunte o que falta reduz respostas inventadas.', add: 'Se faltar informação importante, me faça até 3 perguntas antes de responder. Se não tiver certeza de um dado, marque [VERIFICAR].', estude: [DIA + 'alucinacao', 'Quando a IA inventa'] }
    ];
    const EXEMPLOS = [
        'faz um post sobre minha loja',
        'Escreva um post para o Instagram sobre a promoção de inverno da minha loja de roupas. Quero algo animado.',
        'Atue como redator de redes sociais para pequenos negócios.\nTenho uma loja de roupas femininas em Curitiba e vou fazer uma promoção de inverno de 20 a 30 de junho, com até 30% de desconto em casacos.\nEscreva 3 opções de legenda para um post no Instagram, para mulheres de 30 a 50 anos que já compram na loja, com o objetivo de trazer as clientes à loja física.\nFormato: até 80 palavras cada, com uma chamada para ação no final. Tom próximo e alegre, sem exageros.\nExemplo de legenda que funcionou antes: "Chegou o frio e a vitrine nova também. Vem ver!"\nNão invente preços nem condições além das que eu dei. Se faltar informação, me pergunte antes.'
    ];
    const SENS = [
        [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|\bcpf\s*:?\s*\d{11}\b/i, 'um número de CPF'],
        [/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/, 'um número de CNPJ'],
        [/\b(?:\d[ -]?){15,16}\b/, 'algo que parece número de cartão'],
        [/[\w.+-]+@[\w-]+\.[\w.]+/, 'um endereço de e-mail'],
        [/\(?\b\d{2}\)?\s?9\d{4}[-\s]?\d{4}\b/, 'um número de celular'],
        [/\b(senha|password|token|api[ _-]?key|chave de api|codigo de verificacao)\b\s*[:=]/i, 'uma senha, token ou chave']
    ];

    let cur = '';
    function analisar(txt) {
        const f = fold(txt), words = (txt.match(/\S+/g) || []).length;
        const res = PARTES.map(p => { p.re.lastIndex = 0; const m = p.re.exec(f); if (!m) return { p, ok: false };
            const ini = m.index + m[0].indexOf(m[1]); const a = Math.max(0, ini - 30), b = Math.min(txt.length, ini + m[1].length + 30);
            return { p, ok: true, ev: (a ? '…' : '') + txt.slice(a, ini) + '<<' + txt.slice(ini, ini + m[1].length) + '>>' + txt.slice(ini + m[1].length, b) + (b < txt.length ? '…' : '') }; });
        let nota = res.filter(r => r.ok).reduce((s, r) => s + r.p.peso, 0);
        if (words < 15) nota = Math.min(nota, 35);
        const alertas = [];
        SENS.forEach(([r, nome]) => { if (r.test(f) || r.test(txt)) alertas.push(['err', 'O texto parece conter ' + nome + '. Remova ou troque por um dado fictício antes de enviar para a IA.']); });
        const tr = Array.from(new Set((txt.match(/\[[^\]\n]{1,90}\]/g) || []).filter(x => !/^\[[A-ZÀ-Ý0-9 ]+(:.*)?\]$/.test(x))));
        if (tr.length) alertas.push(['warn', 'Há trechos entre colchetes para preencher: ' + tr.slice(0, 6).join(', ') + (tr.length > 6 ? '…' : '') + '.']);
        const pend = (txt.match(/\[(PREENCHER|INSERIR)[^\]]*\]/g) || []).length;
        if (pend) alertas.push(['warn', pend + (pend === 1 ? ' marcação [PREENCHER] ainda não foi completada.' : ' marcações [PREENCHER] ainda não foram completadas.')]);
        if (words && words < 15) alertas.push(['warn', 'Pedido muito curto (' + words + ' palavras). A resposta tende a ser genérica: diga para quem é, para quê e como quer a resposta.']);
        if (/(^|[^a-z])(algo|alguma coisa|umas coisas|qualquer coisa|bem legal|tipo assim|coisas do tipo)([^a-z]|$)/.test(f)) alertas.push(['info', 'Há palavras vagas, como "algo" ou "alguma coisa". Troque por um pedido concreto.']);
        if (/(texto abaixo|documento|arquivo|planilha|anexo|segue abaixo|o seguinte texto|este texto)/.test(f) && words < 60) alertas.push(['info', 'Você cita um material. Lembre de colar o conteúdo junto: a IA não vê arquivos que você não enviou.']);
        const verbos = (f.match(PARTES[0].re) || []).length;
        if (verbos >= 6) alertas.push(['info', 'Muitos pedidos ao mesmo tempo. Considere dividir em etapas: primeiro o plano, depois cada parte.']);
        return { res, nota, alertas, words };
    }
    function faixa(n) { return n >= 85 ? ['Excelente', 'ok'] : n >= 65 ? ['Bom', 'ok'] : n >= 40 ? ['Bom começo', 'mid'] : ['Precisa de mais detalhes', 'low']; }
    function melhorada(txt, A) {
        const falta = A.res.filter(r => !r.ok).map(r => r.p);
        if (!txt.trim()) return '';
        const papel = falta.find(p => p.id === 'papel'), resto = falta.filter(p => p.id !== 'papel' && p.id !== 'tarefa');
        return (papel ? papel.add + '\n\n' : '') + txt.trim() + (resto.length ? '\n\n' + resto.map(p => p.add).join('\n') : '');
    }
    function render() {
        const txt = cur, A = analisar(txt), fx = faixa(A.nota), vazio = !txt.trim();
        $('#avCnt').textContent = vazio ? '' : A.words + ' palavras · ~' + Math.round(txt.length / 4) + ' tokens';
        $('#avScore').innerHTML = vazio ? '<div class="av-empty"><i class="fa-solid fa-gauge-high"></i><p>Cole um prompt ao lado ou teste com um dos exemplos para ver a análise.</p></div>' :
            '<div class="av-num ' + fx[1] + '"><b>' + A.nota + '</b><span>de 100</span></div><div class="av-sc"><strong>' + fx[0] + '</strong>' +
            '<div class="av-bar" role="img" aria-label="Nota ' + A.nota + ' de 100"><i style="width:' + A.nota + '%"></i></div>' +
            '<p>' + A.res.filter(r => r.ok).length + ' de 10 partes encontradas.' + (A.nota < 85 ? ' Acrescente as que faltam e veja a nota subir.' : ' Agora confira a resposta da IA com o <a href="../como-usar/#conferir">checklist</a>.') + '</p></div>';
        const al = $('#avAlerts');
        al.hidden = vazio || !A.alertas.length;
        al.innerHTML = '<h3><i class="fa-solid fa-triangle-exclamation"></i>Atenção</h3>' + A.alertas.map(a => '<p class="av-al ' + a[0] + '">' + esc(a[1]) + '</p>').join('');
        $('#avList').innerHTML = A.res.map(r => '<div class="av-it ' + (r.ok ? 'ok' : 'no') + '"><i class="fa-solid ' + (r.ok ? 'fa-circle-check' : 'fa-circle-plus') + '"></i><div>' +
            '<b>' + esc(r.p.nome) + ' <small>' + r.p.peso + ' pts</small></b>' +
            (r.ok ? '<span class="av-ev">' + esc(r.ev).replace('&lt;&lt;', '<mark>').replace('&gt;&gt;', '</mark>') + '</span>' :
                '<span>' + esc(r.p.porque) + ' <a href="' + r.p.estude[0] + '">Estude: ' + esc(r.p.estude[1]) + '</a></span>' + (vazio ? '' : '<button type="button" class="btn small ghost" data-add="' + r.p.id + '"><i class="fa-solid fa-plus"></i> Acrescentar</button>')) +
            '</div></div>').join('');
        $('#avMelhor').textContent = melhorada(txt, A) || 'Cole um prompt para ver a versão melhorada.';
        $('#avMelhorBox').hidden = vazio || A.nota >= 100;
        ['#avCopy', '#avSave', '#avClear'].forEach(s => { $(s).disabled = vazio; });
        $('#avSave').hidden = !MD;
    }
    let tSave;
    function setTxt(t, focar) { cur = t; $('#avTxt').value = t; render(); ST.set({ texto: t }); if (focar) $('#avTxt').focus(); }
    function start() {
        cur = (ST.get({}) || {}).texto || '';
        const m = location.hash.match(/^#m=([\w-]+)$/);
        if (m && MD) { const it = MD.meus().find(x => x.id === m[1]); if (it) cur = it.texto; history.replaceState(null, '', location.pathname); }
        $('#avTxt').value = cur; render();
        $('#avTxt').addEventListener('input', e => { cur = e.target.value; render(); clearTimeout(tSave); tSave = setTimeout(() => ST.set({ texto: cur }), 400); });
        document.querySelector('.av-ex').addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (b) setTxt(EXEMPLOS[+b.dataset.ex]); });
        $('#avList').addEventListener('click', e => {
            const b = e.target.closest('[data-add]'); if (!b) return;
            const p = PARTES.find(x => x.id === b.dataset.add);
            setTxt(p.id === 'papel' ? p.add + '\n' + cur.trim() : cur.replace(/\s*$/, '') + '\n' + p.add, true);
            const ta = $('#avTxt'), i = ta.value.indexOf('[PREENCHER'); if (i >= 0) { ta.setSelectionRange(i, ta.value.indexOf(']', i) + 1); }
        });
        $('#avCopy').addEventListener('click', () => K.copy(cur, 'Prompt copiado. Cole numa conversa nova com a IA.'));
        $('#avClear').addEventListener('click', () => setTxt('', true));
        $('#avSave').addEventListener('click', () => {
            if (!MD) return;
            const titulo = cur.trim().split('\n')[0].replace(/^(atue como|aja como)[^.]*\.\s*/i, '').slice(0, 70) || 'Prompt do Avaliador';
            MD.guardarPrompt({ titulo, texto: cur, pasta: 'Avaliador', origem: { tipo: 'avaliador' } });
            K.toast('Guardado em Minha área > Meus prompts.');
        });
        $('#avMCopy').addEventListener('click', () => K.copy($('#avMelhor').textContent, 'Versão melhorada copiada. Complete os [PREENCHER] antes de enviar.'));
        $('#avMUse').addEventListener('click', () => { setTxt($('#avMelhor').textContent, true); window.scrollTo({ top: 0 }); K.toast('Agora complete os trechos [PREENCHER].'); });
        if (MD) MD.lembrete('../');
    }
    start();
})();
