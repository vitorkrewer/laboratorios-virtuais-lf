/* Catálogo do ecossistema de Física: fonte única para o hub, o mapa de
   pré-requisitos e os links "antes/depois" de cada livro.
   status: 'disponivel' | 'em-breve' | 'planejado'
   requires: ids dos livros de Física que devem vir antes (arestas do mapa).
   ext: livros de Matemática que ajudam (href relativo à raiz da área).
   storage: prefixo das chaves de progresso no localStorage (igual ao book.js). */
window.MATH = window.MATH || {};

/* identidade da área (lida pelo motor compartilhado em shared/engine/) */
MATH.area = { id: 'fisica', key: 'fis', name: 'Física', eco: 'Ecossistema de Física', searchEx: '☉, λ ou pc', searchHint: 'parsec, lâmbda, ☉, Kepler' };

MATH.catalog = [
    {
        id: 'mecanica', path: 'mecanica/', status: 'disponivel', storage: 'fis.mec', chapters: 14,
        title: 'Mecânica', short: 'Movimento, forças e energia, dos conceitos às contas',
        icon: 'fa-gears', color: 'orange', requires: [], col: 0, row: 1,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Proporção, gráficos e funções do 2º grau' }, { title: 'Cálculo I', href: '../matematica/calculo-1/', icon: 'fa-infinity', color: 'violet', short: 'Derivadas e integrais (velocidade, aceleração, trabalho)' }],
        desc: 'Porta de entrada da física, em três voltas: primeiro ver e explicar (movimento, forças, ação e reação, energia), depois medir e prever (queda livre, segunda lei, colisões, lançamentos), por fim analisar e criar (movimento circular, torque, fluidos, mitos e projetos). Com sete simuladores.',
        topics: ['Movimento', 'Leis de Newton', 'Atrito', 'Energia', 'Queda livre', 'Colisões', 'Lançamentos', 'Torque', 'Fluidos']
    },
    {
        id: 'ondas', path: 'ondas/', status: 'disponivel', storage: 'fis.ond', chapters: 14,
        title: 'Oscilações e ondas', short: 'Pêndulos, ressonância, cordas, som e Doppler',
        icon: 'fa-wave-square', color: 'sky', requires: ['mecanica'], col: 1, row: 0,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Seno, cosseno e logaritmo (senoides e decibéis)' }],
        desc: 'Em três voltas: primeiro ver e ouvir (o que oscila, o que é uma onda, o som, a ressonância), depois medir e prever (pêndulo e mola, energia e amortecimento, v = λf, cordas e tubos, decibéis), por fim analisar e criar (interferência e batimentos, Doppler, difração, terremotos e ultrassom, projetos). Com seis simuladores, dois deles com som.',
        topics: ['Pêndulo e mola', 'Ressonância', 'Ondas', 'Som', 'Harmônicos', 'Decibéis', 'Interferência', 'Doppler', 'Difração', 'Ondas sísmicas']
    },
    {
        id: 'termodinamica', path: 'termodinamica/', status: 'disponivel', storage: 'fis.term', chapters: 14,
        title: 'Termodinâmica', short: 'Calor, gases, motores e entropia',
        icon: 'fa-temperature-half', color: 'rose', requires: ['mecanica'], col: 1, row: 1,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Proporção, médias ponderadas e logaritmo' }, { title: 'Probabilidade e Estatística', href: '../matematica/probabilidade/', icon: 'fa-dice', color: 'amber', short: 'Contagem de arranjos (entropia)' }],
        desc: 'Em três voltas: primeiro ver e explicar (temperatura e calor, dilatação, condução, convecção e radiação, mudanças de estado), depois medir e prever (calor específico e latente, gases ideais, primeira lei, isolamento), por fim analisar e criar (motores, geladeiras e bombas de calor, entropia, balanço de energia da Terra, projetos). Com seis simuladores.',
        topics: ['Temperatura e calor', 'Dilatação', 'Condução', 'Calor latente', 'Gases ideais', 'Primeira lei', 'Motores', 'Geladeira', 'Entropia', 'Efeito estufa']
    },
    {
        id: 'eletromagnetismo', path: 'eletromagnetismo/', status: 'disponivel', storage: 'fis.em', chapters: 14,
        title: 'Eletromagnetismo', short: 'Cargas, circuitos, ímãs, motores e luz',
        icon: 'fa-bolt', color: 'amber', requires: ['mecanica'], col: 1, row: 2,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Proporção, inverso do quadrado, exponencial (capacitor) e seno (corrente alternada)' }, { title: 'Cálculo I', href: '../matematica/calculo-1/', icon: 'fa-infinity', color: 'violet', short: 'Taxa de variação (lei de Faraday)' }],
        desc: 'Em três voltas: primeiro ver e explicar (cargas, corrente em palavras, ímãs, energia e segurança em casa), depois medir e prever (Coulomb e campo, potencial e capacitores, lei de Ohm, conta de luz, eletroímãs e motores), por fim analisar e criar (indução e geradores, transformadores e a rede, ondas eletromagnéticas, eletricidade no corpo, projetos). Com seis simuladores.',
        topics: ['Cargas', 'Campo elétrico', 'Capacitores', 'Circuitos', 'Conta de luz', 'Segurança', 'Ímãs', 'Motores', 'Indução', 'Ondas eletromagnéticas']
    },
    {
        id: 'optica', path: 'optica/', status: 'disponivel', storage: 'fis.opt', chapters: 14,
        title: 'Óptica', short: 'Luz, cores, espelhos, lentes, o olho e a luz como onda',
        icon: 'fa-glasses', color: 'teal', requires: ['ondas'], col: 2, row: 0,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Proporção inversa (lentes), seno (Snell) e cosseno ao quadrado (Malus)' }],
        desc: 'Em três voltas: primeiro ver e explicar (luz em linha reta, sombras e eclipses, reflexão, refração, cores), depois medir e prever (espelhos curvos, lei de Snell e reflexão total, lentes, o olho e os óculos, instrumentos), por fim analisar e criar (interferência, difração e redes, polarização, lasers e a óptica do céu, projetos). Com seis simuladores.',
        topics: ['Sombras', 'Reflexão', 'Refração', 'Cores', 'Espelhos', 'Lentes', 'Óculos', 'Telescópios', 'Interferência', 'Difração', 'Polarização']
    },
    {
        id: 'moderna', path: 'moderna/', status: 'disponivel', storage: 'fis.mod', chapters: 14,
        title: 'Física Moderna', short: 'Relatividade, física quântica, núcleo e partículas',
        icon: 'fa-atom', color: 'indigo', requires: ['eletromagnetismo', 'optica'], col: 3, row: 1,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Exponenciais e logaritmos (meia-vida)' }, { title: 'Cálculo I', href: '../matematica/calculo-1/', icon: 'fa-chart-area', color: 'indigo', short: 'Derivadas e integrais na equação de Schrödinger' }],
        desc: 'Relatividade especial e geral, E = mc², corpo negro, efeito fotoelétrico, átomo de Bohr e espectros, dualidade onda-partícula, princípio da incerteza, equação de Schrödinger e tunelamento, radioatividade, fissão, fusão e o Modelo Padrão. Com seis simuladores.',
        topics: ['Relatividade', 'E = mc²', 'Fótons', 'Átomo de Bohr', 'Dupla fenda', 'Tunelamento', 'Radioatividade', 'Modelo Padrão']
    },
    {
        id: 'astronomia', path: 'astronomia/', status: 'disponivel', storage: 'fis.astro', chapters: 13,
        title: 'Astronomia', short: 'O céu, a Lua, os planetas e as leis de Kepler',
        icon: 'fa-moon', color: 'violet', requires: [], col: 0, row: 3,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Trigonometria, potências e logaritmos' },
              { title: 'Geometria Analítica', href: '../matematica/geometria-analitica/', icon: 'fa-vector-square', color: 'amber', short: 'Elipses e coordenadas' }],
        desc: 'Esfera celeste e coordenadas, estações, fases da Lua e eclipses, movimento dos planetas, leis de Kepler e gravitação, Sistema Solar, telescópios, distâncias e exoplanetas. Com planetário.',
        topics: ['Esfera celeste', 'Estações', 'Lua e eclipses', 'Kepler', 'Gravitação', 'Sistema Solar', 'Exoplanetas']
    },
    {
        id: 'cosmologia', path: 'cosmologia/', status: 'disponivel', storage: 'fis.cosmo', chapters: 15,
        title: 'Astrofísica e Cosmologia', short: 'Estrelas, pulsares, buracos negros e o Big Bang',
        icon: 'fa-hurricane', color: 'emerald', requires: ['astronomia', 'moderna'], col: 4, row: 3,
        ext: [{ title: 'Funções', href: '../matematica/funcoes/', icon: 'fa-chart-line', color: 'emerald', short: 'Potências, exponenciais e logaritmos' }],
        desc: 'O Sol e as estrelas, diagrama HR, nascimento e morte das estrelas, supernovas, estrelas de nêutrons, pulsares e magnetares, buracos negros, galáxias e matéria escura, quasares, expansão do universo, Big Bang e energia escura. Com cinco simuladores.',
        topics: ['Diagrama HR', 'Supernovas', 'Pulsares e magnetares', 'Buracos negros', 'Quasares', 'Matéria escura', 'Big Bang']
    }
];

MATH.statusLabel = { 'disponivel': 'Disponível', 'em-breve': 'Em breve', 'planejado': 'Planejado' };

/* rotas por objetivo, exibidas no hub */
MATH.routes = [
    { icon: 'fa-seedling', color: 'emerald', title: 'Começar do zero',
      text: 'Para quem nunca estudou física ou esqueceu tudo: o diagnóstico de conceitos, a primeira volta da Mecânica e os simuladores de movimento e forças, quase sem contas.',
      steps: [{ b: 'mecanica', label: 'Diagnóstico de conceitos', href: 'mecanica/#/trilhas' }, { b: 'mecanica', label: 'Trilha Conceitos em 7 dias', href: 'mecanica/#/trilhas/conceitos-7' }, { b: 'mecanica', label: 'Simulador de forças', href: 'mecanica/#/lab/forcas' }, { b: 'mecanica', label: 'Gangorra e torque', href: 'mecanica/#/lab/gangorra' }] },
    { icon: 'fa-star', color: 'violet', title: 'Quero entender o céu',
      text: 'Comece pela Astronomia: o planetário mostra o céu de qualquer lugar e data, e os capítulos explicam o que você está vendo. Nenhum pré-requisito além de contas básicas.',
      steps: [{ b: 'astronomia', label: 'Diagnóstico de Astronomia', href: 'astronomia/#/trilhas' }, { b: 'astronomia', label: 'Planetário', href: 'astronomia/#/lab/planetario' }, { b: 'cosmologia', label: 'Depois: Astrofísica e Cosmologia', href: 'cosmologia/' }] },
    { icon: 'fa-atom', color: 'indigo', title: 'Relatividade e física quântica',
      text: 'Einstein, Planck, Bohr e Schrödinger: tempo que dilata, luz em pacotes, elétrons que interferem consigo mesmos e o núcleo atômico. Os simuladores resolvem as equações ao vivo.',
      steps: [{ b: 'moderna', label: 'Diagnóstico de Física Moderna', href: 'moderna/#/trilhas' }, { b: 'moderna', label: 'Gêmeos e espaço-tempo', href: 'moderna/#/lab/relatividade' }, { b: 'moderna', label: 'Dupla fenda', href: 'moderna/#/lab/fenda' }, { b: 'moderna', label: 'Tunelamento', href: 'moderna/#/lab/quantica' }] },
    { icon: 'fa-circle', color: 'rose', title: 'Pulsares, buracos negros e o Big Bang',
      text: 'Direto aos objetos extremos: a morte das estrelas, pulsares e magnetares, buracos negros, quasares e a história do universo. Os simuladores mostram cada um em movimento.',
      steps: [{ b: 'cosmologia', label: 'Diagnóstico de Astrofísica e Cosmologia', href: 'cosmologia/#/trilhas' }, { b: 'cosmologia', label: 'Pulsar', href: 'cosmologia/#/lab/pulsar' }, { b: 'cosmologia', label: 'Buraco negro', href: 'cosmologia/#/lab/buraco' }, { b: 'cosmologia', label: 'Universo em expansão', href: 'cosmologia/#/lab/expansao' }] },
    { icon: 'fa-music', color: 'violet', title: 'Som e música',
      text: 'A física por trás dos instrumentos: o que oscila, o som, cordas e tubos, decibéis e batimentos, com simuladores que tocam.',
      steps: [{ b: 'ondas', label: 'O som: o que é e como ouvimos', href: 'ondas/#/teoria/som-conceito' }, { b: 'ondas', label: 'Simulador de som', href: 'ondas/#/lab/som' }, { b: 'ondas', label: 'Cordas e tubos', href: 'ondas/#/teoria/cordas-tubos' }, { b: 'ondas', label: 'Interferência e batimentos', href: 'ondas/#/teoria/interferencia' }] },
    { icon: 'fa-house-chimney', color: 'rose', title: 'Energia em casa',
      text: 'Por que o metal parece frio, como isolar uma parede, por que a geladeira esquenta a cozinha e como a bomba de calor economiza energia.',
      steps: [{ b: 'termodinamica', label: 'Temperatura e calor', href: 'termodinamica/#/teoria/temperatura-calor' }, { b: 'termodinamica', label: 'Simulador de isolamento', href: 'termodinamica/#/lab/conducao' }, { b: 'termodinamica', label: 'Isolamento em números', href: 'termodinamica/#/teoria/isolamento' }, { b: 'termodinamica', label: 'Geladeira e bomba de calor', href: 'termodinamica/#/teoria/refrigeracao' }] },
    { icon: 'fa-graduation-cap', color: 'sky', title: 'Física básica da graduação',
      text: 'Mecânica primeiro, com as voltas 2 e 3 e Cálculo I em paralelo. Depois ondas, termodinâmica, eletromagnetismo e óptica.',
      steps: [{ b: 'mecanica', label: 'Mecânica', href: 'mecanica/' }, { b: 'ondas', label: 'Oscilações e ondas', href: 'ondas/' }, { b: 'termodinamica', label: 'Termodinâmica', href: 'termodinamica/' }, { b: 'eletromagnetismo', label: 'Eletromagnetismo', href: 'eletromagnetismo/' }, { b: 'optica', label: 'Óptica', href: 'optica/' }] },
    { icon: 'fa-eye', color: 'teal', title: 'Luz, cores e visão',
      text: 'Por que a folha é verde, por que o céu é azul, como funcionam os óculos e por que óculos polarizados apagam reflexos.',
      steps: [{ b: 'optica', label: 'Cores: luz, pigmentos e o olho', href: 'optica/#/teoria/cores' }, { b: 'optica', label: 'Simulador de cores e sombras', href: 'optica/#/lab/cores' }, { b: 'optica', label: 'O olho e as lentes corretivas', href: 'optica/#/teoria/olho-oculos' }, { b: 'optica', label: 'Simulador de polarização', href: 'optica/#/lab/polarizacao' }] }
];
