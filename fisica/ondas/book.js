/* Livro Oscilações e ondas: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'ondas',
    title: 'Oscilações e ondas',
    subtitle: 'Balanços, cordas, som e luz que se somam, em três voltas',
    icon: 'fa-wave-square',
    storage: 'fis.ond',
    wikiTitle: 'Wiki de Oscilações e ondas',
    labs: [
        { id: 'pendulo', label: 'Pêndulo e mola', icon: 'fa-clock', name: 'Pêndulo e massa-mola' },
        { id: 'ressonancia', label: 'Ressonância', icon: 'fa-wave-square', name: 'Oscilação forçada e ressonância' },
        { id: 'corda', label: 'Corda', icon: 'fa-guitar', name: 'Ondas numa corda' },
        { id: 'som', label: 'Som', icon: 'fa-volume-high', name: 'Altura, volume e timbre' },
        { id: 'cuba', label: 'Cuba de ondas', icon: 'fa-water', name: 'Interferência e difração' },
        { id: 'doppler', label: 'Doppler', icon: 'fa-truck-medical', name: 'Efeito Doppler' }
    ],
    labsIntro: { title: 'Ver e ouvir primeiro, calcular depois', text: 'Cada simulador começa pelo que se vê e se ouve: o pêndulo que marca o tempo, o balanço que cresce no ritmo certo, a corda que vibra em gomos, o som que muda de altura e de timbre, as ondas que se somam na água e a sirene que muda de tom ao passar. Os números vêm em seguida, para quem quiser conferir.' },
    home: {
        eyebrow: 'Oscilações e ondas',
        titleHtml: 'Tudo o que vai e volta, <em>e o que se espalha.</em>',
        lead: 'Do balanço ao violão, do terremoto ao ultrassom: a mesma física em três voltas de uma espiral. Na <strong>primeira</strong>, você observa e ouve, quase sem contas. Na <strong>segunda</strong>, mede e prevê com contas simples. Na <strong>terceira</strong>, analisa fenômenos e cria projetos.',
        labPitch: 'Solte um pêndulo, empurre um balanço no ritmo certo, faça uma corda vibrar em gomos, ouça e veja um som, some ondas numa cuba d’água e escute a sirene de uma ambulância passar.',
        formulas: [
            { label: 'PERÍODO', tex: 'T = \\frac{1}{f}' },
            { label: 'ONDA', tex: 'v = \\lambda\\,f' },
            { label: 'PÊNDULO', tex: 'T = 2\\pi\\sqrt{L/g}' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e ouvir', text: 'O que oscila, o que é uma onda, o som e a ressonância. Lembrar e entender, quase sem contas.', tex: 'T = \\frac{1}{f}', href: '#/teoria/oscilacoes' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Pêndulo e mola em números, energia e amortecimento, v = λf, cordas e tubos, decibéis. Aplicar.', tex: 'v = \\lambda\\,f', href: '#/teoria/mhs' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Interferência e batimentos, Doppler, reflexão, refração e difração, terremotos e ultrassom. Analisar, avaliar e criar.', tex: 'f\' = f\\,\\frac{v}{v - v_f}', href: '#/teoria/interferencia' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Mitos para avaliar, experimentos em casa, fórmulas e erros comuns.', tex: 'I \\propto A^2', href: '#/teoria/projetos-ondas' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e ouvir', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'oscilacoes', file: 'content/01-oscilacoes.md', group: 'v1', minutes: 25, lab: 'pendulo',
          title: 'O que oscila?',
          summary: 'Entender · equilíbrio, força restauradora, período, frequência e amplitude em palavras.' },
        { id: 'ondas-conceito', file: 'content/02-ondas-conceito.md', group: 'v1', minutes: 25, lab: 'corda',
          title: 'O que é uma onda?',
          summary: 'Entender · energia que viaja sem levar matéria, ondas transversais e longitudinais, pulso e onda.' },
        { id: 'som-conceito', file: 'content/03-som-conceito.md', group: 'v1', minutes: 25, lab: 'som',
          title: 'O som: o que é e como ouvimos',
          summary: 'Entender · som como onda de pressão, altura, volume e timbre, o ouvido e o silêncio do espaço.' },
        { id: 'ressonancia-conceito', file: 'content/04-ressonancia-conceito.md', group: 'v1', minutes: 25, lab: 'ressonancia',
          title: 'Ressonância no dia a dia',
          summary: 'Entender · frequência natural, empurrar no ritmo certo, pontes, taças e instrumentos.' },
        { id: 'mhs', file: 'content/05-mhs.md', group: 'v2', minutes: 40, lab: 'pendulo',
          title: 'Pêndulo e mola em números',
          summary: 'Aplicar · movimento harmônico simples, período da mola e do pêndulo, o relógio de pêndulo.' },
        { id: 'energia-amortecimento', file: 'content/06-energia-amortecimento.md', group: 'v2', minutes: 35, lab: 'ressonancia',
          title: 'Energia, amortecimento e oscilação forçada',
          summary: 'Aplicar · troca entre energia cinética e potencial, atrito que amortece, curva de ressonância.' },
        { id: 'equacao-onda', file: 'content/07-equacao-onda.md', group: 'v2', minutes: 35, lab: 'corda',
          title: 'Velocidade, comprimento de onda e frequência',
          summary: 'Aplicar · v = λf, velocidade numa corda e no ar, rádio, Wi-Fi e o espectro.' },
        { id: 'cordas-tubos', file: 'content/08-cordas-tubos.md', group: 'v2', minutes: 40, lab: 'corda',
          title: 'Ondas estacionárias: cordas e tubos',
          summary: 'Aplicar · nós e ventres, harmônicos, violão, flauta e a escala musical.' },
        { id: 'decibeis', file: 'content/09-decibeis.md', group: 'v2', minutes: 30, lab: 'som',
          title: 'Intensidade e decibéis',
          summary: 'Aplicar · intensidade, escala de decibéis, distância e proteção auditiva.' },
        { id: 'interferencia', file: 'content/10-interferencia.md', group: 'v3', minutes: 40, lab: 'cuba',
          title: 'Interferência e batimentos',
          summary: 'Analisar · superposição, interferência construtiva e destrutiva, fones com cancelamento de ruído e batimentos.' },
        { id: 'doppler', file: 'content/11-doppler.md', group: 'v3', minutes: 35, lab: 'doppler',
          title: 'Efeito Doppler e estrondo sônico',
          summary: 'Analisar · a sirene que muda de tom, radar de velocidade, ultrassom Doppler e o cone de Mach.' },
        { id: 'reflexao-difracao', file: 'content/12-reflexao-difracao.md', group: 'v3', minutes: 35, lab: 'cuba',
          title: 'Reflexão, refração e difração de ondas',
          summary: 'Analisar · eco, ondas que mudam de direção, que contornam obstáculos e o tamanho da fenda.' },
        { id: 'sismos-ultrassom', file: 'content/13-sismos-ultrassom.md', group: 'v3', minutes: 35,
          title: 'Terremotos, sonar e ultrassom',
          summary: 'Analisar e avaliar · ondas P e S, o interior da Terra, morcegos, sonar e exames de imagem.' },
        { id: 'projetos-ondas', file: 'content/14-projetos-ondas.md', group: 'v3', minutes: 40,
          title: 'Avaliar e criar: mitos, projetos e formulário',
          summary: 'Avaliar e criar · mitos para julgar, projetos em casa, formulário e erros comuns.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-eye', color: 'emerald',
            title: 'Conceitos primeiro, sem contas',
            duration: '7 dias · ~30 min/dia',
            audience: 'Está começando agora ou quer entender oscilações e ondas antes de fazer contas.',
            steps: [
                { day: 'Dia 1', chapter: 'oscilacoes', lab: 'pendulo', task: 'Mude a massa do pêndulo e veja se o ritmo muda.' },
                { day: 'Dia 2', chapter: 'ondas-conceito', lab: 'corda', task: 'Mande um pulso e acompanhe um ponto da corda: ele viaja?' },
                { day: 'Dia 3', chapter: 'som-conceito', lab: 'som', task: 'Ouça a mesma nota com timbres diferentes.' },
                { day: 'Dia 4', chapter: 'ressonancia-conceito', lab: 'ressonancia', task: 'Empurre o balanço em ritmos diferentes e ache o que mais funciona.' },
                { day: 'Dia 5', chapter: 'interferencia', lab: 'cuba', task: 'Leia as seções 1 e 2 e ache as faixas onde a água fica parada.' },
                { day: 'Dia 6', chapter: 'doppler', lab: 'doppler', task: 'Leia a seção 1 e ouça a sirene passar.' },
                { day: 'Dia 7', chapter: 'projetos-ondas', task: 'Avalie os mitos. Escolha um projeto para fazer em casa.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-seedling', color: 'sky',
            title: 'Oscilações e ondas completo, as três voltas',
            duration: '20 dias · ~45 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'oscilacoes', lab: 'pendulo', task: 'O que oscila.' },
                { day: 'Dia 2', chapter: 'ondas-conceito', lab: 'corda', task: 'O que é uma onda.' },
                { day: 'Dia 3', chapter: 'som-conceito', lab: 'som', task: 'O som.' },
                { day: 'Dia 4', chapter: 'ressonancia-conceito', lab: 'ressonancia', task: 'Ressonância.' },
                { day: 'Dias 5–6', chapter: 'mhs', lab: 'pendulo', task: 'Meça o período e confira com a fórmula.' },
                { day: 'Dia 7', chapter: 'energia-amortecimento', lab: 'ressonancia', task: 'Desenhe a curva de ressonância.' },
                { day: 'Dia 8', chapter: 'equacao-onda', lab: 'corda', task: 'v = λf.' },
                { day: 'Dias 9–10', chapter: 'cordas-tubos', lab: 'corda', task: 'Ache os harmônicos da corda.' },
                { day: 'Dia 11', chapter: 'decibeis', lab: 'som', task: 'Decibéis.' },
                { day: 'Dias 12–13', chapter: 'interferencia', lab: 'cuba', task: 'Interferência e batimentos.' },
                { day: 'Dia 14', chapter: 'doppler', lab: 'doppler', task: 'Doppler e cone de Mach.' },
                { day: 'Dias 15–16', chapter: 'reflexao-difracao', lab: 'cuba', task: 'Feche a fenda e veja a onda se abrir.' },
                { day: 'Dias 17–18', chapter: 'sismos-ultrassom', task: 'Terremotos e ultrassom.' },
                { day: 'Dias 19–20', chapter: 'projetos-ondas', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-magnifying-glass', color: 'violet',
            title: 'Aprofundar: voltas 2 e 3',
            duration: '8 dias · ~1 h/dia',
            audience: 'Já tem os conceitos alinhados e quer as contas, a análise e os projetos.',
            steps: [
                { day: 'Dia 1', chapter: 'mhs', lab: 'pendulo', task: 'Preveja o período antes de soltar.' },
                { day: 'Dia 2', chapter: 'energia-amortecimento', lab: 'ressonancia', task: 'Compare as curvas com pouco e muito amortecimento.' },
                { day: 'Dia 3', chapter: 'equacao-onda', lab: 'corda', task: 'Meça λ e calcule v.' },
                { day: 'Dia 4', chapter: 'cordas-tubos', lab: 'corda', task: 'Preveja a frequência do 3º harmônico.' },
                { day: 'Dia 5', chapter: 'interferencia', lab: 'cuba', task: 'Calcule a posição das faixas e confira.' },
                { day: 'Dia 6', chapter: 'doppler', lab: 'doppler', task: 'Calcule o tom que se ouve antes e depois da passagem.' },
                { day: 'Dia 7', chapter: 'sismos-ultrassom', task: 'Ache a distância de um terremoto pela diferença entre as ondas P e S.' },
                { day: 'Dia 8', chapter: 'projetos-ondas', task: 'Avalie os mitos e faça o projeto do pêndulo de casa.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Dois pêndulos iguais, um com bola de 1 kg e outro com bola de 5 kg, soltos em pequenos ângulos. O de 5 kg:', opts: ['oscila mais rápido', 'oscila no mesmo ritmo', 'oscila mais devagar', 'para logo'], correct: 1, chapter: 'oscilacoes' },
        { q: 'Uma onda passa por uma rolha boiando no lago. A rolha:', opts: ['é levada junto com a onda', 'sobe e desce quase no mesmo lugar', 'afunda', 'fica parada'], correct: 1, chapter: 'ondas-conceito' },
        { q: 'No espaço, uma explosão entre duas naves:', opts: ['soa mais alto que na Terra', 'soa igual', 'não se ouve', 'soa mais grave'], correct: 2, chapter: 'som-conceito' },
        { q: 'Para fazer um balanço subir cada vez mais, o melhor é empurrar:', opts: ['o mais forte possível, a qualquer hora', 'no mesmo ritmo do balanço', 'o mais rápido possível', 'contra o movimento'], correct: 1, chapter: 'ressonancia-conceito' },
        { q: 'Um som mais agudo tem:', opts: ['maior frequência', 'maior amplitude', 'maior velocidade no ar', 'menor frequência'], correct: 0, chapter: 'som-conceito' },
        { q: 'Uma onda de 2 m de comprimento passa 5 vezes por segundo. A velocidade é:', opts: ['2,5 m/s', '10 m/s', '7 m/s', '0,4 m/s'], correct: 1, chapter: 'equacao-onda' },
        { q: 'Duas ondas iguais se encontram com crista sobre vale. Ali:', opts: ['a onda dobra', 'as ondas se anulam', 'surge uma onda mais rápida', 'nada muda'], correct: 1, chapter: 'interferencia' },
        { q: 'A sirene de uma ambulância que se afasta soa:', opts: ['mais aguda', 'mais grave', 'igual', 'mais alta'], correct: 1, chapter: 'doppler' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['oscilacoes', 'ondas-conceito', 'som-conceito', 'ressonancia-conceito'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: o que oscila, o que é uma onda e o som. As contas ficam muito mais fáceis depois.', extra: 'As perguntas que você errou estão entre as ideias erradas mais comuns sobre ondas.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Seus conceitos estão alinhados. Vá para as voltas 2 e 3: contas, análise e projetos.' };
    }
};
