/* Livro Óptica: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'optica',
    title: 'Óptica',
    subtitle: 'Luz, espelhos, lentes e cores, em três voltas',
    icon: 'fa-glasses',
    storage: 'fis.opt',
    wikiTitle: 'Wiki de Óptica',
    labs: [
        { id: 'cores', label: 'Cores e sombras', icon: 'fa-palette', name: 'Luzes coloridas, filtros e sombras' },
        { id: 'espelhos', label: 'Espelhos', icon: 'fa-circle-half-stroke', name: 'Espelhos planos e curvos' },
        { id: 'refracao', label: 'Refração', icon: 'fa-water', name: 'Refração, reflexão total e prisma' },
        { id: 'lentes', label: 'Lentes e olho', icon: 'fa-eye', name: 'Lentes, imagens e o olho' },
        { id: 'fendas', label: 'Fendas', icon: 'fa-grip-lines-vertical', name: 'Interferência e difração da luz' },
        { id: 'polarizacao', label: 'Polarização', icon: 'fa-glasses', name: 'Polarizadores e lei de Malus' }
    ],
    labsIntro: { title: 'Ver os raios, depois medir', text: 'Cada simulador desenha o caminho da luz: as sombras coloridas, os raios que batem no espelho e voltam, o feixe que se dobra ao entrar na água, a imagem que a lente forma no olho, as franjas de uma fenda dupla e a luz que some entre dois polarizadores. Os números vêm em seguida, para quem quiser conferir.' },
    home: {
        eyebrow: 'Óptica',
        titleHtml: 'A luz anda reto, <em>até não andar mais.</em>',
        lead: 'Sombras, espelhos, arco-íris, óculos, câmeras e telescópios: tudo é o caminho da luz, em três voltas de uma espiral. Na <strong>primeira</strong>, você observa e explica, quase sem contas. Na <strong>segunda</strong>, mede e prevê com raios e equações simples. Na <strong>terceira</strong>, analisa a luz como onda: interferência, difração e polarização.',
        labPitch: 'Misture luzes coloridas e veja sombras de três cores, mova um objeto diante de espelhos curvos, mande um laser para dentro da água, corrija a miopia de um olho, abra uma fenda dupla e gire dois polarizadores até a luz sumir.',
        formulas: [
            { label: 'SNELL', tex: 'n_1\\,\\text{sen}\\,\\theta_1 = n_2\\,\\text{sen}\\,\\theta_2' },
            { label: 'LENTES', tex: '\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p\'}' },
            { label: 'MALUS', tex: 'I = I_0\\cos^2\\theta' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e explicar', text: 'Luz em linha reta e sombras, reflexão, refração, cores. Lembrar e entender, quase sem contas.', tex: 'i = r', href: '#/teoria/luz-sombra' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Espelhos curvos, lei de Snell e reflexão total, lentes, o olho e os óculos, instrumentos ópticos. Aplicar.', tex: 'n = \\frac{c}{v}', href: '#/teoria/espelhos-curvos' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Interferência, difração e o limite de resolução, polarização, lasers, fibras e a óptica do céu. Analisar, avaliar e criar.', tex: 'd\\,\\text{sen}\\,\\theta = m\\lambda', href: '#/teoria/interferencia-luz' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Mitos para avaliar, experimentos em casa, fórmulas e erros comuns.', tex: 'A = \\frac{p\'}{p}', href: '#/teoria/projetos-optica' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e explicar', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'luz-sombra', file: 'content/01-luz-sombra.md', group: 'v1', minutes: 25, lab: 'cores',
          title: 'A luz anda em linha reta: sombras e eclipses',
          summary: 'Entender · fontes de luz, raios, sombra e penumbra, câmara escura e como enxergamos.' },
        { id: 'reflexao', file: 'content/02-reflexao.md', group: 'v1', minutes: 25, lab: 'espelhos',
          title: 'Reflexão e espelhos planos',
          summary: 'Entender · reflexão regular e difusa, a imagem "atrás" do espelho, por que ela parece invertida.' },
        { id: 'refracao-conceito', file: 'content/03-refracao-conceito.md', group: 'v1', minutes: 25, lab: 'refracao',
          title: 'Refração: a luz que muda de rumo',
          summary: 'Entender · o canudo "quebrado", a piscina mais rasa do que parece, miragens e o arco-íris.' },
        { id: 'cores', file: 'content/04-cores.md', group: 'v1', minutes: 25, lab: 'cores',
          title: 'Cores: luz, pigmentos e o olho',
          summary: 'Entender · luz branca, mistura de luzes e de tintas, por que uma folha é verde e as telas usam RGB.' },
        { id: 'espelhos-curvos', file: 'content/05-espelhos-curvos.md', group: 'v2', minutes: 35, lab: 'espelhos',
          title: 'Espelhos côncavos e convexos',
          summary: 'Aplicar · foco, raios principais, imagens reais e virtuais, espelho de maquiagem e de garagem.' },
        { id: 'snell', file: 'content/06-snell.md', group: 'v2', minutes: 40, lab: 'refracao',
          title: 'Lei de Snell e reflexão total',
          summary: 'Aplicar · índice de refração, n₁ sen θ₁ = n₂ sen θ₂, ângulo limite, fibra óptica e brilho do diamante.' },
        { id: 'lentes', file: 'content/07-lentes.md', group: 'v2', minutes: 40, lab: 'lentes',
          title: 'Lentes e a equação das lentes',
          summary: 'Aplicar · convergentes e divergentes, raios principais, 1/f = 1/p + 1/p\', aumento e dioptria.' },
        { id: 'olho-oculos', file: 'content/08-olho-oculos.md', group: 'v2', minutes: 35, lab: 'lentes',
          title: 'O olho e as lentes corretivas',
          summary: 'Aplicar · acomodação, miopia, hipermetropia, presbiopia, astigmatismo e o grau dos óculos.' },
        { id: 'instrumentos', file: 'content/09-instrumentos.md', group: 'v2', minutes: 35, lab: 'lentes',
          title: 'Lupa, câmera, microscópio e telescópio',
          summary: 'Aplicar · aumento angular, objetiva e ocular, abertura, refratores e refletores.' },
        { id: 'interferencia-luz', file: 'content/10-interferencia-luz.md', group: 'v3', minutes: 40, lab: 'fendas',
          title: 'A luz é onda: interferência',
          summary: 'Analisar · experimento de Young, franjas, películas finas, bolhas de sabão e revestimentos antirreflexo.' },
        { id: 'difracao-luz', file: 'content/11-difracao-luz.md', group: 'v3', minutes: 35, lab: 'fendas',
          title: 'Difração, redes e o limite do que se vê',
          summary: 'Analisar · difração numa fenda, redes de difração, CDs, espectroscopia e resolução de telescópios.' },
        { id: 'polarizacao', file: 'content/12-polarizacao.md', group: 'v3', minutes: 35, lab: 'polarizacao',
          title: 'Polarização da luz',
          summary: 'Analisar · luz polarizada, lei de Malus, óculos de sol polarizados, telas LCD e cinema 3D.' },
        { id: 'optica-ceu', file: 'content/13-optica-ceu.md', group: 'v3', minutes: 35,
          title: 'Lasers, fibras e a óptica do céu',
          summary: 'Analisar e avaliar · laser, internet por fibra, céu azul, pôr do sol vermelho, halos e segurança com lasers.' },
        { id: 'projetos-optica', file: 'content/14-projetos-optica.md', group: 'v3', minutes: 40,
          title: 'Avaliar e criar: mitos, projetos e formulário',
          summary: 'Avaliar e criar · mitos para julgar, projetos em casa, formulário e erros comuns.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-eye', color: 'emerald',
            title: 'Conceitos primeiro, sem contas',
            duration: '7 dias · ~30 min/dia',
            audience: 'Está começando agora ou quer entender a luz antes de fazer contas.',
            steps: [
                { day: 'Dia 1', chapter: 'luz-sombra', lab: 'cores', task: 'Acenda as três luzes e veja as sombras coloridas.' },
                { day: 'Dia 2', chapter: 'reflexao', lab: 'espelhos', task: 'Mova o objeto diante do espelho plano.' },
                { day: 'Dia 3', chapter: 'refracao-conceito', lab: 'refracao', task: 'Mande o laser para dentro da água em ângulos diferentes.' },
                { day: 'Dia 4', chapter: 'cores', lab: 'cores', task: 'Misture luzes e depois filtros.' },
                { day: 'Dia 5', chapter: 'olho-oculos', lab: 'lentes', task: 'Leia as seções 1 e 2 e corrija um olho míope.' },
                { day: 'Dia 6', chapter: 'interferencia-luz', lab: 'fendas', task: 'Leia a seção 1 e abra a fenda dupla.' },
                { day: 'Dia 7', chapter: 'projetos-optica', task: 'Avalie os mitos. Escolha um projeto para fazer em casa.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-seedling', color: 'sky',
            title: 'Óptica completa, as três voltas',
            duration: '20 dias · ~45 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'luz-sombra', lab: 'cores', task: 'Luz e sombras.' },
                { day: 'Dia 2', chapter: 'reflexao', lab: 'espelhos', task: 'Reflexão.' },
                { day: 'Dia 3', chapter: 'refracao-conceito', lab: 'refracao', task: 'Refração.' },
                { day: 'Dia 4', chapter: 'cores', lab: 'cores', task: 'Cores.' },
                { day: 'Dias 5–6', chapter: 'espelhos-curvos', lab: 'espelhos', task: 'Ache o foco e forme uma imagem real.' },
                { day: 'Dia 7', chapter: 'snell', lab: 'refracao', task: 'Meça o ângulo limite da água.' },
                { day: 'Dias 8–9', chapter: 'lentes', lab: 'lentes', task: 'Confira a equação das lentes.' },
                { day: 'Dia 10', chapter: 'olho-oculos', lab: 'lentes', task: 'Calcule o grau de uns óculos.' },
                { day: 'Dias 11–12', chapter: 'instrumentos', lab: 'lentes', task: 'Monte uma lupa.' },
                { day: 'Dias 13–14', chapter: 'interferencia-luz', lab: 'fendas', task: 'Meça o espaçamento das franjas.' },
                { day: 'Dia 15', chapter: 'difracao-luz', lab: 'fendas', task: 'Feche a fenda e veja o padrão se abrir.' },
                { day: 'Dias 16–17', chapter: 'polarizacao', lab: 'polarizacao', task: 'Confira a lei de Malus.' },
                { day: 'Dia 18', chapter: 'optica-ceu', task: 'Lasers, fibras e o céu.' },
                { day: 'Dias 19–20', chapter: 'projetos-optica', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-magnifying-glass', color: 'violet',
            title: 'Aprofundar: voltas 2 e 3',
            duration: '8 dias · ~1 h/dia',
            audience: 'Já tem os conceitos alinhados e quer as contas, a análise e os projetos.',
            steps: [
                { day: 'Dia 1', chapter: 'espelhos-curvos', lab: 'espelhos', task: 'Preveja a posição da imagem antes de mover o objeto.' },
                { day: 'Dia 2', chapter: 'snell', lab: 'refracao', task: 'Calcule o ângulo limite do vidro e confira.' },
                { day: 'Dia 3', chapter: 'lentes', lab: 'lentes', task: 'Resolva a equação das lentes para três posições.' },
                { day: 'Dia 4', chapter: 'olho-oculos', lab: 'lentes', task: 'Calcule a lente para um ponto remoto de 50 cm.' },
                { day: 'Dia 5', chapter: 'instrumentos', lab: 'lentes', task: 'Calcule o aumento de um telescópio.' },
                { day: 'Dia 6', chapter: 'interferencia-luz', lab: 'fendas', task: 'Meça o comprimento de onda pelas franjas.' },
                { day: 'Dia 7', chapter: 'polarizacao', lab: 'polarizacao', task: 'Preveja a luz com três polarizadores.' },
                { day: 'Dia 8', chapter: 'projetos-optica', task: 'Avalie os mitos e monte a câmara escura.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Enxergamos um livro sobre a mesa porque:', opts: ['os olhos emitem raios que tocam o livro', 'a luz que bate no livro é refletida e chega aos olhos', 'o livro produz luz própria', 'o ar fica iluminado'], correct: 1, chapter: 'luz-sombra' },
        { q: 'Você se afasta 1 m de um espelho plano. A distância entre você e sua imagem aumenta:', opts: ['1 m', '2 m', '0,5 m', 'nada'], correct: 1, chapter: 'reflexao' },
        { q: 'Uma piscina vista de fora parece:', opts: ['mais funda do que é', 'mais rasa do que é', 'com a profundidade real', 'vazia'], correct: 1, chapter: 'refracao-conceito' },
        { q: 'Uma camiseta vermelha iluminada só com luz azul parece:', opts: ['vermelha', 'roxa', 'escura, quase preta', 'branca'], correct: 2, chapter: 'cores' },
        { q: 'Uma lente de aumento (lupa) é:', opts: ['divergente, mais fina no centro', 'convergente, mais grossa no centro', 'um espelho', 'um prisma'], correct: 1, chapter: 'lentes' },
        { q: 'O míope enxerga mal:', opts: ['de perto', 'de longe', 'cores', 'à noite apenas'], correct: 1, chapter: 'olho-oculos' },
        { q: 'As cores numa bolha de sabão vêm:', opts: ['de corantes no sabão', 'da interferência da luz refletida nas duas faces da película', 'do ar dentro da bolha', 'do reflexo do céu'], correct: 1, chapter: 'interferencia-luz' },
        { q: 'O céu é azul porque:', opts: ['reflete o mar', 'o ar espalha mais a luz azul do que a vermelha', 'o oxigênio é azul', 'o Sol é azul'], correct: 1, chapter: 'optica-ceu' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['luz-sombra', 'reflexao', 'refracao-conceito', 'cores'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: luz em linha reta, reflexão, refração e cores. As contas ficam muito mais fáceis depois.', extra: 'As perguntas que você errou estão entre as ideias erradas mais comuns sobre a luz.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Seus conceitos estão alinhados. Vá para as voltas 2 e 3: contas, análise e projetos.' };
    }
};
