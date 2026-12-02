/* Livro Professor + IA: configuração, capítulos (quatro partes, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'ia-docente',
    title: 'Professor + IA',
    subtitle: 'Planejar, avaliar, adaptar e engajar em menos tempo',
    icon: 'fa-wand-magic-sparkles',
    storage: 'prof.ia',
    wikiTitle: 'Wiki do Professor + IA',
    labs: [
        { id: 'pedido', label: 'Pedido de aula', icon: 'fa-puzzle-piece', name: 'Monte o pedido de aula' },
        { id: 'bncc', label: 'Códigos da BNCC', icon: 'fa-barcode', name: 'Leitor de códigos da BNCC' },
        { id: 'questoes', label: 'Revisor de questões', icon: 'fa-list-ol', name: 'Revisor de questões' },
        { id: 'rubrica', label: 'Rubrica', icon: 'fa-table-cells', name: 'Montador de rubrica' },
        { id: 'adaptar', label: 'Adaptar texto', icon: 'fa-universal-access', name: 'Adaptador de texto' },
        { id: 'gamificacao', label: 'Trilha gamificada', icon: 'fa-trophy', name: 'Monte uma trilha gamificada' }
    ],
    labsIntro: { title: 'Ferramentas que rodam no seu navegador', text: 'Nada do que você digita aqui sai do seu aparelho e nenhuma IA de verdade é chamada. Algumas ferramentas mostram, lado a lado, o efeito de cada escolha num pedido; outras você usa de verdade: o leitor de códigos da BNCC, o montador de rubrica e o adaptador de texto geram um resultado para copiar. Depois de entender aqui, use o pedido no assistente de IA da sua escola.' },
    home: {
        eyebrow: 'Professor + IA',
        titleHtml: 'A IA prepara o rascunho. <em>Você decide o que serve para a sua turma.</em>',
        lead: 'Este livro é para quem quer reduzir o tempo gasto com burocracia e preparação de aulas sem perder qualidade pedagógica. São quatro partes curtas: na <strong>primeira</strong>, você aprende o pedido certo e os cuidados com os dados dos alunos; na <strong>segunda</strong>, planeja pela BNCC, cria provas com gabarito comentado e rubricas; na <strong>terceira</strong>, adapta textos, atividades e avaliações para alunos com dislexia, TDAH e TEA; na <strong>quarta</strong>, cria apresentações interativas, quizzes e trilhas com ferramentas gratuitas.',
        labPitch: 'Ligue as partes de um pedido de aula e veja a resposta melhorar, decifre códigos da BNCC, encontre os defeitos de uma questão, monte uma rubrica pronta, veja um texto ficar acessível e equilibre jogo e aprendizagem numa trilha.',
        formulas: [
            { label: 'O PEDIDO DO PROFESSOR', tex: '\\text{turma} + \\text{objetivo} + \\text{formato}' },
            { label: 'ADAPTAR', tex: '\\text{mesmo objetivo}, \\text{outro caminho}' },
            { label: 'REGRA DE OURO', tex: '\\text{rascunho da IA} + \\text{seu olhar}' }
        ],
        mapKicker: 'As partes do livro',
        mapTitle: 'Do primeiro pedido à aula que engaja',
        map: [
            { color: 'emerald', icon: 'fa-seedling', title: 'Parte 1 · Começar', text: 'O que a IA faz pelo professor, o pedido certo, dados dos alunos e que ferramenta usar. Lembrar e entender.', tex: '\\text{turma} + \\text{objetivo}', href: '#/teoria/ia-escola' },
            { color: 'sky', icon: 'fa-clipboard-list', title: 'Parte 2 · Planejar e avaliar', text: 'Planos alinhados à BNCC, sequências, banco de questões com gabarito comentado e rubricas. Aplicar.', tex: '\\text{BNCC} \\to \\text{aula}', href: '#/teoria/plano-bncc' },
            { color: 'violet', icon: 'fa-universal-access', title: 'Parte 3 · Incluir', text: 'Textos, atividades e avaliações adaptadas para dislexia, TDAH e TEA. Analisar.', tex: '\\text{mesmo objetivo}', href: '#/teoria/adaptar-textos' },
            { color: 'amber', icon: 'fa-trophy', title: 'Parte 4 · Engajar', text: 'Canva Educação com IA, quizzes, gamificação e trilhas, e a sua rotina semanal. Avaliar e criar.', tex: '\\text{jogo} + \\text{feedback}', href: '#/teoria/canva' }
        ]
    },
    groups: [
        { id: 'p1', title: 'Parte 1 · Começar', icon: 'fa-seedling' },
        { id: 'p2', title: 'Parte 2 · Planejar e avaliar', icon: 'fa-clipboard-list' },
        { id: 'p3', title: 'Parte 3 · Incluir', icon: 'fa-universal-access' },
        { id: 'p4', title: 'Parte 4 · Engajar', icon: 'fa-trophy' }
    ],
    chapters: [
        { id: 'ia-escola', file: 'content/01-ia-escola.md', group: 'p1', minutes: 15, lab: 'pedido', title: 'O que a IA faz (e não faz) pelo professor', summary: 'Onde ela economiza tempo, onde erra e quem continua decidindo.' },
        { id: 'pedido-professor', file: 'content/02-pedido-professor.md', group: 'p1', minutes: 20, lab: 'pedido', title: 'O pedido do professor', summary: 'Turma, objetivo, tempo, recursos e formato: o que a IA não tem como adivinhar.' },
        { id: 'cuidados', file: 'content/03-cuidados.md', group: 'p1', minutes: 20, title: 'Dados dos alunos, autoria e conferência', summary: 'O que nunca colar, como anonimizar e como conferir antes de usar.' },
        { id: 'ferramentas', file: 'content/04-ferramentas.md', group: 'p1', minutes: 15, title: 'Que ferramenta usar para quê', summary: 'Assistente de conversa, NotebookLM, Canva Educação e agentes no computador.' },
        { id: 'plano-bncc', file: 'content/05-plano-bncc.md', group: 'p2', minutes: 25, lab: 'bncc', title: 'Planos de aula alinhados à BNCC', summary: 'Ler um código de habilidade, pedir o plano e conferir no documento oficial.' },
        { id: 'sequencia', file: 'content/06-sequencia.md', group: 'p2', minutes: 20, lab: 'pedido', title: 'Sequência didática e planejamento do bimestre', summary: 'Várias aulas com progressão, do diagnóstico à produção final.' },
        { id: 'banco-questoes', file: 'content/07-banco-questoes.md', group: 'p2', minutes: 25, lab: 'questoes', title: 'Banco de questões com gabarito comentado', summary: 'Questões por nível de dificuldade, distratores que ensinam e revisão antes de aplicar.' },
        { id: 'rubricas', file: 'content/08-rubricas.md', group: 'p2', minutes: 20, lab: 'rubrica', title: 'Rubricas e correção com feedback', summary: 'Critérios observáveis, níveis claros e devolutiva que faz o aluno avançar.' },
        { id: 'adaptar-textos', file: 'content/09-adaptar-textos.md', group: 'p3', minutes: 25, lab: 'adaptar', title: 'Adaptar textos: leitura acessível e dislexia', summary: 'Frases curtas, vocabulário, formatação e apoio visual, sem empobrecer o conteúdo.' },
        { id: 'adaptar-atividades', file: 'content/10-adaptar-atividades.md', group: 'p3', minutes: 25, lab: 'adaptar', title: 'Atividades e avaliações adaptadas: TDAH e TEA', summary: 'Mesmo objetivo, outro caminho: passos, previsibilidade, tempo e forma de resposta.' },
        { id: 'canva', file: 'content/11-canva.md', group: 'p4', minutes: 20, title: 'Canva Educação com IA', summary: 'Apresentações interativas, materiais visuais e atividades em poucos minutos, de graça.' },
        { id: 'quizzes', file: 'content/12-quizzes.md', group: 'p4', minutes: 20, lab: 'gamificacao', title: 'Quizzes e gamificação que ensinam', summary: 'Pontos não bastam: desafio, feedback imediato e chance de tentar de novo.' },
        { id: 'trilhas-aprendizagem', file: 'content/13-trilhas-aprendizagem.md', group: 'p4', minutes: 20, lab: 'gamificacao', title: 'Trilhas de aprendizagem', summary: 'Etapas, escolhas e pontos de checagem para cada aluno avançar no seu ritmo.' },
        { id: 'rotina', file: 'content/14-rotina.md', group: 'p4', minutes: 25, title: 'Sua rotina com IA: kit, tempo ganho e mitos', summary: 'Uma semana de trabalho com IA, como medir o tempo economizado e o que é mito.' }
    ],
    paths: [
        {
            id: 'semana-1', icon: 'fa-bolt', color: 'emerald',
            title: 'Primeira semana com IA',
            duration: '5 dias · ~20 min/dia',
            audience: 'Nunca usou IA para trabalhar, ou usa pouco, e quer resultado já nesta semana.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-escola', task: 'Leia o capítulo e anote as três tarefas que mais tomam seu tempo.' },
                { day: 'Dia 2', chapter: 'pedido-professor', lab: 'pedido', task: 'Monte o pedido de aula bloco a bloco e copie o modelo.' },
                { day: 'Dia 3', chapter: 'cuidados', task: 'Faça a lista do que nunca colar e teste a anonimização num texto seu.' },
                { day: 'Dia 4', chapter: 'banco-questoes', lab: 'questoes', task: 'Gere uma lista de exercícios com gabarito e revise com o revisor de questões.' },
                { day: 'Dia 5', chapter: 'rotina', task: 'Monte seu kit de cinco pedidos e marque quanto tempo economizou.' }
            ]
        },
        {
            id: 'completo-12', icon: 'fa-route', color: 'sky',
            title: 'O livro inteiro, as quatro partes',
            duration: '12 dias · ~30 min/dia',
            audience: 'Quer estudar tudo, na ordem, e sair com um kit completo de pedidos e materiais.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-escola', task: 'O que a IA faz pelo professor.' },
                { day: 'Dia 2', chapter: 'pedido-professor', lab: 'pedido', task: 'O pedido do professor.' },
                { day: 'Dia 3', chapter: 'cuidados', task: 'Dados dos alunos e conferência.' },
                { day: 'Dia 4', chapter: 'ferramentas', task: 'Escolha suas ferramentas.' },
                { day: 'Dia 5', chapter: 'plano-bncc', lab: 'bncc', task: 'Decifre três códigos da sua disciplina e peça um plano.' },
                { day: 'Dia 6', chapter: 'sequencia', task: 'Planeje uma sequência de quatro aulas.' },
                { day: 'Dia 7', chapter: 'banco-questoes', lab: 'questoes', task: 'Monte um banco de dez questões com gabarito comentado.' },
                { day: 'Dia 8', chapter: 'rubricas', lab: 'rubrica', task: 'Monte a rubrica de uma atividade real.' },
                { day: 'Dia 9', chapter: 'adaptar-textos', lab: 'adaptar', task: 'Adapte um texto da próxima aula.' },
                { day: 'Dia 10', chapter: 'adaptar-atividades', task: 'Adapte uma atividade e uma avaliação.' },
                { day: 'Dia 11', chapter: 'canva', task: 'Crie uma apresentação interativa no Canva.' },
                { day: 'Dia 12', chapter: 'quizzes', lab: 'gamificacao', task: 'Monte um quiz e uma trilha curta; feche com a rotina do capítulo 14.' }
            ]
        },
        {
            id: 'inclusao-5', icon: 'fa-universal-access', color: 'violet',
            title: 'Adaptar para incluir',
            duration: '5 dias · ~30 min/dia',
            audience: 'Tem alunos com dislexia, TDAH ou TEA e precisa adaptar materiais com rapidez.',
            steps: [
                { day: 'Dia 1', chapter: 'cuidados', task: 'Leia a seção sobre dados sensíveis: diagnósticos não vão para a IA.' },
                { day: 'Dia 2', chapter: 'adaptar-textos', lab: 'adaptar', task: 'Adapte um texto real com o perfil "dislexia".' },
                { day: 'Dia 3', chapter: 'adaptar-atividades', task: 'Divida uma atividade longa em passos com checklist.' },
                { day: 'Dia 4', chapter: 'adaptar-atividades', lab: 'adaptar', task: 'Adapte uma avaliação mantendo o mesmo objetivo.' },
                { day: 'Dia 5', chapter: 'rubricas', lab: 'rubrica', task: 'Monte uma rubrica que avalie o objetivo, não a forma de resposta.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Você pediu "faça um plano de aula sobre frações" e veio algo genérico. O que mais ajuda na próxima tentativa?', opts: ['pedir de novo com as mesmas palavras', 'dizer a turma, o objetivo, o tempo e os recursos', 'escrever tudo em maiúsculas', 'pedir "um plano melhor"'], correct: 1, chapter: 'pedido-professor' },
        { q: 'Qual destas informações NÃO deve ser colada num assistente de IA?', opts: ['o tema da aula e o ano da turma', 'o nome completo e o diagnóstico de um aluno', 'um texto do livro didático para adaptar', 'a lista de habilidades da BNCC'], correct: 1, chapter: 'cuidados' },
        { q: 'A IA colocou no plano a habilidade "EF05MA99". O que fazer?', opts: ['usar, porque a IA conhece a BNCC', 'conferir o código e o texto no documento oficial da BNCC', 'trocar por qualquer outro código', 'apagar a habilidade do plano'], correct: 1, chapter: 'plano-bncc' },
        { q: 'Numa questão de múltipla escolha, um bom distrator (alternativa errada):', opts: ['é absurdo, para ninguém errar', 'é sempre "todas as anteriores"', 'representa um erro comum de raciocínio dos alunos', 'é a alternativa mais longa'], correct: 2, chapter: 'banco-questoes' },
        { q: 'Qual critério de rubrica é mais útil?', opts: ['"Trabalho bom"', '"Organização: apresenta introdução, desenvolvimento e conclusão ligados entre si"', '"Capricho"', '"Nota de 0 a 10"'], correct: 1, chapter: 'rubricas' },
        { q: 'Ao adaptar um texto para um aluno com dislexia, o mais importante é:', opts: ['trocar o conteúdo por outro mais fácil', 'manter o objetivo e mudar a forma: frases curtas, espaçamento, palavras-chave em destaque', 'tirar todas as perguntas', 'aumentar o texto com mais explicações'], correct: 1, chapter: 'adaptar-textos' },
        { q: 'Para um aluno com TDAH, uma atividade longa funciona melhor quando:', opts: ['é dada de uma vez, para ele se organizar', 'é dividida em partes curtas, com checklist e pausas', 'é retirada, para não cansar', 'vale mais pontos'], correct: 1, chapter: 'adaptar-atividades' },
        { q: 'Numa gamificação, o que mais contribui para a aprendizagem?', opts: ['muitos pontos e ranking público', 'feedback imediato e chance de tentar de novo', 'prêmios em dinheiro', 'tempo curto para responder'], correct: 1, chapter: 'quizzes' }
    ],
    recommend(score, total, needs) {
        const base = needs.some(c => ['pedido-professor', 'cuidados'].includes(c));
        if (score <= 4 || (base && score <= 6)) return { path: 'semana-1', msg: 'Comece pela primeira semana: o pedido certo e os cuidados com os dados dos alunos já economizam horas.', extra: 'Use as ferramentas de cada dia: elas mostram em poucos cliques o que o texto explica.' };
        if (needs.some(c => ['adaptar-textos', 'adaptar-atividades'].includes(c))) return { path: 'inclusao-5', msg: 'Você já usa bem a IA. Aprofunde a adaptação para incluir alunos com dislexia, TDAH e TEA.' };
        return { path: 'completo-12', msg: 'Ótima base. Siga o livro inteiro e saia com um kit completo de pedidos, planos, provas e materiais.' };
    }
};
