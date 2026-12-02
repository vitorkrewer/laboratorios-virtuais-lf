/* Livro IA na prática jurídica: configuração, capítulos (três partes, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'ia-juridica',
    title: 'IA na prática jurídica',
    subtitle: 'Ler, pesquisar, redigir e revisar com IA, sem citação inventada e sem expor o cliente',
    icon: 'fa-scale-balanced',
    storage: 'jur.ia',
    wikiTitle: 'Wiki de IA na prática jurídica',
    labs: [
        { id: 'citacoes', label: 'Caça à citação', icon: 'fa-magnifying-glass', name: 'Caça à citação inventada' },
        { id: 'anonimizar', label: 'Anonimizador', icon: 'fa-user-secret', name: 'Anonimizador de documento' },
        { id: 'pedido', label: 'Pedido jurídico', icon: 'fa-puzzle-piece', name: 'Monte o pedido jurídico' },
        { id: 'prazos', label: 'Prazos', icon: 'fa-calendar-days', name: 'Calculadora de prazos (estudo)' }
    ],
    labsIntro: { title: 'Treinar o olhar antes de usar no processo', text: 'Tudo roda no seu navegador: nada do que você digita é enviado e nenhuma IA de verdade é chamada. As peças, os nomes e os julgados são fictícios, criados para o exercício. A calculadora de prazos aplica as regras gerais para você estudar; no trabalho, use o sistema de prazos e o calendário oficial do seu tribunal.' },
    home: {
        eyebrow: 'IA na prática jurídica',
        titleHtml: 'A IA rascunha e organiza. <em>Quem confere e assina é você.</em>',
        lead: 'Para estudantes de Direito e advogados que querem ganhar tempo na leitura, na pesquisa e na redação sem cair nos erros que já renderam multas em tribunais. Em três partes: na <strong>primeira</strong>, por que a IA inventa jurisprudência, o sigilo e a LGPD e o pedido jurídico bem feito; na <strong>segunda</strong>, ler autos e contratos, pesquisar, redigir, controlar prazos e falar com clientes; na <strong>terceira</strong>, revisar como a parte contrária, as regras da OAB e do CNJ e como estudar para a OAB.',
        labPitch: 'Cace as citações inventadas numa apelação, anonimize uma petição de verdade (não só os números), ligue e desligue as partes de um pedido jurídico e conte um prazo em dias úteis com feriados e a suspensão de fim de ano.',
        formulas: [
            { label: 'CONFERÊNCIA', tex: '\\text{fatos} \\to \\text{direito} \\to \\text{estratégia}' },
            { label: 'CITAÇÃO', tex: '\\text{só o que você abriu na fonte}' },
            { label: 'REGRA DE OURO', tex: '\\text{IA rascunha} \\to \\text{você assina}' }
        ],
        mapKicker: 'As partes do livro',
        mapTitle: 'Do pedido certo à peça conferida',
        map: [
            { color: 'emerald', icon: 'fa-seedling', title: 'Parte 1 · Fundamentos', text: 'Onde a IA ajuda, jurisprudência inventada, sigilo e LGPD, o pedido jurídico. Lembrar e entender.', tex: '\\text{rito} + \\text{fatos}', href: '#/teoria/ia-no-direito' },
            { color: 'sky', icon: 'fa-briefcase', title: 'Parte 2 · Na rotina', text: 'Ler autos e contratos, pesquisar, redigir, prazos, clientes. Aplicar.', tex: '\\text{página ou não foi}', href: '#/teoria/ler-documentos' },
            { color: 'violet', icon: 'fa-gavel', title: 'Parte 3 · Avaliar', text: 'Revisão adversarial, regras da OAB e do CNJ, estudar para a OAB. Analisar e avaliar.', tex: '\\text{você assina}', href: '#/teoria/revisao-adversarial' }
        ]
    },
    groups: [
        { id: 'p1', title: 'Parte 1 · Fundamentos', icon: 'fa-seedling' },
        { id: 'p2', title: 'Parte 2 · Na rotina', icon: 'fa-briefcase' },
        { id: 'p3', title: 'Parte 3 · Avaliar', icon: 'fa-gavel' }
    ],
    chapters: [
        { id: 'ia-no-direito', file: 'content/01-ia-no-direito.md', group: 'p1', minutes: 15, lab: 'pedido', title: 'IA no Direito: onde ajuda e onde não entra', summary: 'Tarefas que dá para delegar, erros típicos e por que a assinatura muda tudo.' },
        { id: 'alucinacao-juridica', file: 'content/02-alucinacao-juridica.md', group: 'p1', minutes: 20, lab: 'citacoes', title: 'Jurisprudência inventada: o erro que mais custa', summary: 'Por que a IA inventa julgados, o que os tribunais já fizeram e como conferir.' },
        { id: 'sigilo-lgpd', file: 'content/03-sigilo-lgpd.md', group: 'p1', minutes: 20, lab: 'anonimizar', title: 'Sigilo profissional, LGPD e ferramentas', summary: 'Colar é tratar dados: anonimizar de verdade e escolher a ferramenta certa.' },
        { id: 'pedido-juridico', file: 'content/04-pedido-juridico.md', group: 'p1', minutes: 20, lab: 'pedido', title: 'O pedido jurídico: as partes que a IA não adivinha', summary: 'Papel, rito, fatos, tarefa, fontes, formato, restrições e verificação.' },
        { id: 'ler-documentos', file: 'content/05-ler-documentos.md', group: 'p2', minutes: 20, title: 'Ler autos, contratos e documentos com IA', summary: 'Resumo, linha do tempo e quadro de pedidos, sempre com a página.' },
        { id: 'pesquisa', file: 'content/06-pesquisa.md', group: 'p2', minutes: 20, lab: 'citacoes', title: 'Pesquisa de jurisprudência: a IA planeja, você busca', summary: 'Planejar a busca, a força dos precedentes e comparar o inteiro teor.' },
        { id: 'redigir-revisar', file: 'content/07-redigir-revisar.md', group: 'p2', minutes: 25, lab: 'pedido', title: 'Redigir e revisar peças com IA', summary: 'Estrutura primeiro, uma parte por vez, estilo do escritório e revisão com critérios.' },
        { id: 'prazos', file: 'content/08-prazos.md', group: 'p2', minutes: 20, lab: 'prazos', title: 'Prazos: por que a IA não conta por você', summary: 'Dias úteis, publicação no DJe, suspensão de fim de ano e feriados locais.' },
        { id: 'clientes-contratos', file: 'content/09-clientes-contratos.md', group: 'p2', minutes: 20, title: 'Clientes e contratos: clareza sem promessas', summary: 'Explicar decisões sem juridiquês, primeira conversa e análise de contratos.' },
        { id: 'revisao-adversarial', file: 'content/10-revisao-adversarial.md', group: 'p3', minutes: 20, lab: 'pedido', title: 'Revisão adversarial: a IA como parte contrária', summary: 'Três leituras (parte contrária, juízo e estilo) e como transformar crítica em ajuste.' },
        { id: 'regras-politica', file: 'content/11-regras-politica.md', group: 'p3', minutes: 20, title: 'Regras, responsabilidade e a política do escritório', summary: 'Recomendações da OAB, Resolução CNJ nº 615/2025 e uma política de uma página.' },
        { id: 'estudar-oab', file: 'content/12-estudar-oab.md', group: 'p3', minutes: 20, title: 'Estudar Direito e para a OAB com IA', summary: 'Tutor que pergunta, explicação do erro na 1ª fase e correção com espelho na 2ª.' }
    ],
    paths: [
        {
            id: 'seguro-5', icon: 'fa-shield-halved', color: 'emerald',
            title: 'Usar IA no escritório com segurança',
            duration: '5 dias · ~25 min/dia',
            audience: 'Advogados e estagiários que já usam ou vão começar a usar IA e não querem correr riscos.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-no-direito', task: 'Leia o capítulo e liste três tarefas suas de sinal verde.' },
                { day: 'Dia 2', chapter: 'alucinacao-juridica', lab: 'citacoes', task: 'Cace as citações inventadas e monte o seu roteiro de conferência.' },
                { day: 'Dia 3', chapter: 'sigilo-lgpd', lab: 'anonimizar', task: 'Anonimize a petição do simulador e depois um documento seu, numa cópia.' },
                { day: 'Dia 4', chapter: 'pedido-juridico', lab: 'pedido', task: 'Monte o pedido completo e guarde como modelo.' },
                { day: 'Dia 5', chapter: 'regras-politica', task: 'Escreva a política de uma página e combine com a equipe.' }
            ]
        },
        {
            id: 'completo-12', icon: 'fa-route', color: 'sky',
            title: 'O livro inteiro',
            duration: '12 dias · ~25 min/dia',
            audience: 'Quer estudar tudo, na ordem, e sair com um kit de pedidos e uma política de uso.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-no-direito', task: 'Onde a IA ajuda e onde não entra.' },
                { day: 'Dia 2', chapter: 'alucinacao-juridica', lab: 'citacoes', task: 'Jurisprudência inventada.' },
                { day: 'Dia 3', chapter: 'sigilo-lgpd', lab: 'anonimizar', task: 'Sigilo e LGPD.' },
                { day: 'Dia 4', chapter: 'pedido-juridico', lab: 'pedido', task: 'O pedido jurídico.' },
                { day: 'Dia 5', chapter: 'ler-documentos', task: 'Resuma uma peça com páginas.' },
                { day: 'Dia 6', chapter: 'pesquisa', task: 'Planeje uma pesquisa e compare dois acórdãos que você buscou.' },
                { day: 'Dia 7', chapter: 'redigir-revisar', task: 'Redija uma peça em etapas.' },
                { day: 'Dia 8', chapter: 'prazos', lab: 'prazos', task: 'Conte três prazos e confira no calendário do tribunal.' },
                { day: 'Dia 9', chapter: 'clientes-contratos', task: 'Explique uma decisão ao cliente sem prometer resultado.' },
                { day: 'Dia 10', chapter: 'revisao-adversarial', task: 'Faça as três leituras de uma peça sua.' },
                { day: 'Dia 11', chapter: 'regras-politica', task: 'Escreva a política do escritório.' },
                { day: 'Dia 12', chapter: 'estudar-oab', task: 'Monte a sua rotina de estudo com IA.' }
            ]
        },
        {
            id: 'estudante-5', icon: 'fa-graduation-cap', color: 'violet',
            title: 'Estudante de Direito e OAB',
            duration: '5 dias · ~25 min/dia',
            audience: 'Graduação e preparação para o Exame de Ordem.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-no-direito', task: 'O que a IA faz bem e onde erra.' },
                { day: 'Dia 2', chapter: 'alucinacao-juridica', lab: 'citacoes', task: 'Por que nunca citar o que você não abriu.' },
                { day: 'Dia 3', chapter: 'prazos', lab: 'prazos', task: 'As regras de contagem que caem na prova.' },
                { day: 'Dia 4', chapter: 'estudar-oab', task: 'Corrija uma questão da 1ª fase com a explicação do erro.' },
                { day: 'Dia 5', chapter: 'revisao-adversarial', task: 'Peça a correção de uma peça sua como examinador.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'A IA sugeriu um julgado do STJ com número, relator e data. O que fazer antes de citar?', opts: ['citar, porque o formato está correto', 'perguntar à IA se o julgado existe', 'abrir o inteiro teor no site do STJ e conferir o trecho', 'citar só a ementa'], correct: 2, chapter: 'alucinacao-juridica' },
        { q: 'Você trocou o nome do cliente por "Autor" e manteve o número do processo. O documento:', opts: ['está anonimizado', 'ainda identifica as partes', 'pode ir para qualquer ferramenta', 'está em segredo de justiça'], correct: 1, chapter: 'sigilo-lgpd' },
        { q: 'Qual informação, se faltar no pedido, mais compromete o rascunho de uma peça?', opts: ['o tom', 'o rito e a fase processual', 'o tamanho da fonte', 'o nome do escritório'], correct: 1, chapter: 'pedido-juridico' },
        { q: 'No resumo dos autos feito pela IA, o que é indispensável?', opts: ['a página de cada informação', 'muitos adjetivos', 'a opinião sobre as chances de êxito', 'o resumo em uma linha'], correct: 0, chapter: 'ler-documentos' },
        { q: 'Uma decisão foi disponibilizada no DJe numa segunda-feira, sem feriados na semana. O prazo começa:', opts: ['na segunda', 'na terça', 'na quarta', 'na quinta'], correct: 2, chapter: 'prazos' },
        { q: 'Na mensagem ao cliente sobre uma decisão, a IA deve ser orientada a:', opts: ['garantir o resultado do recurso', 'explicar o que foi decidido e o que vem a seguir, sem promessas', 'usar termos técnicos', 'omitir os riscos'], correct: 1, chapter: 'clientes-contratos' },
        { q: 'Para receber uma crítica real da sua peça, o melhor pedido é:', opts: ['"minha peça está boa?"', '"aja como a parte contrária e aponte os 5 pontos mais fracos, com o trecho"', '"dê uma nota"', '"melhore o texto"'], correct: 1, chapter: 'revisao-adversarial' },
        { q: 'A Resolução CNJ nº 615/2025 regula:', opts: ['o uso de IA por advogados', 'o uso e a governança de IA no Poder Judiciário', 'a publicidade da advocacia', 'o Exame de Ordem'], correct: 1, chapter: 'regras-politica' }
    ],
    recommend(score, total, needs) {
        const base = needs.some(c => ['alucinacao-juridica', 'sigilo-lgpd', 'pedido-juridico'].includes(c));
        if (score <= 4 || base) return { path: 'seguro-5', msg: 'Comece pelos fundamentos: citações conferidas, dados protegidos e o pedido certo evitam os erros mais caros.', extra: 'Os simuladores de cada capítulo rodam no navegador, com peças fictícias.' };
        if (needs.includes('prazos')) return { path: 'estudante-5', msg: 'Revise as regras de contagem de prazos e treine com a calculadora antes de seguir.' };
        return { path: 'completo-12', msg: 'Boa base. Siga o livro inteiro e saia com um kit de pedidos e uma política de uso.' };
    }
};
