/* Livro Eletromagnetismo: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'eletromagnetismo',
    title: 'Eletromagnetismo',
    subtitle: 'Cargas, circuitos, ímãs e luz, em três voltas',
    icon: 'fa-bolt',
    storage: 'fis.em',
    wikiTitle: 'Wiki de Eletromagnetismo',
    labs: [
        { id: 'campo', label: 'Cargas e campo', icon: 'fa-plus-minus', name: 'Cargas, forças e campo elétrico' },
        { id: 'circuito', label: 'Circuitos', icon: 'fa-lightbulb', name: 'Circuitos e consumo' },
        { id: 'capacitor', label: 'Capacitor', icon: 'fa-car-battery', name: 'Capacitor carregando' },
        { id: 'ima', label: 'Ímãs', icon: 'fa-magnet', name: 'Ímãs, correntes e motor' },
        { id: 'inducao', label: 'Indução', icon: 'fa-arrows-rotate', name: 'Indução, gerador e transformador' },
        { id: 'ondaem', label: 'Onda eletromagnética', icon: 'fa-tower-broadcast', name: 'Onda eletromagnética e espectro' }
    ],
    labsIntro: { title: 'Ver o invisível, depois medir', text: 'Eletricidade e magnetismo não se veem. Os simuladores desenham o que está lá: as setas do campo em volta das cargas, os elétrons andando no fio, o brilho de cada lâmpada, as limalhas em volta do ímã, a agulha que pula quando o ímã entra na bobina e a onda que sai da antena. Os números vêm em seguida, para quem quiser conferir.' },
    home: {
        eyebrow: 'Eletromagnetismo',
        titleHtml: 'Da tomada à luz das estrelas, <em>uma força só.</em>',
        lead: 'Cargas, circuitos, ímãs, motores, geradores e ondas de rádio são faces da mesma física, em três voltas de uma espiral. Na <strong>primeira</strong>, você observa e explica, quase sem contas. Na <strong>segunda</strong>, mede e prevê. Na <strong>terceira</strong>, analisa geradores, a rede elétrica e a luz como onda eletromagnética.',
        labPitch: 'Espalhe cargas e veja o campo, monte circuitos e acenda lâmpadas, carregue um capacitor, gire um motor, passe um ímã por uma bobina e acenda uma lâmpada sem pilha, e solte uma onda de rádio de uma antena.',
        formulas: [
            { label: 'COULOMB', tex: 'F = k\\,\\frac{q_1 q_2}{d^2}' },
            { label: 'OHM', tex: 'U = R\\,i' },
            { label: 'FARADAY', tex: '\\varepsilon = -\\frac{\\Delta\\Phi}{\\Delta t}' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e explicar', text: 'Cargas e eletrização, corrente e tensão em palavras, ímãs e bússolas, energia elétrica e segurança em casa. Lembrar e entender, quase sem contas.', tex: '+\\ -', href: '#/teoria/cargas' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Lei de Coulomb e campo, potencial e capacitores, lei de Ohm, série e paralelo, potência e conta de luz, corrente que gera campo. Aplicar.', tex: 'P = U\\,i', href: '#/teoria/coulomb-campo' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Indução e geradores, corrente alternada e transformadores, ondas eletromagnéticas, eletricidade no corpo. Analisar, avaliar e criar.', tex: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}', href: '#/teoria/inducao' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Mitos para avaliar, experimentos seguros em casa, fórmulas e erros comuns.', tex: 'E = P\\,\\Delta t', href: '#/teoria/projetos-em' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e explicar', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'cargas', file: 'content/01-cargas.md', group: 'v1', minutes: 25, lab: 'campo',
          title: 'Cargas elétricas e eletrização',
          summary: 'Entender · positivo e negativo, atração e repulsão, atrito, indução, raios e para-raios.' },
        { id: 'corrente-conceito', file: 'content/02-corrente-conceito.md', group: 'v1', minutes: 25, lab: 'circuito',
          title: 'Corrente, tensão e resistência em palavras',
          summary: 'Entender · o circuito fechado, a analogia da água, condutores e isolantes, por que a lâmpada acende na hora.' },
        { id: 'imas', file: 'content/03-imas.md', group: 'v1', minutes: 25, lab: 'ima',
          title: 'Ímãs e o campo magnético da Terra',
          summary: 'Entender · polos, linhas de campo, bússola, o ímã que não se separa e a proteção magnética da Terra.' },
        { id: 'energia-casa', file: 'content/04-energia-casa.md', group: 'v1', minutes: 25, lab: 'circuito',
          title: 'Energia elétrica em casa e segurança',
          summary: 'Entender · potência dos aparelhos, disjuntor, aterramento, choque elétrico e como evitá-lo.' },
        { id: 'coulomb-campo', file: 'content/05-coulomb-campo.md', group: 'v2', minutes: 40, lab: 'campo',
          title: 'Lei de Coulomb e campo elétrico',
          summary: 'Aplicar · F = k q₁ q₂ / d², campo de uma carga, linhas de campo e a gaiola de Faraday.' },
        { id: 'potencial-capacitores', file: 'content/06-potencial-capacitores.md', group: 'v2', minutes: 35, lab: 'capacitor',
          title: 'Potencial elétrico e capacitores',
          summary: 'Aplicar · volt como energia por carga, capacitor, carga e descarga, flash e desfibrilador.' },
        { id: 'ohm-circuitos', file: 'content/07-ohm-circuitos.md', group: 'v2', minutes: 40, lab: 'circuito',
          title: 'Lei de Ohm, série e paralelo',
          summary: 'Aplicar · U = R i, resistência equivalente, por que as tomadas de casa estão em paralelo.' },
        { id: 'potencia-consumo', file: 'content/08-potencia-consumo.md', group: 'v2', minutes: 30, lab: 'circuito',
          title: 'Potência elétrica e conta de luz',
          summary: 'Aplicar · P = U i, kWh, chuveiro e geladeira na conta, escolha de fios e disjuntores.' },
        { id: 'campo-corrente', file: 'content/09-campo-corrente.md', group: 'v2', minutes: 35, lab: 'ima',
          title: 'Corrente gera campo: eletroímãs e motores',
          summary: 'Aplicar · experiência de Oersted, bobinas, eletroímãs, força num fio e o motor elétrico.' },
        { id: 'inducao', file: 'content/10-inducao.md', group: 'v3', minutes: 40, lab: 'inducao',
          title: 'Indução eletromagnética e geradores',
          summary: 'Analisar · lei de Faraday, lei de Lenz, gerador, freio magnético e carregador por indução.' },
        { id: 'rede-eletrica', file: 'content/11-rede-eletrica.md', group: 'v3', minutes: 35, lab: 'inducao',
          title: 'Corrente alternada, transformadores e a rede',
          summary: 'Analisar · 60 Hz, transformador, por que a transmissão é em alta tensão, usinas e perdas.' },
        { id: 'ondas-em', file: 'content/12-ondas-em.md', group: 'v3', minutes: 40, lab: 'ondaem',
          title: 'Maxwell e as ondas eletromagnéticas',
          summary: 'Analisar · campo que gera campo, a velocidade da luz calculada, o espectro do rádio aos raios gama.' },
        { id: 'eletricidade-vida', file: 'content/13-eletricidade-vida.md', group: 'v3', minutes: 35,
          title: 'Eletricidade no corpo e na tecnologia',
          summary: 'Analisar e avaliar · neurônios, coração e eletrocardiograma, desfibrilador, celulares e mitos de radiação.' },
        { id: 'projetos-em', file: 'content/14-projetos-em.md', group: 'v3', minutes: 40,
          title: 'Avaliar e criar: mitos, projetos e formulário',
          summary: 'Avaliar e criar · mitos para julgar, projetos seguros em casa, formulário e erros comuns.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-eye', color: 'emerald',
            title: 'Conceitos primeiro, sem contas',
            duration: '7 dias · ~30 min/dia',
            audience: 'Está começando agora ou quer entender eletricidade e magnetismo antes de fazer contas.',
            steps: [
                { day: 'Dia 1', chapter: 'cargas', lab: 'campo', task: 'Ponha duas cargas iguais e duas opostas e compare as setas.' },
                { day: 'Dia 2', chapter: 'corrente-conceito', lab: 'circuito', task: 'Abra a chave e veja a corrente parar no circuito inteiro.' },
                { day: 'Dia 3', chapter: 'imas', lab: 'ima', task: 'Arraste o ímã e observe as bússolas.' },
                { day: 'Dia 4', chapter: 'energia-casa', lab: 'circuito', task: 'Ligue aparelhos até o disjuntor desarmar.' },
                { day: 'Dia 5', chapter: 'inducao', lab: 'inducao', task: 'Leia as seções 1 e 2 e passe o ímã pela bobina.' },
                { day: 'Dia 6', chapter: 'ondas-em', lab: 'ondaem', task: 'Leia a seção 3 e percorra o espectro.' },
                { day: 'Dia 7', chapter: 'projetos-em', task: 'Avalie os mitos. Escolha um projeto seguro para fazer em casa.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-seedling', color: 'sky',
            title: 'Eletromagnetismo completo, as três voltas',
            duration: '20 dias · ~45 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'cargas', lab: 'campo', task: 'Cargas e eletrização.' },
                { day: 'Dia 2', chapter: 'corrente-conceito', lab: 'circuito', task: 'Corrente, tensão e resistência.' },
                { day: 'Dia 3', chapter: 'imas', lab: 'ima', task: 'Ímãs e bússolas.' },
                { day: 'Dia 4', chapter: 'energia-casa', lab: 'circuito', task: 'Energia e segurança.' },
                { day: 'Dias 5–6', chapter: 'coulomb-campo', lab: 'campo', task: 'Dobre a distância e veja a força cair para um quarto.' },
                { day: 'Dia 7', chapter: 'potencial-capacitores', lab: 'capacitor', task: 'Meça o tempo de carga do capacitor.' },
                { day: 'Dias 8–9', chapter: 'ohm-circuitos', lab: 'circuito', task: 'Compare lâmpadas em série e em paralelo.' },
                { day: 'Dia 10', chapter: 'potencia-consumo', lab: 'circuito', task: 'Calcule a conta de luz da casa do simulador.' },
                { day: 'Dias 11–12', chapter: 'campo-corrente', lab: 'ima', task: 'Gire o motor e inverta a corrente.' },
                { day: 'Dias 13–14', chapter: 'inducao', lab: 'inducao', task: 'Relacione a rapidez do ímã com a tensão.' },
                { day: 'Dia 15', chapter: 'rede-eletrica', lab: 'inducao', task: 'Projete um transformador de 127 V para 12 V.' },
                { day: 'Dias 16–17', chapter: 'ondas-em', lab: 'ondaem', task: 'Calcule o comprimento de onda de uma rádio FM.' },
                { day: 'Dia 18', chapter: 'eletricidade-vida', task: 'Eletricidade no corpo.' },
                { day: 'Dias 19–20', chapter: 'projetos-em', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-magnifying-glass', color: 'violet',
            title: 'Aprofundar: voltas 2 e 3',
            duration: '8 dias · ~1 h/dia',
            audience: 'Já tem os conceitos alinhados e quer as contas, a análise e os projetos.',
            steps: [
                { day: 'Dia 1', chapter: 'coulomb-campo', lab: 'campo', task: 'Confira a lei do inverso do quadrado.' },
                { day: 'Dia 2', chapter: 'potencial-capacitores', lab: 'capacitor', task: 'Meça a constante de tempo RC.' },
                { day: 'Dia 3', chapter: 'ohm-circuitos', lab: 'circuito', task: 'Calcule as correntes de um circuito misto.' },
                { day: 'Dia 4', chapter: 'potencia-consumo', lab: 'circuito', task: 'Dimensione o disjuntor de um chuveiro.' },
                { day: 'Dia 5', chapter: 'campo-corrente', lab: 'ima', task: 'Analise o torque no motor.' },
                { day: 'Dia 6', chapter: 'inducao', lab: 'inducao', task: 'Calcule a tensão induzida pela variação de fluxo.' },
                { day: 'Dia 7', chapter: 'rede-eletrica', lab: 'inducao', task: 'Compare perdas em 13,8 kV e em 500 kV.' },
                { day: 'Dia 8', chapter: 'projetos-em', task: 'Avalie os mitos e faça o projeto do eletroímã.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Um pente atritado no cabelo atrai pedacinhos de papel. Isso acontece porque o pente:', opts: ['ficou magnetizado', 'ficou eletricamente carregado', 'esquentou', 'ganhou massa'], correct: 1, chapter: 'cargas' },
        { q: 'Numa lanterna ligada, a corrente elétrica:', opts: ['se gasta na lâmpada e volta menor', 'é a mesma em todo o circuito em série', 'só existe no fio que sai da pilha', 'vai da lâmpada para a pilha'], correct: 1, chapter: 'corrente-conceito' },
        { q: 'Se você partir um ímã ao meio:', opts: ['fica um pedaço só norte e outro só sul', 'cada pedaço vira um ímã com norte e sul', 'os pedaços perdem o magnetismo', 'os pedaços se repelem para sempre'], correct: 1, chapter: 'imas' },
        { q: 'O que torna um choque elétrico perigoso é principalmente:', opts: ['a cor do fio', 'a corrente que passa pelo corpo', 'o tamanho da tomada', 'a marca do aparelho'], correct: 1, chapter: 'energia-casa' },
        { q: 'Dobrando a distância entre duas cargas, a força entre elas:', opts: ['cai pela metade', 'cai para um quarto', 'dobra', 'não muda'], correct: 1, chapter: 'coulomb-campo' },
        { q: 'As tomadas de uma casa estão ligadas:', opts: ['em série, uma depois da outra', 'em paralelo, todas com a mesma tensão', 'cada uma num gerador', 'de qualquer jeito'], correct: 1, chapter: 'ohm-circuitos' },
        { q: 'Um ímã parado dentro de uma bobina ligada a uma lâmpada:', opts: ['acende a lâmpada continuamente', 'não produz corrente; é preciso movimento', 'queima a lâmpada', 'gera corrente contínua forte'], correct: 1, chapter: 'inducao' },
        { q: 'Luz, ondas de rádio e raios X são:', opts: ['coisas sem relação', 'ondas eletromagnéticas com frequências diferentes', 'ondas sonoras', 'partículas de matéria'], correct: 1, chapter: 'ondas-em' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['cargas', 'corrente-conceito', 'imas', 'energia-casa'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: cargas, corrente em palavras, ímãs e segurança elétrica. As contas ficam muito mais fáceis depois.', extra: 'As perguntas que você errou estão entre as ideias erradas mais comuns sobre eletricidade.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Seus conceitos estão alinhados. Vá para as voltas 2 e 3: contas, análise e projetos.' };
    }
};
