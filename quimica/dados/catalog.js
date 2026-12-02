/* Catálogo do ecossistema de Química: fonte única para o hub, o mapa de
   pré-requisitos e os links "antes/depois" de cada livro.
   status: 'disponivel' | 'em-breve' | 'planejado'
   requires: ids dos livros de Química que devem vir antes (arestas do mapa).
   ext: livros de Matemática e de Física que ajudam (href relativo à raiz da área).
   storage: prefixo das chaves de progresso no localStorage (igual ao book.js). */
window.MATH = window.MATH || {};

/* identidade da área (lida pelo motor compartilhado em shared/engine/) */
MATH.area = { id: 'quimica', key: 'qui', name: 'Química', eco: 'Ecossistema de Química', searchEx: 'pH, mol ou ΔH', searchHint: 'mol, pH, entalpia, Ka',
    extLabel: 'Matemática e Física que ajudam', extShort: 'Apoio', extIcon: 'fa-square-root-variable' };

const MAT = '../matematica/', FIS = '../fisica/';

MATH.catalog = [
    {
        id: 'quimica-geral', path: 'quimica-geral/', status: 'disponivel', storage: 'qui.geral', chapters: 12,
        title: 'Química Geral', short: 'Matéria, átomos, tabela periódica e ligações',
        icon: 'fa-atom', color: 'emerald', requires: [], col: 0, row: 1,
        ext: [{ title: 'Álgebra elementar', href: MAT + 'algebra/', icon: 'fa-scale-balanced', color: 'orange', short: 'Potências, notação científica e proporção' },
              { title: 'Física Moderna', href: FIS + 'moderna/', icon: 'fa-atom', color: 'indigo', short: 'Átomo de Bohr, espectros e radioatividade' }],
        desc: 'Porta de entrada, em três voltas: primeiro ver e explicar (matéria e transformações, o átomo, a tabela periódica e por que os átomos se ligam), depois medir e prever (distribuição eletrônica, propriedades periódicas, Lewis, geometria, polaridade e forças intermoleculares), por fim analisar (funções inorgânicas e reações).',
        topics: ['Matéria e misturas', 'Átomo e isótopos', 'Tabela periódica', 'Distribuição eletrônica', 'Ligações', 'Geometria e polaridade', 'Forças intermoleculares', 'Ácidos, bases e sais', 'Reações']
    },
    {
        id: 'calculos', path: 'calculos/', status: 'disponivel', storage: 'qui.calc', chapters: 12,
        title: 'Cálculos Químicos e Soluções', abbr: 'Cálculos e Soluções', short: 'Mol, estequiometria, concentrações e titulação',
        icon: 'fa-flask-vial', color: 'sky', requires: ['quimica-geral'], col: 1, row: 1,
        ext: [{ title: 'Álgebra elementar', href: MAT + 'algebra/', icon: 'fa-scale-balanced', color: 'orange', short: 'Regra de três, porcentagem e notação científica' },
              { title: 'Funções', href: MAT + 'funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Proporção direta e inversa, gráficos' }],
        desc: 'As contas do laboratório e da indústria: unidades e notação científica, o mol, massa molar e fórmulas, estequiometria com reagente limitante, rendimento e pureza, concentrações (g/L, mol/L, %, ppm), diluição, titulação e cálculos de efluentes e controle de qualidade.',
        topics: ['Unidades', 'Mol', 'Massa molar', 'Estequiometria', 'Reagente limitante', 'Concentrações', 'ppm', 'Diluição', 'Titulação']
    },
    {
        id: 'fisico-quimica', path: 'fisico-quimica/', status: 'disponivel', storage: 'qui.fq', chapters: 12,
        title: 'Físico-Química', short: 'Energia, velocidade, equilíbrio, pH e eletroquímica',
        icon: 'fa-fire-flame-curved', color: 'rose', requires: ['calculos'], col: 2, row: 1,
        ext: [{ title: 'Funções', href: MAT + 'funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Logaritmo (pH) e exponencial (meia-vida)' },
              { title: 'Termodinâmica', href: FIS + 'termodinamica/', icon: 'fa-temperature-half', color: 'rose', short: 'Calor, gases e entropia' },
              { title: 'Eletromagnetismo', href: FIS + 'eletromagnetismo/', icon: 'fa-bolt', color: 'amber', short: 'Tensão, corrente e carga' }],
        desc: 'Por que algumas reações liberam energia, por que umas são rápidas e outras lentas, quando param e até onde vão: termoquímica e lei de Hess, cinética e meia-vida, equilíbrio e Le Chatelier, pH, ácidos fracos e tampões (o sangue), pilhas, baterias, corrosão e eletrólise.',
        topics: ['Termoquímica', 'Lei de Hess', 'Cinética', 'Meia-vida', 'Equilíbrio', 'pH', 'Tampões', 'Pilhas', 'Corrosão', 'Eletrólise']
    },
    {
        id: 'organica', path: 'organica/', status: 'em-breve', storage: 'qui.org', chapters: 0,
        title: 'Química Orgânica', short: 'Carbono, funções orgânicas, isomeria e reações',
        icon: 'fa-circle-nodes', color: 'violet', requires: ['quimica-geral'], col: 1, row: 0,
        desc: 'Cadeias carbônicas, funções orgânicas e nomenclatura, isomeria e quiralidade (por que um enantiômero de um fármaco pode agir diferente do outro), polímeros e as principais reações.',
        topics: ['Cadeias', 'Funções orgânicas', 'Nomenclatura', 'Isomeria', 'Quiralidade', 'Polímeros', 'Reações']
    },
    {
        id: 'analitica', path: 'analitica/', status: 'em-breve', storage: 'qui.ana', chapters: 0,
        title: 'Química Analítica', short: 'Volumetria, gravimetria e análise instrumental',
        icon: 'fa-vials', color: 'teal', requires: ['calculos', 'fisico-quimica'], col: 3, row: 1,
        desc: 'Erros e estatística de medidas, volumetria de neutralização, precipitação, complexação e oxirredução, gravimetria, espectrofotometria (lei de Beer), cromatografia e validação de métodos.',
        topics: ['Erros e incerteza', 'Volumetria', 'Gravimetria', 'Lei de Beer', 'Cromatografia', 'Validação']
    },
    {
        id: 'inorganica', path: 'inorganica/', status: 'planejado', storage: 'qui.inorg', chapters: 0,
        title: 'Química Inorgânica', short: 'Sólidos, metais e compostos de coordenação',
        icon: 'fa-gem', color: 'amber', requires: ['quimica-geral'], col: 1, row: 2,
        desc: 'Estrutura de sólidos e cristais, química dos grupos da tabela, metais de transição, compostos de coordenação e cores, materiais e catalisadores.',
        topics: ['Sólidos', 'Grupos da tabela', 'Coordenação', 'Cores', 'Materiais']
    },
    {
        id: 'bioquimica', path: 'bioquimica/', status: 'planejado', storage: 'qui.bio', chapters: 0,
        title: 'Bioquímica', short: 'Biomoléculas, enzimas e metabolismo',
        icon: 'fa-dna', color: 'indigo', requires: ['organica', 'fisico-quimica'], col: 3, row: 0,
        desc: 'Água e tampões biológicos, aminoácidos e proteínas, enzimas e inibição, carboidratos, lipídios, ácidos nucleicos e o metabolismo energético.',
        topics: ['Proteínas', 'Enzimas', 'Carboidratos', 'Lipídios', 'DNA e RNA', 'Metabolismo']
    },
    {
        id: 'ambiental', path: 'ambiental/', status: 'planejado', storage: 'qui.amb', chapters: 0,
        title: 'Química Ambiental', short: 'Água, ar, solo e tratamento',
        icon: 'fa-leaf', color: 'orange', requires: ['fisico-quimica'], col: 3, row: 2,
        desc: 'Química da água e parâmetros de qualidade, tratamento de água e efluentes, poluição do ar, chuva ácida e camada de ozônio, solo, metais pesados e ciclos biogeoquímicos.',
        topics: ['Qualidade da água', 'Tratamento', 'Efluentes', 'Poluição do ar', 'Solo', 'Ciclos']
    }
];

MATH.statusLabel = { 'disponivel': 'Disponível', 'em-breve': 'Em breve', 'planejado': 'Planejado' };

/* rotas por objetivo, exibidas no hub */
MATH.routes = [
    { icon: 'fa-seedling', color: 'emerald', title: 'Começar do zero',
      text: 'Para quem esqueceu a química da escola: o diagnóstico de conceitos e a primeira volta da Química Geral, quase sem contas, com o átomo e a tabela na tela.',
      steps: [{ b: 'quimica-geral', label: 'Diagnóstico de Química Geral', href: 'quimica-geral/#/trilhas' }, { b: 'quimica-geral', label: 'Trilha Conceitos em 7 dias', href: 'quimica-geral/#/trilhas/conceitos-7' }, { b: 'quimica-geral', label: 'Montador de átomos', href: 'quimica-geral/#/lab/atomo' }] },
    { icon: 'fa-graduation-cap', color: 'sky', title: 'Química Geral da graduação',
      text: 'A sequência das disciplinas de primeiro ano: Química Geral, depois os cálculos e as soluções, depois a Físico-Química. Faça o diagnóstico de cada livro para pular o que já domina.',
      steps: [{ b: 'quimica-geral', label: 'Química Geral', href: 'quimica-geral/' }, { b: 'calculos', label: 'Cálculos Químicos e Soluções', href: 'calculos/' }, { b: 'fisico-quimica', label: 'Físico-Química', href: 'fisico-quimica/' }, { b: 'organica', label: 'Química Orgânica' }] },
    { icon: 'fa-capsules', color: 'rose', title: 'Farmácia e saúde',
      text: 'A química que aparece na farmácia: solubilidade e forças intermoleculares, concentrações e diluições, pH e ionização de fármacos, o tampão do sangue e a meia-vida.',
      steps: [{ b: 'calculos', label: 'Trilha Farmácia e saúde', href: 'calculos/#/trilhas/saude-6' }, { b: 'quimica-geral', label: 'Forças intermoleculares e solubilidade', href: 'quimica-geral/#/teoria/forcas-intermoleculares' }, { b: 'fisico-quimica', label: 'Tampões e o pH do sangue', href: 'fisico-quimica/#/teoria/tampoes' }, { b: 'fisico-quimica', label: 'Meia-vida de primeira ordem', href: 'fisico-quimica/#/teoria/cinetica' }] },
    { icon: 'fa-water', color: 'teal', title: 'Engenharia Ambiental',
      text: 'Concentrações em mg/L e ppm, carga poluente, neutralização de efluentes, chuva ácida e equilíbrio do carbonato. As contas que aparecem em laudos e licenças.',
      steps: [{ b: 'calculos', label: 'Concentrações e ppm', href: 'calculos/#/teoria/concentracoes' }, { b: 'calculos', label: 'Cálculos na indústria e no ambiente', href: 'calculos/#/teoria/industria-ambiente' }, { b: 'fisico-quimica', label: 'Trilha Ambiental', href: 'fisico-quimica/#/trilhas/ambiental-6' }, { b: 'ambiental', label: 'Química Ambiental' }] },
    { icon: 'fa-gears', color: 'amber', title: 'Engenharias',
      text: 'Combustíveis e poder calorífico, velocidade de reação e catalisadores, corrosão do aço e proteção catódica, baterias e eletrólise na indústria.',
      steps: [{ b: 'fisico-quimica', label: 'Trilha Engenharias', href: 'fisico-quimica/#/trilhas/engenharia-6' }, { b: 'fisico-quimica', label: 'Simulador de pilhas e eletrólise', href: 'fisico-quimica/#/lab/pilha' }, { b: 'calculos', label: 'Rendimento e pureza', href: 'calculos/#/teoria/limitante-rendimento' }, { b: 'inorganica', label: 'Química Inorgânica (materiais)' }] },
    { icon: 'fa-flask', color: 'violet', title: 'Aulas de laboratório',
      text: 'Antes da aula prática: segurança e rótulos, preparo de soluções, diluição com pipeta e balão volumétrico, titulação e indicadores.',
      steps: [{ b: 'quimica-geral', label: 'Segurança e rótulos', href: 'quimica-geral/#/teoria/materia' }, { b: 'calculos', label: 'Simulador de diluição', href: 'calculos/#/lab/diluicao' }, { b: 'calculos', label: 'Simulador de titulação', href: 'calculos/#/lab/titulacao' }, { b: 'analitica', label: 'Química Analítica' }] }
];
