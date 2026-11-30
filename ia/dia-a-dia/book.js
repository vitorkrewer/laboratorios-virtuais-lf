/* Livro IA no dia a dia: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'dia-a-dia',
    title: 'IA no dia a dia',
    subtitle: 'Pedir bem, conversar, desconfiar e se proteger, em três voltas',
    icon: 'fa-house-laptop',
    storage: 'ia.dia',
    wikiTitle: 'Wiki de IA no dia a dia',
    labs: [
        { id: 'anatomia', label: 'Monte um prompt', icon: 'fa-puzzle-piece', name: 'Anatomia de um bom pedido' },
        { id: 'iteracao', label: 'Conversa', icon: 'fa-comments', name: 'Ajustar a resposta em rodadas' },
        { id: 'alucinacao', label: 'Invenções', icon: 'fa-magnifying-glass', name: 'Caça às invenções da IA' },
        { id: 'temperatura', label: 'Próxima palavra', icon: 'fa-dice', name: 'A próxima palavra e a temperatura' },
        { id: 'tokens', label: 'Tokens e memória', icon: 'fa-cubes', name: 'Tokens e a memória da conversa' },
        { id: 'privacidade', label: 'O que não colar', icon: 'fa-user-shield', name: 'Dados pessoais e instruções escondidas' }
    ],
    labsIntro: { title: 'Experimentar sem conta e sem chave', text: 'Os simuladores rodam inteiros no seu navegador: nenhum texto sai do seu computador e nenhum modelo de verdade é chamado. As respostas foram escritas para mostrar, lado a lado, o efeito de cada escolha. Depois de entender o efeito aqui, teste no assistente que você usa.' },
    home: {
        eyebrow: 'IA no dia a dia',
        titleHtml: 'A IA não lê pensamentos. <em>Ela lê o que você escreve.</em>',
        lead: 'Assistentes como ChatGPT, Claude, Gemini e Copilot já resolvem tarefas de casa, de estudo e de trabalho, mas a qualidade da resposta depende muito do pedido. Em três voltas de uma espiral: na <strong>primeira</strong>, você entende o que a IA é e faz seus primeiros bons pedidos; na <strong>segunda</strong>, aplica contexto, formato, exemplos e limites; na <strong>terceira</strong>, olha por dentro, protege seus dados e aprende a avaliar respostas.',
        labPitch: 'Monte um pedido bloco a bloco e veja a resposta melhorar, ajuste uma conversa em rodadas, cace as informações inventadas numa resposta, sorteie a próxima palavra com temperatura alta e baixa, veja seu texto virar tokens e descubra o que nunca deve ser colado numa conversa.',
        formulas: [
            { label: 'BOM PEDIDO', tex: '\\text{tarefa} + \\text{contexto} + \\text{formato}' },
            { label: 'POR DENTRO', tex: '\\text{texto} \\to \\text{tokens} \\to P(\\text{próxima})' },
            { label: 'REGRA DE OURO', tex: '\\text{confiar} \\neq \\text{conferir}' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-lightbulb', title: 'Volta 1 · Entender', text: 'O que é um assistente de IA, o primeiro bom pedido, conversar em rodadas e as invenções da IA. Lembrar e entender.', tex: '\\text{tarefa}', href: '#/teoria/o-que-e-ia' },
            { color: 'sky', icon: 'fa-hammer', title: 'Volta 2 · Aplicar', text: 'Contexto, formato, exemplos, papéis e limites, usos em casa, fotos e voz. Aplicar.', tex: '\\text{contexto} + \\text{formato}', href: '#/teoria/contexto' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e avaliar', text: 'Tokens e sorteio da resposta, privacidade e golpes, avaliar respostas. Analisar, avaliar e criar.', tex: 'P(\\text{próxima})', href: '#/teoria/por-dentro' },
            { color: 'amber', icon: 'fa-book-bookmark', title: 'Mitos e projetos', text: 'Mitos para avaliar, projetos para fazer e sua biblioteca pessoal de prompts.', tex: '\\text{confiar} \\neq \\text{conferir}', href: '#/teoria/projetos-ia' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Entender', icon: 'fa-lightbulb' },
        { id: 'v2', title: 'Volta 2 · Aplicar', icon: 'fa-hammer' },
        { id: 'v3', title: 'Volta 3 · Analisar e avaliar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'o-que-e-ia', file: 'content/01-o-que-e-ia.md', group: 'v1', minutes: 15, lab: 'temperatura', title: 'O que é (e o que não é) um assistente de IA', summary: 'Um gerador de texto que prevê palavras, não um buscador nem uma pessoa.' },
        { id: 'primeiro-pedido', file: 'content/02-primeiro-pedido.md', group: 'v1', minutes: 15, lab: 'anatomia', title: 'Seu primeiro bom pedido', summary: 'Diga o que quer, para quê e como quer receber.' },
        { id: 'conversa', file: 'content/03-conversa.md', group: 'v1', minutes: 15, lab: 'iteracao', title: 'Conversar em rodadas', summary: 'Ajustar a resposta, recomeçar quando a conversa se perde.' },
        { id: 'alucinacao', file: 'content/04-alucinacao.md', group: 'v1', minutes: 15, lab: 'alucinacao', title: 'Quando a IA inventa', summary: 'Alucinações: respostas convincentes e erradas, e como desconfiar.' },
        { id: 'contexto', file: 'content/05-contexto.md', group: 'v2', minutes: 20, lab: 'anatomia', title: 'Contexto: quem, para quem e para quê', summary: 'A informação que só você tem faz a resposta servir para você.' },
        { id: 'formato', file: 'content/06-formato.md', group: 'v2', minutes: 20, lab: 'anatomia', title: 'Formato, tamanho e tom', summary: 'Listas, tabelas, passos, tamanho e jeito de falar.' },
        { id: 'exemplos', file: 'content/07-exemplos.md', group: 'v2', minutes: 20, lab: 'iteracao', title: 'Mostre um exemplo', summary: 'Um exemplo vale mais que muitas palavras de descrição.' },
        { id: 'papeis', file: 'content/08-papeis.md', group: 'v2', minutes: 20, lab: 'iteracao', title: 'Papéis e limites', summary: 'Dar um papel ajuda; limites e "diga se não souber" ajudam mais.' },
        { id: 'casa', file: 'content/09-casa.md', group: 'v2', minutes: 25, lab: 'anatomia', title: 'Em casa: cozinha, viagens, estudos e contas', summary: 'Pedidos prontos para adaptar, e onde a IA não substitui um profissional.' },
        { id: 'fotos-voz', file: 'content/10-fotos-voz.md', group: 'v2', minutes: 20, lab: 'privacidade', title: 'Fotos, arquivos e voz', summary: 'Mostrar em vez de descrever, e o cuidado com o que aparece na foto.' },
        { id: 'por-dentro', file: 'content/11-por-dentro.md', group: 'v3', minutes: 25, lab: 'tokens', title: 'Por dentro: tokens, probabilidade e memória', summary: 'Por que a mesma pergunta dá respostas diferentes e a conversa "esquece".' },
        { id: 'privacidade', file: 'content/12-privacidade.md', group: 'v3', minutes: 25, lab: 'privacidade', title: 'Privacidade e segurança', summary: 'O que não colar, golpes com voz e imagem falsas, instruções escondidas.' },
        { id: 'avaliar', file: 'content/13-avaliar.md', group: 'v3', minutes: 25, lab: 'alucinacao', title: 'Avaliar uma resposta', summary: 'Conferir, comparar, pedir crítica e não cair na concordância fácil.' },
        { id: 'projetos-ia', file: 'content/14-projetos-ia.md', group: 'v3', minutes: 30, title: 'Mitos, projetos e sua biblioteca de prompts', summary: 'Avaliar crenças populares e montar seus próprios modelos.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-seedling', color: 'emerald',
            title: 'Primeiros passos',
            duration: '7 dias · ~20 min/dia',
            audience: 'Nunca usou um assistente de IA, ou usa pouco e quer começar do jeito certo.',
            steps: [
                { day: 'Dia 1', chapter: 'o-que-e-ia', lab: 'temperatura', task: 'Leia o capítulo e sorteie a próxima palavra algumas vezes.' },
                { day: 'Dia 2', chapter: 'primeiro-pedido', lab: 'anatomia', task: 'Monte o pedido da festa bloco a bloco.' },
                { day: 'Dia 3', chapter: 'conversa', lab: 'iteracao', task: 'Ajuste uma resposta em três rodadas.' },
                { day: 'Dia 4', chapter: 'alucinacao', lab: 'alucinacao', task: 'Cace as invenções na primeira resposta.' },
                { day: 'Dia 5', chapter: 'contexto', lab: 'anatomia', task: 'Leia as seções 1 e 2 e troque o público do pedido.' },
                { day: 'Dia 6', chapter: 'privacidade', lab: 'privacidade', task: 'Leia a seção 1 e esconda os dados pessoais do texto.' },
                { day: 'Dia 7', chapter: 'projetos-ia', task: 'Avalie os mitos e salve seus três primeiros modelos de prompt.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-route', color: 'sky',
            title: 'O livro inteiro, as três voltas',
            duration: '20 dias · ~30 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'o-que-e-ia', lab: 'temperatura', task: 'O que é um assistente de IA.' },
                { day: 'Dia 2', chapter: 'primeiro-pedido', lab: 'anatomia', task: 'O primeiro bom pedido.' },
                { day: 'Dia 3', chapter: 'conversa', lab: 'iteracao', task: 'Conversar em rodadas.' },
                { day: 'Dia 4', chapter: 'alucinacao', lab: 'alucinacao', task: 'Quando a IA inventa.' },
                { day: 'Dias 5–6', chapter: 'contexto', lab: 'anatomia', task: 'Escreva um pedido com contexto para algo real seu.' },
                { day: 'Dia 7', chapter: 'formato', lab: 'anatomia', task: 'Peça a mesma coisa em três formatos.' },
                { day: 'Dia 8', chapter: 'exemplos', lab: 'iteracao', task: 'Mostre um exemplo do tom que você quer.' },
                { day: 'Dia 9', chapter: 'papeis', lab: 'iteracao', task: 'Dê um papel e um limite.' },
                { day: 'Dias 10–11', chapter: 'casa', lab: 'anatomia', task: 'Adapte dois modelos para a sua casa.' },
                { day: 'Dia 12', chapter: 'fotos-voz', lab: 'privacidade', task: 'Peça ajuda com uma foto, sem dados pessoais nela.' },
                { day: 'Dias 13–14', chapter: 'por-dentro', lab: 'tokens', task: 'Conte tokens e veja a conversa esquecer o começo.' },
                { day: 'Dias 15–16', chapter: 'privacidade', lab: 'privacidade', task: 'Encontre a instrução escondida na página.' },
                { day: 'Dias 17–18', chapter: 'avaliar', lab: 'alucinacao', task: 'Avalie uma resposta com a lista de conferência.' },
                { day: 'Dias 19–20', chapter: 'projetos-ia', task: 'Avalie os mitos e monte sua biblioteca de prompts.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-magnifying-glass', color: 'violet',
            title: 'Aprofundar: voltas 2 e 3',
            duration: '8 dias · ~40 min/dia',
            audience: 'Já usa IA com frequência e quer entender por dentro, proteger dados e avaliar melhor.',
            steps: [
                { day: 'Dia 1', chapter: 'contexto', lab: 'anatomia', task: 'Compare a resposta com e sem contexto.' },
                { day: 'Dia 2', chapter: 'exemplos', lab: 'iteracao', task: 'Use um exemplo para fixar o formato.' },
                { day: 'Dia 3', chapter: 'papeis', lab: 'iteracao', task: 'Peça para a IA dizer quando não souber.' },
                { day: 'Dia 4', chapter: 'por-dentro', lab: 'temperatura', task: 'Explique por que a temperatura baixa repete respostas.' },
                { day: 'Dia 5', chapter: 'por-dentro', lab: 'tokens', task: 'Estime quantos tokens tem um texto seu.' },
                { day: 'Dia 6', chapter: 'privacidade', lab: 'privacidade', task: 'Analise a página com instrução escondida.' },
                { day: 'Dia 7', chapter: 'avaliar', lab: 'alucinacao', task: 'Cace as invenções na resposta mais difícil.' },
                { day: 'Dia 8', chapter: 'projetos-ia', task: 'Avalie os mitos e crie um modelo de prompt reutilizável.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Um assistente de IA como ChatGPT, Claude ou Gemini responde a uma pergunta:', opts: ['buscando a resposta pronta num banco de respostas', 'gerando texto palavra a palavra, a partir de padrões aprendidos em muitos textos', 'pensando e sentindo como uma pessoa', 'copiando sempre da Wikipédia'], correct: 1, chapter: 'o-que-e-ia' },
        { q: 'Para conseguir uma boa resposta, o mais importante é:', opts: ['usar palavras mágicas certas', 'dizer claramente o que quer, para quê e em que formato', 'escrever em inglês', 'escrever o pedido mais curto possível'], correct: 1, chapter: 'primeiro-pedido' },
        { q: 'A primeira resposta não ficou boa. O que costuma funcionar melhor?', opts: ['desistir, porque a IA não sabe', 'repetir exatamente o mesmo pedido', 'dizer o que mudar: mais curto, outro tom, sem tal item', 'escrever tudo em letras maiúsculas'], correct: 2, chapter: 'conversa' },
        { q: 'A IA citou um livro, com autor, ano e página. Isso garante que o livro existe?', opts: ['sim, ela não inventaria detalhes', 'sim, se ela citou a página', 'não: a IA pode inventar referências convincentes; é preciso conferir', 'só se o autor for brasileiro'], correct: 2, chapter: 'alucinacao' },
        { q: 'Para um texto sair no tom certo, mais ajuda:', opts: ['dizer quem vai ler e com que objetivo', 'pedir "faça um texto bom"', 'agradecer muito', 'pedir pressa'], correct: 0, chapter: 'contexto' },
        { q: 'Você quer mensagens no mesmo estilo de uma que você já escreveu. O mais eficiente é:', opts: ['descrever o estilo com muitos adjetivos', 'colar a sua mensagem como exemplo e pedir outras parecidas', 'pedir "no meu estilo", sem mostrar nada', 'não dá para fazer isso'], correct: 1, chapter: 'exemplos' },
        { q: 'A mesma pergunta, feita duas vezes, deu respostas diferentes. O motivo mais provável é que:', opts: ['a IA mudou de opinião', 'cada palavra da resposta é sorteada entre as mais prováveis', 'o sistema está com defeito', 'a IA aprendeu com você entre uma pergunta e outra'], correct: 1, chapter: 'por-dentro' },
        { q: 'Qual destes é mais seguro colar numa conversa com um assistente de IA?', opts: ['uma foto do cartão de crédito', 'sua senha do banco, para ela conferir se é forte', 'um texto seu, sem nomes, documentos ou endereços', 'um exame médico com seu nome completo e CPF'], correct: 2, chapter: 'privacidade' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['o-que-e-ia', 'primeiro-pedido', 'conversa', 'alucinacao'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: o que a IA é, como pedir, como conversar e quando desconfiar. Todo o resto fica mais fácil depois.', extra: 'Faça os simuladores de cada dia: eles mostram em poucos cliques o que o texto explica.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Seus conceitos estão alinhados. Vá para as voltas 2 e 3: por dentro da IA, privacidade e avaliação de respostas.' };
    }
};
