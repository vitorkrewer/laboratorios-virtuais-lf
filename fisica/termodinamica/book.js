/* Livro Termodinâmica: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'termodinamica',
    title: 'Termodinâmica',
    subtitle: 'Calor, gases, motores e entropia, em três voltas',
    icon: 'fa-temperature-half',
    storage: 'fis.term',
    wikiTitle: 'Wiki de Termodinâmica',
    labs: [
        { id: 'particulas', label: 'Partículas', icon: 'fa-atom', name: 'Temperatura e agitação' },
        { id: 'aquecimento', label: 'Aquecimento', icon: 'fa-fire-burner', name: 'Curva de aquecimento e misturas' },
        { id: 'conducao', label: 'Isolamento', icon: 'fa-house-chimney', name: 'Condução e isolamento' },
        { id: 'gas', label: 'Gás no pistão', icon: 'fa-gauge-high', name: 'Gás ideal no pistão' },
        { id: 'motor', label: 'Motor', icon: 'fa-gear', name: 'Ciclos, motores e geladeiras' },
        { id: 'entropia', label: 'Entropia', icon: 'fa-shuffle', name: 'Mistura e entropia' }
    ],
    labsIntro: { title: 'Ver as partículas, depois medir', text: 'Cada simulador mostra o que o termômetro não mostra: as partículas se agitando, o calor passando de um bloco para outro, a água parada a 100 °C enquanto ferve, o gás empurrando o pistão, o motor girando seu ciclo e a mistura que nunca se desfaz sozinha. Os números vêm em seguida, para quem quiser conferir.' },
    home: {
        eyebrow: 'Termodinâmica',
        titleHtml: 'Calor não é temperatura, <em>e entropia não é bagunça.</em>',
        lead: 'Da xícara de café ao motor do carro, da geladeira ao clima da Terra: em três voltas de uma espiral. Na <strong>primeira</strong>, você observa e explica, quase sem contas. Na <strong>segunda</strong>, mede e prevê com contas simples. Na <strong>terceira</strong>, analisa máquinas, a entropia e o clima.',
        labPitch: 'Veja as partículas se agitando, ferva água e observe o termômetro parar, escolha o isolamento de uma casa, comprima um gás num pistão, gire um motor e misture dois gases que nunca se separam sozinhos.',
        formulas: [
            { label: 'CALOR', tex: 'Q = m\\,c\\,\\Delta T' },
            { label: 'GASES', tex: 'p\\,V = n\\,R\\,T' },
            { label: '1ª LEI', tex: '\\Delta U = Q - W' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e explicar', text: 'Temperatura e calor, dilatação, condução, convecção e radiação, mudanças de estado. Lembrar e entender, quase sem contas.', tex: 'T_A > T_B', href: '#/teoria/temperatura-calor' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Calor específico, calor latente, gases ideais, primeira lei, isolamento em números. Aplicar.', tex: 'p\\,V = n\\,R\\,T', href: '#/teoria/calor-especifico' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Máquinas térmicas, geladeiras e bombas de calor, entropia e a flecha do tempo, o balanço de energia da Terra. Analisar, avaliar e criar.', tex: '\\eta = 1 - \\frac{T_f}{T_q}', href: '#/teoria/maquinas' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Mitos para avaliar, experimentos em casa, fórmulas e erros comuns.', tex: '\\Delta S \\ge 0', href: '#/teoria/projetos-termo' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e explicar', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'temperatura-calor', file: 'content/01-temperatura-calor.md', group: 'v1', minutes: 25, lab: 'particulas',
          title: 'Temperatura e calor não são a mesma coisa',
          summary: 'Entender · agitação das partículas, equilíbrio térmico, por que o metal parece mais frio que a madeira.' },
        { id: 'dilatacao', file: 'content/02-dilatacao.md', group: 'v1', minutes: 25, lab: 'particulas',
          title: 'Dilatação e termômetros',
          summary: 'Entender · por que as coisas crescem ao esquentar, juntas de dilatação, a água esquisita a 4 °C, escalas de temperatura.' },
        { id: 'transferencia', file: 'content/03-transferencia.md', group: 'v1', minutes: 25, lab: 'conducao',
          title: 'Condução, convecção e radiação',
          summary: 'Entender · as três formas de o calor viajar, garrafa térmica, brisa do mar e o calor do Sol.' },
        { id: 'mudancas-estado', file: 'content/04-mudancas-estado.md', group: 'v1', minutes: 25, lab: 'aquecimento',
          title: 'Derreter, ferver e evaporar',
          summary: 'Entender · estados da matéria, a temperatura que para durante a fervura, suor e panela de pressão.' },
        { id: 'calor-especifico', file: 'content/05-calor-especifico.md', group: 'v2', minutes: 35, lab: 'aquecimento',
          title: 'Calor sensível e calor específico',
          summary: 'Aplicar · Q = m c ΔT, por que a água esquenta devagar, misturas e o equilíbrio térmico.' },
        { id: 'calor-latente', file: 'content/06-calor-latente.md', group: 'v2', minutes: 35, lab: 'aquecimento',
          title: 'Calor latente e curvas de aquecimento',
          summary: 'Aplicar · Q = m L, curva de aquecimento do gelo ao vapor, quanto custa ferver a água da massa.' },
        { id: 'gases', file: 'content/07-gases.md', group: 'v2', minutes: 40, lab: 'gas',
          title: 'Gases ideais: pressão, volume e temperatura',
          summary: 'Aplicar · p V = n R T, o zero absoluto, pneus, balões e a pressão vista pelas partículas.' },
        { id: 'primeira-lei', file: 'content/08-primeira-lei.md', group: 'v2', minutes: 40, lab: 'gas',
          title: 'Primeira lei: energia, calor e trabalho',
          summary: 'Aplicar · ΔU = Q − W, gás que esfria ao expandir, bomba de bicicleta que esquenta.' },
        { id: 'isolamento', file: 'content/09-isolamento.md', group: 'v2', minutes: 30, lab: 'conducao',
          title: 'Isolamento térmico em números',
          summary: 'Aplicar · condutividade, fluxo de calor por uma parede, camadas de isolamento e conta de energia.' },
        { id: 'maquinas', file: 'content/10-maquinas.md', group: 'v3', minutes: 40, lab: 'motor',
          title: 'Máquinas térmicas e o motor do carro',
          summary: 'Analisar · ciclos, trabalho como área no diagrama p × V, rendimento e o limite de Carnot.' },
        { id: 'refrigeracao', file: 'content/11-refrigeracao.md', group: 'v3', minutes: 35, lab: 'motor',
          title: 'Geladeira, ar-condicionado e bomba de calor',
          summary: 'Analisar · máquina térmica ao contrário, eficiência e por que a bomba de calor "fabrica" mais calor do que gasta.' },
        { id: 'entropia', file: 'content/12-entropia.md', group: 'v3', minutes: 40, lab: 'entropia',
          title: 'Entropia e a flecha do tempo',
          summary: 'Analisar e avaliar · segunda lei, contagem de arranjos, por que o café esfria e não esquenta sozinho.' },
        { id: 'clima-energia', file: 'content/13-clima-energia.md', group: 'v3', minutes: 35,
          title: 'O balanço de energia da Terra',
          summary: 'Analisar e avaliar · radiação que chega e que sai, efeito estufa, ilhas de calor e conforto térmico.' },
        { id: 'projetos-termo', file: 'content/14-projetos-termo.md', group: 'v3', minutes: 40,
          title: 'Avaliar e criar: mitos, projetos e formulário',
          summary: 'Avaliar e criar · mitos para julgar, projetos em casa, formulário e erros comuns.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-eye', color: 'emerald',
            title: 'Conceitos primeiro, sem contas',
            duration: '7 dias · ~30 min/dia',
            audience: 'Está começando agora ou quer entender calor e temperatura antes de fazer contas.',
            steps: [
                { day: 'Dia 1', chapter: 'temperatura-calor', lab: 'particulas', task: 'Ponha um bloco quente e um frio em contato e veja quem dá energia para quem.' },
                { day: 'Dia 2', chapter: 'dilatacao', lab: 'particulas', task: 'Aqueça o sólido e veja as partículas ocuparem mais espaço.' },
                { day: 'Dia 3', chapter: 'transferencia', lab: 'conducao', task: 'Troque o material da parede e compare quanto calor escapa.' },
                { day: 'Dia 4', chapter: 'mudancas-estado', lab: 'aquecimento', task: 'Aqueça o gelo e observe a temperatura parar duas vezes.' },
                { day: 'Dia 5', chapter: 'maquinas', lab: 'motor', task: 'Leia as seções 1 e 2 e gire o motor.' },
                { day: 'Dia 6', chapter: 'entropia', lab: 'entropia', task: 'Leia a seção 1, tire a divisória e espere as partículas se separarem sozinhas.' },
                { day: 'Dia 7', chapter: 'projetos-termo', task: 'Avalie os mitos. Escolha um projeto para fazer em casa.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-seedling', color: 'sky',
            title: 'Termodinâmica completa, as três voltas',
            duration: '20 dias · ~45 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'temperatura-calor', lab: 'particulas', task: 'Temperatura e calor.' },
                { day: 'Dia 2', chapter: 'dilatacao', lab: 'particulas', task: 'Dilatação e escalas.' },
                { day: 'Dia 3', chapter: 'transferencia', lab: 'conducao', task: 'Condução, convecção e radiação.' },
                { day: 'Dia 4', chapter: 'mudancas-estado', lab: 'aquecimento', task: 'Mudanças de estado.' },
                { day: 'Dias 5–6', chapter: 'calor-especifico', lab: 'aquecimento', task: 'Preveja a temperatura de uma mistura e confira.' },
                { day: 'Dia 7', chapter: 'calor-latente', lab: 'aquecimento', task: 'Meça a duração dos patamares.' },
                { day: 'Dias 8–9', chapter: 'gases', lab: 'gas', task: 'Dobre a temperatura e veja a pressão.' },
                { day: 'Dias 10–11', chapter: 'primeira-lei', lab: 'gas', task: 'Comprima o gás isolado e veja a temperatura subir.' },
                { day: 'Dia 12', chapter: 'isolamento', lab: 'conducao', task: 'Calcule o fluxo de calor de uma parede.' },
                { day: 'Dias 13–14', chapter: 'maquinas', lab: 'motor', task: 'Compare o rendimento com o de Carnot.' },
                { day: 'Dia 15', chapter: 'refrigeracao', lab: 'motor', task: 'Inverta o ciclo.' },
                { day: 'Dias 16–17', chapter: 'entropia', lab: 'entropia', task: 'Conte os arranjos.' },
                { day: 'Dia 18', chapter: 'clima-energia', task: 'Balanço de energia da Terra.' },
                { day: 'Dias 19–20', chapter: 'projetos-termo', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-magnifying-glass', color: 'violet',
            title: 'Aprofundar: voltas 2 e 3',
            duration: '8 dias · ~1 h/dia',
            audience: 'Já tem os conceitos alinhados e quer as contas, a análise e os projetos.',
            steps: [
                { day: 'Dia 1', chapter: 'calor-especifico', lab: 'aquecimento', task: 'Preveja a temperatura final de uma mistura.' },
                { day: 'Dia 2', chapter: 'calor-latente', lab: 'aquecimento', task: 'Calcule o tempo para ferver toda a água.' },
                { day: 'Dia 3', chapter: 'gases', lab: 'gas', task: 'Confira p V = n R T no pistão.' },
                { day: 'Dia 4', chapter: 'primeira-lei', lab: 'gas', task: 'Separe calor e trabalho numa compressão.' },
                { day: 'Dia 5', chapter: 'maquinas', lab: 'motor', task: 'Meça o trabalho como área do ciclo.' },
                { day: 'Dia 6', chapter: 'refrigeracao', lab: 'motor', task: 'Calcule o COP de uma bomba de calor.' },
                { day: 'Dia 7', chapter: 'entropia', lab: 'entropia', task: 'Calcule a variação de entropia de uma mistura.' },
                { day: 'Dia 8', chapter: 'projetos-termo', task: 'Avalie os mitos e faça o projeto da caixa térmica.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Uma panela de água fervendo e uma xícara da mesma água fervendo. Qual está mais quente (maior temperatura)?', opts: ['a panela', 'a xícara', 'as duas têm a mesma temperatura', 'depende do fogão'], correct: 2, chapter: 'temperatura-calor' },
        { q: 'Num dia frio, uma maçaneta de metal parece mais fria que a porta de madeira. Na verdade:', opts: ['o metal está mais frio', 'os dois estão na mesma temperatura; o metal tira calor da mão mais depressa', 'a madeira produz calor', 'o metal produz frio'], correct: 1, chapter: 'temperatura-calor' },
        { q: 'Um agasalho de lã aquece porque:', opts: ['produz calor', 'dificulta a saída do calor do corpo', 'atrai o calor do ambiente', 'tem temperatura maior'], correct: 1, chapter: 'transferencia' },
        { q: 'Enquanto a água ferve numa panela aberta, a temperatura dela:', opts: ['sobe sem parar', 'fica parada perto de 100 °C', 'cai', 'sobe e desce'], correct: 1, chapter: 'mudancas-estado' },
        { q: 'Mesma potência de fogo, 1 kg de água e 1 kg de óleo. Quem esquenta mais devagar?', opts: ['o óleo', 'a água', 'os dois iguais', 'depende da panela'], correct: 1, chapter: 'calor-especifico' },
        { q: 'Um pneu calibrado de manhã e rodado ao sol à tarde terá pressão:', opts: ['maior', 'menor', 'igual', 'zero'], correct: 0, chapter: 'gases' },
        { q: 'Um motor a combustão ideal pode transformar todo o calor do combustível em movimento?', opts: ['sim, se não houver atrito', 'não: sempre precisa jogar calor fora', 'sim, com combustível melhor', 'só motores elétricos'], correct: 1, chapter: 'maquinas' },
        { q: 'Um café quente esquecido na mesa:', opts: ['pode voltar a esquentar sozinho tirando calor do ar', 'esfria até a temperatura da sala e não volta sozinho', 'esquenta a sala até ferver', 'fica quente para sempre'], correct: 1, chapter: 'entropia' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['temperatura-calor', 'dilatacao', 'transferencia', 'mudancas-estado'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: temperatura e calor, as três formas de o calor viajar e as mudanças de estado. As contas ficam muito mais fáceis depois.', extra: 'As perguntas que você errou estão entre as ideias erradas mais comuns sobre calor.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Seus conceitos estão alinhados. Vá para as voltas 2 e 3: contas, análise e projetos.' };
    }
};
