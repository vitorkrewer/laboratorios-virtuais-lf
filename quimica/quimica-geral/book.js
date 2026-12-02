/* Livro Química Geral: configuração, capítulos (espiral em três voltas), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'quimica-geral',
    title: 'Química Geral',
    subtitle: 'Matéria, átomos, tabela periódica e ligações, em três voltas',
    icon: 'fa-atom',
    storage: 'qui.geral',
    wikiTitle: 'Wiki de Química Geral',
    labs: [
        { id: 'atomo', label: 'Átomo', icon: 'fa-atom', name: 'Montador de átomos' },
        { id: 'periodicas', label: 'Tabela', icon: 'fa-table-cells', name: 'Propriedades periódicas' },
        { id: 'ligacoes', label: 'Ligações', icon: 'fa-link', name: 'Que ligação se forma?' },
        { id: 'geometria', label: 'Geometria', icon: 'fa-cube', name: 'Geometria e polaridade' },
        { id: 'balanceamento', label: 'Balancear', icon: 'fa-scale-balanced', name: 'Balanceamento de equações' }
    ],
    labsIntro: { title: 'Ver os átomos, depois contar', text: 'Cada simulador mostra o que o olho não vê: monte um átomo partícula por partícula, compare os elementos num gráfico, veja quem puxa os elétrons numa ligação, gire as moléculas em 3D e equilibre equações contando os átomos dos dois lados.' },
    home: {
        eyebrow: 'Química Geral',
        titleHtml: 'Tudo é feito de átomos, <em>e eles seguem poucas regras.</em>',
        lead: 'Do sal de cozinha ao comprimido, da ferrugem ao combustível: em três voltas de uma espiral. Na <strong>primeira</strong>, você observa e explica, quase sem contas. Na <strong>segunda</strong>, prevê com a tabela periódica, as estruturas de Lewis e a geometria. Na <strong>terceira</strong>, analisa substâncias e reações.',
        labPitch: 'Monte átomos e íons, compare raios e energias de ionização, descubra que ligação dois elementos formam, gire moléculas em 3D para ver se são polares e balanceie equações.',
        formulas: [
            { label: 'ÁTOMO', tex: 'A = Z + N' },
            { label: 'ÍON', tex: '\\text{carga} = p - e' },
            { label: 'LIGAÇÃO', tex: '\\Delta\\chi = |\\chi_A - \\chi_B|' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e explicar', text: 'Matéria e transformações, o átomo, a tabela periódica e por que os átomos se ligam. Lembrar e entender, quase sem contas.', tex: 'A = Z + N', href: '#/teoria/materia' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Distribuição eletrônica, propriedades periódicas, fórmulas e Lewis, geometria, polaridade e forças intermoleculares. Aplicar.', tex: '1s^2\\,2s^2\\,2p^6', href: '#/teoria/eletrosfera' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Ácidos, bases, sais e óxidos; tipos de reação e balanceamento. Analisar e avaliar.', tex: '2\\,H_2 + O_2 \\to 2\\,H_2O', href: '#/teoria/funcoes-inorganicas' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Mitos para avaliar, experimentos seguros em casa, regras e erros comuns.', tex: '\\text{NaCl}', href: '#/teoria/projetos-geral' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e explicar', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'materia', file: 'content/01-materia.md', group: 'v1', minutes: 25,
          title: 'Matéria, substâncias e transformações',
          summary: 'Entender · substância e mistura, transformação física e química, separação de misturas e os rótulos de segurança.' },
        { id: 'atomo', file: 'content/02-atomo.md', group: 'v1', minutes: 25, lab: 'atomo',
          title: 'O átomo: prótons, nêutrons e elétrons',
          summary: 'Entender · número atômico e de massa, isótopos, íons e por que o átomo é quase todo vazio.' },
        { id: 'tabela', file: 'content/03-tabela.md', group: 'v1', minutes: 25, lab: 'periodicas',
          title: 'A tabela periódica em palavras',
          summary: 'Entender · grupos e períodos, metais e não metais, famílias com personalidade e por que a tabela tem esse formato.' },
        { id: 'ligacoes-conceito', file: 'content/04-ligacoes-conceito.md', group: 'v1', minutes: 25, lab: 'ligacoes',
          title: 'Por que os átomos se ligam',
          summary: 'Entender · ligação iônica, covalente e metálica em palavras: sal, água e cobre.' },
        { id: 'eletrosfera', file: 'content/05-eletrosfera.md', group: 'v2', minutes: 35, lab: 'atomo',
          title: 'Distribuição eletrônica e a luz dos átomos',
          summary: 'Aplicar · camadas e subníveis, diagrama de Pauling, elétrons de valência e o teste de chama.' },
        { id: 'propriedades-periodicas', file: 'content/06-propriedades-periodicas.md', group: 'v2', minutes: 35, lab: 'periodicas',
          title: 'Propriedades periódicas em números',
          summary: 'Aplicar · raio atômico, energia de ionização e eletronegatividade: tendências e exceções.' },
        { id: 'ionica-covalente', file: 'content/07-ionica-covalente.md', group: 'v2', minutes: 40, lab: 'ligacoes',
          title: 'Fórmulas iônicas e estruturas de Lewis',
          summary: 'Aplicar · cargas dos íons, fórmulas de compostos iônicos, estruturas de Lewis, octeto e suas exceções.' },
        { id: 'geometria-polaridade', file: 'content/08-geometria-polaridade.md', group: 'v2', minutes: 40, lab: 'geometria',
          title: 'Geometria molecular e polaridade',
          summary: 'Aplicar · repulsão dos pares de elétrons (VSEPR), ângulos de ligação e moléculas polares e apolares.' },
        { id: 'forcas-intermoleculares', file: 'content/09-forcas-intermoleculares.md', group: 'v2', minutes: 40, lab: 'geometria',
          title: 'Forças intermoleculares, ebulição e solubilidade',
          summary: 'Aplicar · dispersão, dipolo-dipolo e ligação de hidrogênio; ponto de ebulição, sabão e solubilidade de fármacos.' },
        { id: 'funcoes-inorganicas', file: 'content/10-funcoes-inorganicas.md', group: 'v3', minutes: 40,
          title: 'Ácidos, bases, sais e óxidos',
          summary: 'Analisar · Arrhenius e Brønsted-Lowry, nomenclatura, neutralização, antiácidos, cal e chuva ácida.' },
        { id: 'reacoes', file: 'content/11-reacoes.md', group: 'v3', minutes: 40, lab: 'balanceamento',
          title: 'Reações químicas e balanceamento',
          summary: 'Analisar · tipos de reação, balanceamento por tentativas, reatividade dos metais e corrosão.' },
        { id: 'projetos-geral', file: 'content/12-projetos-geral.md', group: 'v3', minutes: 35,
          title: 'Avaliar e criar: mitos, projetos e formulário',
          summary: 'Avaliar e criar · "química" contra "natural", experimentos seguros, formulário e erros comuns.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-eye', color: 'emerald',
            title: 'Conceitos primeiro, sem contas',
            duration: '7 dias · ~30 min/dia',
            audience: 'Está começando agora, esqueceu a química da escola ou quer entender antes de calcular.',
            steps: [
                { day: 'Dia 1', chapter: 'materia', task: 'Separe os exemplos do capítulo em transformações físicas e químicas.' },
                { day: 'Dia 2', chapter: 'atomo', lab: 'atomo', task: 'Monte o átomo de carbono e depois um íon Na⁺.' },
                { day: 'Dia 3', chapter: 'tabela', lab: 'periodicas', task: 'Ache no gráfico os gases nobres e os metais alcalinos.' },
                { day: 'Dia 4', chapter: 'ligacoes-conceito', lab: 'ligacoes', task: 'Compare Na com Cl, H com O e Cu com Cu.' },
                { day: 'Dia 5', chapter: 'geometria-polaridade', lab: 'geometria', task: 'Leia as seções 1 e 2 e gire a água e o gás carbônico.' },
                { day: 'Dia 6', chapter: 'reacoes', lab: 'balanceamento', task: 'Leia a seção 1 e balanceie a queima do metano.' },
                { day: 'Dia 7', chapter: 'projetos-geral', task: 'Avalie os mitos. Escolha um experimento seguro para fazer em casa.' }
            ]
        },
        {
            id: 'completo-16', icon: 'fa-seedling', color: 'sky',
            title: 'Química Geral completa, as três voltas',
            duration: '16 dias · ~45 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral, como numa disciplina de primeiro semestre.',
            steps: [
                { day: 'Dia 1', chapter: 'materia', task: 'Matéria e transformações.' },
                { day: 'Dia 2', chapter: 'atomo', lab: 'atomo', task: 'Isótopos e íons.' },
                { day: 'Dia 3', chapter: 'tabela', lab: 'periodicas', task: 'Grupos e períodos.' },
                { day: 'Dia 4', chapter: 'ligacoes-conceito', lab: 'ligacoes', task: 'Os três tipos de ligação.' },
                { day: 'Dias 5–6', chapter: 'eletrosfera', lab: 'atomo', task: 'Distribua os elétrons do ferro e confira no montador.' },
                { day: 'Dia 7', chapter: 'propriedades-periodicas', lab: 'periodicas', task: 'Explique as quedas da energia de ionização.' },
                { day: 'Dias 8–9', chapter: 'ionica-covalente', lab: 'ligacoes', task: 'Escreva fórmulas iônicas e estruturas de Lewis.' },
                { day: 'Dia 10', chapter: 'geometria-polaridade', lab: 'geometria', task: 'Preveja a geometria e confira em 3D.' },
                { day: 'Dia 11', chapter: 'forcas-intermoleculares', lab: 'geometria', task: 'Ordene substâncias pelo ponto de ebulição.' },
                { day: 'Dias 12–13', chapter: 'funcoes-inorganicas', task: 'Classifique e dê nome a ácidos, bases, sais e óxidos.' },
                { day: 'Dias 14–15', chapter: 'reacoes', lab: 'balanceamento', task: 'Balanceie todas as equações do simulador.' },
                { day: 'Dia 16', chapter: 'projetos-geral', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-7', icon: 'fa-magnifying-glass', color: 'violet',
            title: 'Aprofundar: voltas 2 e 3',
            duration: '7 dias · ~1 h/dia',
            audience: 'Já tem os conceitos e quer as regras de previsão, para seguir para os cálculos e a Físico-Química.',
            steps: [
                { day: 'Dia 1', chapter: 'eletrosfera', lab: 'atomo', task: 'Distribuição eletrônica de íons de transição.' },
                { day: 'Dia 2', chapter: 'propriedades-periodicas', lab: 'periodicas', task: 'Tendências e exceções.' },
                { day: 'Dia 3', chapter: 'ionica-covalente', lab: 'ligacoes', task: 'Lewis com cargas formais.' },
                { day: 'Dia 4', chapter: 'geometria-polaridade', lab: 'geometria', task: 'VSEPR com pares não ligantes.' },
                { day: 'Dia 5', chapter: 'forcas-intermoleculares', lab: 'geometria', task: 'Solubilidade e ponto de ebulição.' },
                { day: 'Dia 6', chapter: 'funcoes-inorganicas', task: 'Neutralização e nomenclatura.' },
                { day: 'Dia 7', chapter: 'reacoes', lab: 'balanceamento', task: 'Balanceamento e reatividade.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Qual destas é uma transformação química?', opts: ['gelo derretendo', 'açúcar dissolvendo no café', 'palha de aço enferrujando', 'água evaporando'], correct: 2, chapter: 'materia' },
        { q: 'Um átomo neutro de oxigênio tem 8 prótons. Quantos elétrons ele tem?', opts: ['8', '16', '0', 'depende do número de nêutrons'], correct: 0, chapter: 'atomo' },
        { q: 'O carbono-12 e o carbono-14 diferem no número de:', opts: ['prótons', 'elétrons', 'nêutrons', 'camadas'], correct: 2, chapter: 'atomo' },
        { q: 'Elementos de uma mesma coluna (grupo) da tabela periódica:', opts: ['têm a mesma massa', 'têm comportamento químico parecido', 'são todos gases', 'têm o mesmo número de prótons'], correct: 1, chapter: 'tabela' },
        { q: 'O sal de cozinha (NaCl) sólido é formado por:', opts: ['moléculas de NaCl', 'íons Na⁺ e Cl⁻', 'átomos neutros misturados', 'elétrons livres'], correct: 1, chapter: 'ligacoes-conceito' },
        { q: 'A água (H₂O) é uma molécula:', opts: ['linear e apolar', 'angular e polar', 'linear e polar', 'angular e apolar'], correct: 1, chapter: 'geometria-polaridade' },
        { q: 'Por que o óleo não se mistura com a água?', opts: ['o óleo é mais pesado', 'a água é polar e o óleo é apolar', 'o óleo é uma mistura', 'a água ferve antes'], correct: 1, chapter: 'forcas-intermoleculares' },
        { q: 'Na equação balanceada da queima do metano, CH₄ + 2 O₂ → CO₂ + 2 H₂O, o número de átomos de oxigênio de cada lado é:', opts: ['2', '3', '4', '6'], correct: 2, chapter: 'reacoes' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['materia', 'atomo', 'tabela', 'ligacoes-conceito'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: matéria, átomo, tabela e ligações. As regras de previsão ficam fáceis depois.', extra: 'As perguntas que você errou estão entre as confusões mais comuns da química do ensino médio.' };
        if (needs.length) return { path: 'completo-16', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-7', msg: 'Excelente! Seus conceitos estão alinhados. Vá para as voltas 2 e 3 e depois para os Cálculos Químicos.' };
    }
};
