/* Livro Físico-Química: configuração, capítulos (espiral em três voltas), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'fisico-quimica',
    title: 'Físico-Química',
    subtitle: 'Energia, velocidade, equilíbrio, pH e eletroquímica, em três voltas',
    icon: 'fa-fire-flame-curved',
    storage: 'qui.fq',
    wikiTitle: 'Wiki de Físico-Química',
    labs: [
        { id: 'entalpia', label: 'Energia', icon: 'fa-fire', name: 'Diagrama de energia e entalpia' },
        { id: 'colisoes', label: 'Velocidade', icon: 'fa-burst', name: 'Colisões, velocidade e meia-vida' },
        { id: 'equilibrio', label: 'Equilíbrio', icon: 'fa-arrows-left-right', name: 'Equilíbrio e Le Chatelier' },
        { id: 'ph', label: 'pH', icon: 'fa-droplet', name: 'pH, ácidos fracos e tampões' },
        { id: 'pilha', label: 'Pilhas', icon: 'fa-car-battery', name: 'Pilhas e eletrólise' }
    ],
    labsIntro: { title: 'Ver as moléculas decidirem', text: 'Cada simulador resolve as equações de verdade e mostra o que elas significam: a montanha de energia que uma reação precisa subir, as partículas que colidem e às vezes reagem, o equilíbrio que se desloca quando você o perturba, o pH calculado pelo balanço de cargas e a pilha que acende ao trocar os metais.' },
    home: {
        eyebrow: 'Físico-Química',
        titleHtml: 'Por que reage, quão rápido <em>e até onde vai.</em>',
        lead: 'Combustíveis, geladeira de remédios, pH do sangue, baterias e ferrugem: em três voltas de uma espiral. Na <strong>primeira</strong>, as ideias de energia, velocidade, equilíbrio e acidez, quase sem contas. Na <strong>segunda</strong>, entalpia, leis de velocidade, constantes de equilíbrio e pH em números. Na <strong>terceira</strong>, pilhas, corrosão e eletrólise.',
        labPitch: 'Compare a energia de combustíveis, aqueça as partículas e veja a reação acelerar, perturbe um equilíbrio, monte um tampão e meça o pH, troque os metais de uma pilha e calcule a massa depositada numa eletrólise.',
        formulas: [
            { label: 'HESS', tex: '\\Delta H = \\sum H_\\text{prod} - \\sum H_\\text{reag}' },
            { label: 'pH', tex: '\\mathrm{pH} = -\\log[\\mathrm{H^+}]' },
            { label: 'PILHA', tex: 'E = E_\\text{cát} - E_\\text{ân}' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e explicar', text: 'Reações que esquentam e esfriam, o que acelera uma reação, reações que vão e voltam, ácidos, bases e pH. Entender, quase sem contas.', tex: '\\text{reagentes} \\rightleftharpoons \\text{produtos}', href: '#/teoria/energia-reacoes' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Entalpia e lei de Hess, leis de velocidade e meia-vida, constante de equilíbrio, pH de ácidos fortes e fracos, tampões. Aplicar.', tex: 'K = \\dfrac{[\\mathrm{C}]^c[\\mathrm{D}]^d}{[\\mathrm{A}]^a[\\mathrm{B}]^b}', href: '#/teoria/termoquimica' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Pilhas, baterias e corrosão; eletrólise e leis de Faraday. Analisar e avaliar.', tex: 'm = \\dfrac{M\\,I\\,t}{n\\,F}', href: '#/teoria/eletroquimica' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Mitos para avaliar, projetos em casa, fórmulas e erros comuns.', tex: 'K_w = 10^{-14}', href: '#/teoria/projetos-fq' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e explicar', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'energia-reacoes', file: 'content/01-energia-reacoes.md', group: 'v1', minutes: 25, lab: 'entalpia',
          title: 'Reações que esquentam e que esfriam',
          summary: 'Entender · exotérmica e endotérmica, energia das ligações, combustíveis, bolsas quentes e frias.' },
        { id: 'velocidade-conceito', file: 'content/02-velocidade-conceito.md', group: 'v1', minutes: 25, lab: 'colisoes',
          title: 'O que acelera uma reação',
          summary: 'Entender · colisões, energia de ativação, temperatura, concentração, superfície e catalisadores.' },
        { id: 'equilibrio-conceito', file: 'content/03-equilibrio-conceito.md', group: 'v1', minutes: 25, lab: 'equilibrio',
          title: 'Reações que vão e voltam',
          summary: 'Entender · reações reversíveis, equilíbrio dinâmico e o princípio de Le Chatelier em palavras.' },
        { id: 'acidos-ph-conceito', file: 'content/04-acidos-ph-conceito.md', group: 'v1', minutes: 25, lab: 'ph',
          title: 'Ácidos, bases e a escala de pH',
          summary: 'Entender · o que o pH mede, a escala logarítmica, indicadores e pH no corpo, no solo e na chuva.' },
        { id: 'termoquimica', file: 'content/05-termoquimica.md', group: 'v2', minutes: 40, lab: 'entalpia',
          title: 'Termoquímica: entalpia e lei de Hess',
          summary: 'Aplicar · ΔH, entalpias de formação e de combustão, lei de Hess, energia de ligação e poder calorífico.' },
        { id: 'cinetica', file: 'content/06-cinetica.md', group: 'v2', minutes: 40, lab: 'colisoes',
          title: 'Cinética: leis de velocidade e meia-vida',
          summary: 'Aplicar · lei de velocidade, ordem, meia-vida de primeira ordem (fármacos e radioisótopos) e Arrhenius.' },
        { id: 'equilibrio-constante', file: 'content/07-equilibrio-constante.md', group: 'v2', minutes: 40, lab: 'equilibrio',
          title: 'A constante de equilíbrio',
          summary: 'Aplicar · Kc e Kp, quociente Q, tabela de equilíbrio e o processo Haber-Bosch.' },
        { id: 'ph-calculos', file: 'content/08-ph-calculos.md', group: 'v2', minutes: 40, lab: 'ph',
          title: 'pH em números: ácidos fortes e fracos',
          summary: 'Aplicar · Kw, pH e pOH, Ka e pKa, grau de ionização, sais que mudam o pH e fármacos ionizados.' },
        { id: 'tampoes', file: 'content/09-tampoes.md', group: 'v2', minutes: 40, lab: 'ph',
          title: 'Tampões e o pH do sangue',
          summary: 'Aplicar · Henderson-Hasselbalch, capacidade do tampão, o sistema bicarbonato e acidose e alcalose.' },
        { id: 'eletroquimica', file: 'content/10-eletroquimica.md', group: 'v3', minutes: 40, lab: 'pilha',
          title: 'Pilhas, baterias e corrosão',
          summary: 'Analisar · oxirredução, potenciais padrão, pilha de Daniell, baterias de lítio e proteção contra corrosão.' },
        { id: 'eletrolise', file: 'content/11-eletrolise.md', group: 'v3', minutes: 40, lab: 'pilha',
          title: 'Eletrólise e as leis de Faraday',
          summary: 'Analisar · eletrólise ígnea e aquosa, galvanoplastia, alumínio, cloro-soda, hidrogênio verde e cálculos de Faraday.' },
        { id: 'projetos-fq', file: 'content/12-projetos-fq.md', group: 'v3', minutes: 35,
          title: 'Avaliar e criar: mitos, projetos e formulário',
          summary: 'Avaliar e criar · água alcalina, "detox", projetos com pilha e indicador, formulário e erros comuns.' }
    ],
    paths: [
        {
            id: 'conceitos-6', icon: 'fa-eye', color: 'emerald',
            title: 'Conceitos primeiro, sem contas',
            duration: '6 dias · ~30 min/dia',
            audience: 'Está começando a Físico-Química ou quer entender antes de calcular.',
            steps: [
                { day: 'Dia 1', chapter: 'energia-reacoes', lab: 'entalpia', task: 'Compare a queima do metano com a bolsa fria.' },
                { day: 'Dia 2', chapter: 'velocidade-conceito', lab: 'colisoes', task: 'Aqueça as partículas e ligue o catalisador.' },
                { day: 'Dia 3', chapter: 'equilibrio-conceito', lab: 'equilibrio', task: 'Acrescente reagente e veja o equilíbrio se deslocar.' },
                { day: 'Dia 4', chapter: 'acidos-ph-conceito', lab: 'ph', task: 'Meça o pH do vinagre e da amônia.' },
                { day: 'Dia 5', chapter: 'eletroquimica', lab: 'pilha', task: 'Leia as seções 1 e 2 e monte a pilha de Daniell.' },
                { day: 'Dia 6', chapter: 'projetos-fq', task: 'Avalie os mitos e escolha um projeto.' }
            ]
        },
        {
            id: 'completo-16', icon: 'fa-seedling', color: 'sky',
            title: 'Físico-Química completa, as três voltas',
            duration: '16 dias · ~45 min/dia',
            audience: 'Quer o livro inteiro, como numa disciplina de Química Geral II ou Físico-Química básica.',
            steps: [
                { day: 'Dia 1', chapter: 'energia-reacoes', lab: 'entalpia', task: 'Exo e endotérmica.' },
                { day: 'Dia 2', chapter: 'velocidade-conceito', lab: 'colisoes', task: 'Teoria das colisões.' },
                { day: 'Dia 3', chapter: 'equilibrio-conceito', lab: 'equilibrio', task: 'Equilíbrio dinâmico.' },
                { day: 'Dia 4', chapter: 'acidos-ph-conceito', lab: 'ph', task: 'A escala de pH.' },
                { day: 'Dias 5–6', chapter: 'termoquimica', lab: 'entalpia', task: 'Lei de Hess e poder calorífico.' },
                { day: 'Dias 7–8', chapter: 'cinetica', lab: 'colisoes', task: 'Meia-vida e Arrhenius.' },
                { day: 'Dia 9', chapter: 'equilibrio-constante', lab: 'equilibrio', task: 'K, Q e a tabela de equilíbrio.' },
                { day: 'Dias 10–11', chapter: 'ph-calculos', lab: 'ph', task: 'pH de ácidos fracos.' },
                { day: 'Dia 12', chapter: 'tampoes', lab: 'ph', task: 'O tampão do sangue.' },
                { day: 'Dias 13–14', chapter: 'eletroquimica', lab: 'pilha', task: 'Pilhas e corrosão.' },
                { day: 'Dia 15', chapter: 'eletrolise', lab: 'pilha', task: 'Faraday.' },
                { day: 'Dia 16', chapter: 'projetos-fq', task: 'Mitos e projeto.' }
            ]
        },
        {
            id: 'engenharia-6', icon: 'fa-gears', color: 'amber',
            title: 'Engenharias',
            duration: '6 dias · ~1 h/dia',
            audience: 'Estudantes de engenharia: energia, velocidade de processos, materiais e eletroquímica.',
            steps: [
                { day: 'Dia 1', chapter: 'termoquimica', lab: 'entalpia', task: 'Poder calorífico de combustíveis.' },
                { day: 'Dia 2', chapter: 'cinetica', lab: 'colisoes', task: 'Arrhenius e catalisadores.' },
                { day: 'Dia 3', chapter: 'equilibrio-constante', lab: 'equilibrio', task: 'Haber-Bosch: pressão, temperatura e rendimento.' },
                { day: 'Dia 4', chapter: 'eletroquimica', lab: 'pilha', task: 'Corrosão e proteção catódica.' },
                { day: 'Dia 5', chapter: 'eletrolise', lab: 'pilha', task: 'Galvanoplastia e alumínio.' },
                { day: 'Dia 6', chapter: 'projetos-fq', task: 'Formulário e projeto.' }
            ]
        },
        {
            id: 'ambiental-6', icon: 'fa-water', color: 'teal',
            title: 'Engenharia Ambiental',
            duration: '6 dias · ~1 h/dia',
            audience: 'Estudantes de Engenharia Ambiental e Sanitária: água, ar e solo.',
            steps: [
                { day: 'Dia 1', chapter: 'acidos-ph-conceito', lab: 'ph', task: 'pH da chuva, dos rios e do solo.' },
                { day: 'Dia 2', chapter: 'equilibrio-conceito', lab: 'equilibrio', task: 'CO₂ dissolvido e acidificação dos oceanos.' },
                { day: 'Dia 3', chapter: 'ph-calculos', lab: 'ph', task: 'Ácidos fracos e o ácido hipocloroso da cloração.' },
                { day: 'Dia 4', chapter: 'tampoes', lab: 'ph', task: 'Alcalinidade e tampões naturais.' },
                { day: 'Dia 5', chapter: 'cinetica', lab: 'colisoes', task: 'Decaimento de primeira ordem de poluentes.' },
                { day: 'Dia 6', chapter: 'eletroquimica', lab: 'pilha', task: 'Corrosão de tubulações e metais na água.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Uma reação que libera calor para o ambiente é:', opts: ['endotérmica', 'exotérmica', 'em equilíbrio', 'catalisada'], correct: 1, chapter: 'energia-reacoes' },
        { q: 'Alimentos estragam mais devagar na geladeira porque:', opts: ['o frio mata todos os microrganismos', 'a temperatura menor deixa as reações mais lentas', 'a geladeira tira o oxigênio', 'o frio muda o pH'], correct: 1, chapter: 'velocidade-conceito' },
        { q: 'Um catalisador:', opts: ['é consumido na reação', 'aumenta a energia liberada', 'diminui a energia de ativação', 'desloca o equilíbrio'], correct: 2, chapter: 'velocidade-conceito' },
        { q: 'No equilíbrio químico:', opts: ['a reação parou', 'as velocidades da ida e da volta são iguais', 'só existem produtos', 'as concentrações são sempre iguais'], correct: 1, chapter: 'equilibrio-conceito' },
        { q: 'Uma solução de pH 3 comparada a uma de pH 5 tem [H⁺]:', opts: ['2 vezes maior', '20 vezes maior', '100 vezes maior', 'menor'], correct: 2, chapter: 'acidos-ph-conceito' },
        { q: 'Um ácido fraco 0,1 mol/L tem pH:', opts: ['igual a 1', 'maior que 1', 'menor que 1', 'igual a 7'], correct: 1, chapter: 'ph-calculos' },
        { q: 'Numa pilha, o polo onde ocorre a oxidação é o:', opts: ['cátodo', 'ânodo', 'eletrólito', 'fio'], correct: 1, chapter: 'eletroquimica' },
        { q: 'A galvanização protege o aço porque o zinco:', opts: ['é menos reativo', 'oxida no lugar do ferro', 'é isolante', 'não conduz'], correct: 1, chapter: 'eletroquimica' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['energia-reacoes', 'velocidade-conceito', 'equilibrio-conceito', 'acidos-ph-conceito'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-6', msg: 'Comece pela primeira volta: energia, velocidade, equilíbrio e pH em palavras. As contas da segunda volta ficam muito mais fáceis.', extra: 'Se o logaritmo do pH assustar, a Matemática tem um livro de Funções com exponencial e logaritmo do zero.' };
        if (needs.length) return { path: 'completo-16', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'engenharia-6', msg: 'Excelente! Siga a trilha do seu curso: Engenharias, Ambiental, ou a rota de Farmácia no hub.' };
    }
};
