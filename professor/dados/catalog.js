/* Catálogo do Laboratório do Professor: fonte única para o hub, o mapa de pré-requisitos e os
   links "antes/depois" de cada livro.
   status: 'disponivel' | 'em-breve' | 'planejado'
   requires: ids dos livros desta área que devem vir antes (arestas do mapa).
   ext: outros livros e laboratórios do repositório que ajudam (href relativo à raiz da área).
   storage: prefixo das chaves de progresso no localStorage (igual ao book.js). */
window.MATH = window.MATH || {};

/* identidade da área (lida pelo motor compartilhado em shared/engine/) */
MATH.area = { id: 'professor', key: 'prof', name: 'Professor', eco: 'Laboratório do Professor', searchEx: 'PEI, BNCC ou fluência', searchHint: 'PEI, rubrica, DUA, fluência', extLabel: 'Também ajuda', extShort: 'Veja também', extIcon: 'fa-link', terms: true };

MATH.catalog = [
    {
        id: 'ia-docente', path: 'ia-docente/', status: 'disponivel', storage: 'prof.ia', chapters: 14,
        title: 'Professor + IA', short: 'Planejar, avaliar, adaptar e engajar em menos tempo',
        icon: 'fa-wand-magic-sparkles', color: 'emerald', requires: [], col: 0, row: 0,
        ext: [
            { title: 'Oficina de Prompts', href: '../ia/oficina/', icon: 'fa-toolbox', color: 'amber', short: 'Modelos prontos para aulas, provas e adaptações, com botão de copiar' },
            { title: 'Guia de ferramentas de IA', href: '../ia/ferramentas/#p=professores', icon: 'fa-route', color: 'sky', short: 'Roteiro para professores com NotebookLM, Gemini e Claude Desktop' }
        ],
        desc: 'Para professores que querem gastar menos tempo com burocracia e preparação, sem perder qualidade pedagógica. Em quatro partes: começar (o que a IA faz pelo professor, o pedido certo, cuidados com dados dos alunos, quais ferramentas usar), planejar e avaliar (planos alinhados à BNCC, sequências, bancos de questões com gabarito comentado, rubricas), incluir (textos, atividades e avaliações adaptadas para dislexia, TDAH e TEA) e engajar (Canva Educação com IA, quizzes, gamificação e trilhas). Com seis simuladores e ferramentas que rodam no navegador.',
        topics: ['Planos de aula', 'BNCC', 'Provas', 'Gabarito comentado', 'Rubricas', 'Adaptação', 'Dislexia', 'TDAH', 'TEA', 'Canva', 'Quizzes', 'Trilhas']
    },
    {
        id: 'inclusiva', path: 'inclusiva/', status: 'disponivel', storage: 'prof.inc', chapters: 14,
        title: 'Educação inclusiva e neuroeducação', short: 'Comportamento, PEI, alfabetização e recomposição na prática',
        icon: 'fa-hands-holding-child', color: 'violet', requires: [], col: 1, row: 0,
        ext: [
            { title: 'Professor + IA', href: 'ia-docente/#/teoria/adaptar-textos', icon: 'fa-wand-magic-sparkles', color: 'emerald', short: 'Adaptar textos e atividades com IA em minutos' }
        ],
        desc: 'Para quem quer segurança prática na sala de aula inclusiva. Em quatro partes: fundamentos (o que mudou com a Política Nacional de Educação Especial Inclusiva, como o cérebro aprende, Desenho Universal para a Aprendizagem, observar sem rotular), comportamento e regulação (prevenção, desatenção, crises e conflitos na educação infantil e no fundamental), PEI na prática (do estudo de caso ao plano, aplicar e documentar sem burocracia) e alfabetização e recomposição (como o cérebro aprende a ler, diagnóstico no início do semestre e intervenção baseada em evidências). Com seis simuladores e ferramentas, como o montador de PEI e o cronômetro de fluência.',
        topics: ['Inclusão hoje', 'Neurociência', 'DUA', 'Registro ABC', 'Rotinas', 'TDAH', 'Crises', 'Conflitos', 'Estudo de caso', 'PEI', 'Alfabetização', 'Fluência', 'Recomposição']
    }
];

MATH.statusLabel = { 'disponivel': 'Disponível', 'em-breve': 'Em breve', 'planejado': 'Planejado' };

/* rotas por objetivo, exibidas no hub */
MATH.routes = [
    { icon: 'fa-stopwatch', color: 'emerald', title: 'Ganhar tempo já nesta semana',
      text: 'O pedido certo para planejar uma aula, uma lista de exercícios com gabarito e uma rubrica pronta, conferindo o que a IA entrega.',
      steps: [{ b: 'ia-docente', label: 'O pedido do professor', href: 'ia-docente/#/teoria/pedido-professor' }, { b: 'ia-docente', label: 'Simulador: monte o pedido de aula', href: 'ia-docente/#/lab/pedido' }, { b: 'ia-docente', label: 'Banco de questões com gabarito comentado', href: 'ia-docente/#/teoria/banco-questoes' }, { b: 'ia-docente', label: 'Ferramenta: montador de rubrica', href: 'ia-docente/#/lab/rubrica' }] },
    { icon: 'fa-list-check', color: 'sky', title: 'Planejar pela BNCC sem erro de código',
      text: 'Ler um código de habilidade, pedir à IA um plano alinhado e conferir no documento oficial antes de usar.',
      steps: [{ b: 'ia-docente', label: 'Planos de aula alinhados à BNCC', href: 'ia-docente/#/teoria/plano-bncc' }, { b: 'ia-docente', label: 'Ferramenta: leitor de códigos da BNCC', href: 'ia-docente/#/lab/bncc' }, { b: 'ia-docente', label: 'Sequência didática e bimestre', href: 'ia-docente/#/teoria/sequencia' }] },
    { icon: 'fa-universal-access', color: 'violet', title: 'Adaptar para quem precisa',
      text: 'Adaptar textos e atividades para dislexia, TDAH e TEA mantendo o objetivo da aula, e organizar a turma com o Desenho Universal para a Aprendizagem.',
      steps: [{ b: 'ia-docente', label: 'Ferramenta: adaptador de texto', href: 'ia-docente/#/lab/adaptar' }, { b: 'ia-docente', label: 'Atividades e avaliações adaptadas', href: 'ia-docente/#/teoria/adaptar-atividades' }, { b: 'inclusiva', label: 'Desenho Universal para a Aprendizagem', href: 'inclusiva/#/teoria/dua' }, { b: 'inclusiva', label: 'Ferramenta: planejador DUA', href: 'inclusiva/#/lab/dua' }] },
    { icon: 'fa-file-signature', color: 'indigo', title: 'Fazer o PEI sem burocracia',
      text: 'Do estudo de caso ao plano com o conteúdo mínimo exigido, metas que dá para acompanhar e registro de cinco minutos.',
      steps: [{ b: 'inclusiva', label: 'Do estudo de caso ao PEI', href: 'inclusiva/#/teoria/estudo-caso' }, { b: 'inclusiva', label: 'Estruturar o PEI', href: 'inclusiva/#/teoria/pei-estrutura' }, { b: 'inclusiva', label: 'Ferramenta: montador de PEI', href: 'inclusiva/#/lab/pei' }, { b: 'inclusiva', label: 'Aplicar, acompanhar e documentar', href: 'inclusiva/#/teoria/pei-aplicar' }] },
    { icon: 'fa-hand', color: 'rose', title: 'Lidar com crises e conflitos',
      text: 'Prevenir com rotina e combinados, entender o que está por trás do comportamento e saber o que fazer antes, durante e depois de uma crise.',
      steps: [{ b: 'inclusiva', label: 'Prevenir: rotina e combinados', href: 'inclusiva/#/teoria/prevenir' }, { b: 'inclusiva', label: 'Simulador: registro ABC', href: 'inclusiva/#/lab/abc' }, { b: 'inclusiva', label: 'Crises e regulação emocional', href: 'inclusiva/#/teoria/crises' }, { b: 'inclusiva', label: 'Simulador: o ciclo da crise', href: 'inclusiva/#/lab/crise' }] },
    { icon: 'fa-book-open-reader', color: 'amber', title: 'Recuperar leitura e escrita no início do semestre',
      text: 'Diagnóstico rápido de escrita e fluência, agrupamento da turma e um plano de intervenção de seis semanas.',
      steps: [{ b: 'inclusiva', label: 'Como o cérebro aprende a ler', href: 'inclusiva/#/teoria/leitura-cerebro' }, { b: 'inclusiva', label: 'Ferramenta: cronômetro de fluência', href: 'inclusiva/#/lab/fluencia' }, { b: 'inclusiva', label: 'Ferramenta: sondagem e grupos', href: 'inclusiva/#/lab/sondagem' }, { b: 'inclusiva', label: 'Recomposição em seis semanas', href: 'inclusiva/#/teoria/recompor' }] }
];
