/* Livro Educação inclusiva e neuroeducação: configuração, capítulos (quatro partes), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'inclusiva',
    title: 'Educação inclusiva e neuroeducação',
    subtitle: 'Comportamento, PEI, alfabetização e recomposição na prática',
    icon: 'fa-hands-holding-child',
    storage: 'prof.inc',
    wikiTitle: 'Wiki de Educação inclusiva',
    labs: [
        { id: 'abc', label: 'Registro ABC', icon: 'fa-magnifying-glass', name: 'Registro ABC: o que está por trás do comportamento' },
        { id: 'crise', label: 'Ciclo da crise', icon: 'fa-wave-square', name: 'O ciclo da crise' },
        { id: 'pei', label: 'Montador de PEI', icon: 'fa-file-signature', name: 'Montador de PEI' },
        { id: 'dua', label: 'Planejador DUA', icon: 'fa-shapes', name: 'Planejador DUA' },
        { id: 'fluencia', label: 'Fluência', icon: 'fa-stopwatch', name: 'Cronômetro de fluência' },
        { id: 'sondagem', label: 'Sondagem e grupos', icon: 'fa-people-group', name: 'Sondagem e grupos' }
    ],
    labsIntro: { title: 'Ferramentas para usar na escola', text: 'Tudo roda no seu navegador: nada do que você digita é enviado. O montador de PEI, o cronômetro de fluência e a sondagem guardam os dados só neste aparelho, e você pode apagar quando quiser. Use iniciais ou números em vez de nomes. O registro ABC e o ciclo da crise são simulações com situações escritas para treinar o olhar.' },
    home: {
        eyebrow: 'Educação inclusiva e neuroeducação',
        titleHtml: 'Incluir não é fazer uma aula para cada aluno. <em>É fazer uma aula em que todos cabem.</em>',
        lead: 'A inclusão é obrigatória e gera insegurança na prática: o que fazer numa crise, como escrever um PEI sem virar burocracia, como recuperar quem chegou sem ler. Este livro responde em quatro partes: <strong>fundamentos</strong> (o que a lei pede, como o cérebro aprende, Desenho Universal para a Aprendizagem, observar sem rotular), <strong>comportamento e regulação</strong> (prevenção, desatenção, crises e conflitos), <strong>PEI na prática</strong> e <strong>alfabetização e recomposição</strong>, com técnicas baseadas em evidências.',
        labPitch: 'Descubra o que está por trás de um comportamento com o registro ABC, treine o que fazer em cada fase de uma crise, monte um PEI com o conteúdo mínimo, planeje uma atividade com vários caminhos, meça a fluência de leitura e organize a turma em grupos de intervenção.',
        formulas: [
            { label: 'DUA', tex: '\\text{um objetivo}, \\text{vários caminhos}' },
            { label: 'PEI', tex: '\\text{estudo de caso} \\to \\text{plano} \\to \\text{registro}' },
            { label: 'LER', tex: '\\text{decodificar} \\times \\text{compreender}' }
        ],
        mapKicker: 'As partes do livro',
        mapTitle: 'Da lei à sala de aula',
        map: [
            { color: 'violet', icon: 'fa-scale-balanced', title: 'Parte 1 · Fundamentos', text: 'O que a política nacional pede, como o cérebro aprende, o DUA e o registro sem rótulos. Lembrar e entender.', tex: '\\text{todos cabem}', href: '#/teoria/inclusao-hoje' },
            { color: 'rose', icon: 'fa-hand', title: 'Parte 2 · Comportamento e regulação', text: 'Prevenir com rotina, lidar com desatenção, crises e conflitos na educação infantil e no fundamental. Aplicar.', tex: '\\text{antes} \\to \\text{durante} \\to \\text{depois}', href: '#/teoria/prevenir' },
            { color: 'indigo', icon: 'fa-file-signature', title: 'Parte 3 · PEI na prática', text: 'Do estudo de caso ao plano, com o conteúdo mínimo e registro de cinco minutos. Aplicar e analisar.', tex: '\\text{meta} \\to \\text{registro}', href: '#/teoria/estudo-caso' },
            { color: 'amber', icon: 'fa-book-open-reader', title: 'Parte 4 · Alfabetização e recomposição', text: 'Como o cérebro aprende a ler, diagnóstico no início do semestre e intervenção em seis semanas. Avaliar e criar.', tex: '\\text{diagnóstico} \\to \\text{grupos}', href: '#/teoria/leitura-cerebro' }
        ]
    },
    groups: [
        { id: 'p1', title: 'Parte 1 · Fundamentos', icon: 'fa-scale-balanced' },
        { id: 'p2', title: 'Parte 2 · Comportamento e regulação', icon: 'fa-hand' },
        { id: 'p3', title: 'Parte 3 · PEI na prática', icon: 'fa-file-signature' },
        { id: 'p4', title: 'Parte 4 · Alfabetização e recomposição', icon: 'fa-book-open-reader' }
    ],
    chapters: [
        { id: 'inclusao-hoje', file: 'content/01-inclusao-hoje.md', group: 'p1', minutes: 20, title: 'Inclusão hoje: o que a política nacional pede da escola', summary: 'Estudo de caso, PAEE e PEI, quem é o público da educação especial e o direito sem laudo.' },
        { id: 'cerebro', file: 'content/02-cerebro.md', group: 'p1', minutes: 20, title: 'Como o cérebro aprende (e os neuromitos)', summary: 'Atenção, memória de trabalho, emoção e sono; o que é mito e o que tem evidência.' },
        { id: 'dua', file: 'content/03-dua.md', group: 'p1', minutes: 20, lab: 'dua', title: 'Desenho Universal para a Aprendizagem', summary: 'Vários jeitos de engajar, de apresentar e de mostrar o que aprendeu, para todos.' },
        { id: 'observar', file: 'content/04-observar.md', group: 'p1', minutes: 20, lab: 'abc', title: 'Observar e registrar sem rotular', summary: 'Registro descritivo, o registro ABC e a conversa com a família.' },
        { id: 'prevenir', file: 'content/05-prevenir.md', group: 'p2', minutes: 20, lab: 'abc', title: 'Prevenir: rotina, combinados e ambiente', summary: 'A maior parte dos problemas de comportamento se evita antes de acontecer.' },
        { id: 'desatencao', file: 'content/06-desatencao.md', group: 'p2', minutes: 20, title: 'Desatenção e agitação na sala', summary: 'Estratégias para quem se distrai, se levanta e não termina: TDAH e além.' },
        { id: 'crises', file: 'content/07-crises.md', group: 'p2', minutes: 25, lab: 'crise', title: 'Crises e regulação emocional', summary: 'O que fazer antes, durante e depois, e o que nunca fazer no meio de uma crise.' },
        { id: 'conflitos', file: 'content/08-conflitos.md', group: 'p2', minutes: 20, lab: 'crise', title: 'Conflitos entre alunos', summary: 'Nomear emoções, mediar e reparar, da educação infantil ao fundamental.' },
        { id: 'estudo-caso', file: 'content/09-estudo-caso.md', group: 'p3', minutes: 20, lab: 'pei', title: 'Do estudo de caso ao PEI', summary: 'O que é o estudo de caso, quem participa e como ele vira plano.' },
        { id: 'pei-estrutura', file: 'content/10-pei-estrutura.md', group: 'p3', minutes: 25, lab: 'pei', title: 'Estruturar o PEI', summary: 'O conteúdo mínimo, metas que dá para acompanhar e linguagem objetiva.' },
        { id: 'pei-aplicar', file: 'content/11-pei-aplicar.md', group: 'p3', minutes: 20, lab: 'pei', title: 'Aplicar, acompanhar e documentar o PEI', summary: 'Registro de cinco minutos, revisão e devolutiva à família sem burocracia.' },
        { id: 'leitura-cerebro', file: 'content/12-leitura-cerebro.md', group: 'p4', minutes: 25, lab: 'fluencia', title: 'Como o cérebro aprende a ler', summary: 'Consciência fonológica, princípio alfabético, decodificação, fluência e compreensão.' },
        { id: 'diagnostico', file: 'content/13-diagnostico.md', group: 'p4', minutes: 25, lab: 'sondagem', title: 'Diagnóstico no início do semestre', summary: 'Sondagem de escrita, fluência de leitura e raciocínio matemático em poucos dias.' },
        { id: 'recompor', file: 'content/14-recompor.md', group: 'p4', minutes: 30, lab: 'sondagem', title: 'Recomposição em seis semanas', summary: 'Grupos, ensino explícito, prática curta e frequente e acompanhamento do progresso.' }
    ],
    paths: [
        {
            id: 'sala-5', icon: 'fa-hand', color: 'rose',
            title: 'Segurança na sala',
            duration: '5 dias · ~25 min/dia',
            audience: 'Precisa lidar já com desatenção, crises ou conflitos na turma.',
            steps: [
                { day: 'Dia 1', chapter: 'observar', lab: 'abc', task: 'Faça o registro ABC das três situações do simulador.' },
                { day: 'Dia 2', chapter: 'prevenir', task: 'Escreva os combinados da turma e a rotina visual da aula.' },
                { day: 'Dia 3', chapter: 'desatencao', task: 'Escolha três estratégias para um aluno que você acompanha.' },
                { day: 'Dia 4', chapter: 'crises', lab: 'crise', task: 'Percorra as fases da crise e monte seu plano de apoio.' },
                { day: 'Dia 5', chapter: 'conflitos', task: 'Prepare as perguntas de mediação e o cartaz das emoções.' }
            ]
        },
        {
            id: 'pei-4', icon: 'fa-file-signature', color: 'indigo',
            title: 'PEI sem burocracia',
            duration: '4 dias · ~30 min/dia',
            audience: 'Precisa elaborar ou revisar um PEI e quer fazer certo, sem perder tempo.',
            steps: [
                { day: 'Dia 1', chapter: 'inclusao-hoje', task: 'Leia o que a política nacional pede: estudo de caso, PAEE e PEI.' },
                { day: 'Dia 2', chapter: 'estudo-caso', task: 'Organize as informações do estudo de caso de um aluno.' },
                { day: 'Dia 3', chapter: 'pei-estrutura', lab: 'pei', task: 'Monte o PEI no montador, com metas que dá para acompanhar.' },
                { day: 'Dia 4', chapter: 'pei-aplicar', task: 'Crie a ficha de registro de cinco minutos e marque a primeira revisão.' }
            ]
        },
        {
            id: 'leitura-6', icon: 'fa-book-open-reader', color: 'amber',
            title: 'Recompor leitura e escrita',
            duration: '6 dias · ~30 min/dia',
            audience: 'Começa o semestre com alunos que não leem ou leem com muita dificuldade.',
            steps: [
                { day: 'Dia 1', chapter: 'cerebro', task: 'Entenda atenção, memória e prática: a base de tudo.' },
                { day: 'Dia 2', chapter: 'leitura-cerebro', lab: 'fluencia', task: 'Entenda as etapas da leitura e teste o cronômetro de fluência.' },
                { day: 'Dia 3', chapter: 'diagnostico', task: 'Planeje a sondagem de escrita e a leitura cronometrada da turma.' },
                { day: 'Dia 4', chapter: 'diagnostico', lab: 'sondagem', task: 'Registre a turma e veja os grupos sugeridos.' },
                { day: 'Dia 5', chapter: 'recompor', task: 'Monte o plano de seis semanas para cada grupo.' },
                { day: 'Dia 6', chapter: 'dua', lab: 'dua', task: 'Planeje uma aula em que todos os grupos participam juntos.' }
            ]
        },
        {
            id: 'completo-14', icon: 'fa-route', color: 'violet',
            title: 'O livro inteiro',
            duration: '14 dias · ~25 min/dia',
            audience: 'Quer uma formação completa em educação inclusiva e neuroeducação.',
            steps: [
                { day: 'Dia 1', chapter: 'inclusao-hoje', task: 'O que a política nacional pede da escola.' },
                { day: 'Dia 2', chapter: 'cerebro', task: 'Como o cérebro aprende e os neuromitos.' },
                { day: 'Dia 3', chapter: 'dua', lab: 'dua', task: 'Desenho Universal para a Aprendizagem.' },
                { day: 'Dia 4', chapter: 'observar', lab: 'abc', task: 'Observar e registrar sem rotular.' },
                { day: 'Dia 5', chapter: 'prevenir', task: 'Rotina, combinados e ambiente.' },
                { day: 'Dia 6', chapter: 'desatencao', task: 'Desatenção e agitação.' },
                { day: 'Dia 7', chapter: 'crises', lab: 'crise', task: 'Crises e regulação emocional.' },
                { day: 'Dia 8', chapter: 'conflitos', task: 'Conflitos entre alunos.' },
                { day: 'Dia 9', chapter: 'estudo-caso', task: 'Do estudo de caso ao PEI.' },
                { day: 'Dia 10', chapter: 'pei-estrutura', lab: 'pei', task: 'Estruturar o PEI.' },
                { day: 'Dia 11', chapter: 'pei-aplicar', task: 'Aplicar e documentar.' },
                { day: 'Dia 12', chapter: 'leitura-cerebro', lab: 'fluencia', task: 'Como o cérebro aprende a ler.' },
                { day: 'Dia 13', chapter: 'diagnostico', lab: 'sondagem', task: 'Diagnóstico no início do semestre.' },
                { day: 'Dia 14', chapter: 'recompor', task: 'Recomposição em seis semanas.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Pela política nacional atual, a matrícula e o atendimento educacional especializado na educação básica:', opts: ['dependem de laudo médico', 'não podem depender de laudo ou diagnóstico', 'só valem para alunos com deficiência física', 'dependem da autorização do professor'], correct: 1, chapter: 'inclusao-hoje' },
        { q: '"Cada pessoa aprende melhor no seu estilo: visual, auditivo ou cinestésico." Isso é:', opts: ['um fato comprovado', 'um neuromito: ensinar no "estilo" do aluno não melhora a aprendizagem', 'uma lei da BNCC', 'válido só para crianças'], correct: 1, chapter: 'cerebro' },
        { q: 'O registro ABC de um comportamento anota:', opts: ['as notas do aluno em três provas', 'o que aconteceu antes, o comportamento e o que aconteceu depois', 'a opinião dos colegas', 'o diagnóstico'], correct: 1, chapter: 'observar' },
        { q: 'No auge de uma crise emocional, o mais adequado é:', opts: ['dar um sermão sobre as regras', 'garantir a segurança, falar pouco e com calma, e esperar a desaceleração', 'ameaçar com castigo', 'pedir que o aluno explique o que fez'], correct: 1, chapter: 'crises' },
        { q: 'O PEI deve ser elaborado:', opts: ['só pelo professor da sala de recursos', 'a partir do estudo de caso, articulando AEE, professor regente e família', 'pela família, sem a escola', 'por um aplicativo'], correct: 1, chapter: 'estudo-caso' },
        { q: 'Qual meta de PEI é mais fácil de acompanhar?', opts: ['"Melhorar a leitura"', '"Ler em voz alta um texto de 60 palavras com até 3 erros, em 4 de 5 tentativas, até o fim do bimestre"', '"Desenvolver a autonomia"', '"Participar mais"'], correct: 1, chapter: 'pei-estrutura' },
        { q: 'Para aprender a ler, a criança precisa, antes de tudo, perceber que:', opts: ['as letras têm cores', 'as letras representam sons da fala', 'todo texto rima', 'ler é só reconhecer palavras inteiras de memória'], correct: 1, chapter: 'leitura-cerebro' },
        { q: 'No início do semestre, para organizar a recomposição, o primeiro passo é:', opts: ['repetir o conteúdo do ano anterior para todos', 'fazer um diagnóstico rápido e agrupar por necessidade', 'esperar a primeira prova', 'separar os alunos que não leem em outra sala'], correct: 1, chapter: 'diagnostico' }
    ],
    recommend(score, total, needs) {
        if (needs.some(c => ['crises', 'observar'].includes(c)) && score <= 6) return { path: 'sala-5', msg: 'Comece pela segurança na sala: observar, prevenir e saber o que fazer numa crise muda o dia a dia da turma.', extra: 'Use os simuladores do registro ABC e do ciclo da crise.' };
        if (needs.some(c => ['estudo-caso', 'pei-estrutura', 'inclusao-hoje'].includes(c))) return { path: 'pei-4', msg: 'Comece pelo PEI: o que a política pede e como transformar o estudo de caso num plano que se acompanha.' };
        if (needs.some(c => ['leitura-cerebro', 'diagnostico', 'cerebro'].includes(c))) return { path: 'leitura-6', msg: 'Comece pela recomposição de leitura e escrita: diagnóstico, grupos e intervenção.' };
        return { path: 'completo-14', msg: 'Ótima base. Siga o livro inteiro para consolidar e sair com fichas, planos e ferramentas prontas.' };
    }
};
