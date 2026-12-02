/* Livro Peças cíveis e trabalhistas: configuração, capítulos (quatro partes), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'pecas-processuais',
    title: 'Peças cíveis e trabalhistas',
    subtitle: 'Escolher, estruturar e redigir as principais peças com IA, do processo civil ao do trabalho',
    icon: 'fa-file-signature',
    storage: 'jur.pecas',
    wikiTitle: 'Wiki de peças cíveis e trabalhistas',
    labs: [
        { id: 'qual', label: 'Qual é a peça?', icon: 'fa-signs-post', name: 'Qual é a peça?' },
        { id: 'checklist', label: 'Checklist da inicial', icon: 'fa-list-check', name: 'Checklist da inicial' },
        { id: 'recursos', label: 'Mapa de recursos', icon: 'fa-sitemap', name: 'Mapa de recursos e prazos' }
    ],
    labsIntro: { title: 'Treinar a escolha e a estrutura', text: 'Tudo roda no seu navegador, com casos e peças fictícios. Os prazos seguem a regra geral, em dias úteis: confira hipóteses de prazo em dobro, a redação vigente da lei no Planalto e o calendário do tribunal.' },
    home: {
        eyebrow: 'Peças cíveis e trabalhistas',
        titleHtml: 'A peça certa, no prazo certo. <em>A IA estrutura; você decide a tese.</em>',
        lead: 'Para estudantes, candidatos à OAB e advogados que querem dominar as peças do dia a dia e usar a IA para estruturar, revisar e não esquecer nenhum requisito. Em quatro partes: <strong>processo civil</strong> (mapa das peças, inicial, contestação, réplica, recursos, cumprimento e execução), <strong>consumidor</strong> (CDC e Juizado Especial), <strong>processo do trabalho</strong> (reclamação, defesa, recursos, audiência e acordos) e <strong>prática para a 2ª fase da OAB</strong>.',
        labPitch: 'Identifique a peça cabível em quinze situações, confira os requisitos de uma inicial cível e de uma reclamação trabalhista e consulte o mapa de recursos com prazos e fundamentos.',
        formulas: [
            { label: 'QUAL PEÇA', tex: '\\text{fase} + \\text{ato} + \\text{rito}' },
            { label: 'PEDIDO', tex: '\\text{certo} + \\text{determinado} \\,(+\\, \\text{valor})' },
            { label: 'RECURSO', tex: '\\text{cabível} + \\text{tempestivo} + \\text{preparado}' }
        ],
        mapKicker: 'As partes do livro',
        mapTitle: 'Da inicial ao recurso, no cível e no trabalho',
        map: [
            { color: 'sky', icon: 'fa-landmark', title: 'Parte 1 · Processo civil', text: 'Mapa das peças, inicial, contestação, réplica, recursos, cumprimento e execução.', tex: '\\text{CPC}', href: '#/teoria/mapa-pecas' },
            { color: 'emerald', icon: 'fa-cart-shopping', title: 'Parte 2 · Consumidor', text: 'CDC, Juizado Especial Cível, provas de consumo.', tex: '\\text{CDC} + \\text{JEC}', href: '#/teoria/consumidor' },
            { color: 'amber', icon: 'fa-helmet-safety', title: 'Parte 3 · Processo do trabalho', text: 'Reclamação, defesa, recursos, audiência e acordos.', tex: '\\text{CLT}', href: '#/teoria/reclamacao-trabalhista' },
            { color: 'violet', icon: 'fa-graduation-cap', title: 'Parte 4 · Prática', text: '2ª fase da OAB: identificar, estruturar e corrigir com espelho.', tex: '\\text{peça certa}', href: '#/teoria/oab-segunda-fase' }
        ]
    },
    groups: [
        { id: 'civ', title: 'Parte 1 · Processo civil', icon: 'fa-landmark' },
        { id: 'cons', title: 'Parte 2 · Consumidor', icon: 'fa-cart-shopping' },
        { id: 'trab', title: 'Parte 3 · Processo do trabalho', icon: 'fa-helmet-safety' },
        { id: 'pratica', title: 'Parte 4 · Prática', icon: 'fa-graduation-cap' }
    ],
    chapters: [
        { id: 'mapa-pecas', file: 'content/01-mapa-pecas.md', group: 'civ', minutes: 20, lab: 'qual', title: 'O mapa das peças: qual peça, em que momento', summary: 'Fase, ato e rito; o esqueleto comum às peças.' },
        { id: 'peticao-inicial', file: 'content/02-peticao-inicial.md', group: 'civ', minutes: 25, lab: 'checklist', title: 'Petição inicial no procedimento comum', summary: 'Requisitos dos arts. 319 e 320, pedidos, valor da causa e tutela de urgência.' },
        { id: 'contestacao', file: 'content/03-contestacao.md', group: 'civ', minutes: 25, title: 'Contestação e reconvenção', summary: 'Prazo, concentração, preliminares do art. 337 e impugnação especificada.' },
        { id: 'replica-saneamento', file: 'content/04-replica-saneamento.md', group: 'civ', minutes: 20, title: 'Réplica, provas e saneamento', summary: 'Responder ao que é novo, especificar provas com finalidade e ler o saneamento.' },
        { id: 'recursos-civeis', file: 'content/05-recursos-civeis.md', group: 'civ', minutes: 25, lab: 'recursos', title: 'Recursos cíveis: apelação, agravo e embargos de declaração', summary: 'Cabimento, prazos, preparo e razões que dialogam com a decisão.' },
        { id: 'cumprimento-execucao', file: 'content/06-cumprimento-execucao.md', group: 'civ', minutes: 25, title: 'Cumprimento de sentença e execução', summary: 'Multa e honorários de 10%, impugnação, embargos e cálculos em planilha.' },
        { id: 'consumidor', file: 'content/07-consumidor.md', group: 'cons', minutes: 25, lab: 'qual', title: 'Direito do consumidor e Juizado Especial', summary: 'Vício, fato do produto, cobrança indevida, JEC e provas de consumo.' },
        { id: 'reclamacao-trabalhista', file: 'content/08-reclamacao-trabalhista.md', group: 'trab', minutes: 25, lab: 'checklist', title: 'Reclamação trabalhista', summary: 'Pedido com valor, rito, prescrição, gratuidade e honorários.' },
        { id: 'defesa-trabalhista', file: 'content/09-defesa-trabalhista.md', group: 'trab', minutes: 20, title: 'Contestação trabalhista', summary: 'Defesa até a audiência, revelia, ônus da prova e compensação.' },
        { id: 'recursos-trabalhistas', file: 'content/10-recursos-trabalhistas.md', group: 'trab', minutes: 25, lab: 'recursos', title: 'Recursos trabalhistas: ordinário, de revista e embargos', summary: 'Prazos de 8 dias, depósito recursal, transcendência e prequestionamento.' },
        { id: 'audiencia-acordos', file: 'content/11-audiencia-acordos.md', group: 'trab', minutes: 20, title: 'Audiência e acordos', summary: 'Sequência da audiência, perguntas sem induzir e acordo extrajudicial.' },
        { id: 'oab-segunda-fase', file: 'content/12-oab-segunda-fase.md', group: 'pratica', minutes: 25, lab: 'qual', title: '2ª fase da OAB: civil e trabalho', summary: 'Identificar a peça, os erros que mais custam e corrigir com o espelho.' }
    ],
    paths: [
        {
            id: 'civel-7', icon: 'fa-landmark', color: 'sky',
            title: 'Processo civil em 7 dias',
            duration: '7 dias · ~30 min/dia',
            audience: 'Quem atua ou vai atuar no cível e quer revisar as peças principais.',
            steps: [
                { day: 'Dia 1', chapter: 'mapa-pecas', lab: 'qual', task: 'Faça as situações cíveis do simulador.' },
                { day: 'Dia 2', chapter: 'peticao-inicial', lab: 'checklist', task: 'Encontre o que falta na inicial fictícia.' },
                { day: 'Dia 3', chapter: 'contestacao', task: 'Monte o quadro de impugnação de uma inicial.' },
                { day: 'Dia 4', chapter: 'replica-saneamento', task: 'Transforme um pedido genérico de provas num quadro útil.' },
                { day: 'Dia 5', chapter: 'recursos-civeis', lab: 'recursos', task: 'Monte o quadro "fundamento × ataque" de uma sentença.' },
                { day: 'Dia 6', chapter: 'cumprimento-execucao', task: 'Monte o modelo de demonstrativo numa planilha.' },
                { day: 'Dia 7', chapter: 'consumidor', task: 'Organize as provas de um caso de consumo.' }
            ]
        },
        {
            id: 'trabalho-5', icon: 'fa-helmet-safety', color: 'amber',
            title: 'Processo do trabalho em 5 dias',
            duration: '5 dias · ~30 min/dia',
            audience: 'Advogados e estudantes da área trabalhista.',
            steps: [
                { day: 'Dia 1', chapter: 'reclamacao-trabalhista', lab: 'checklist', task: 'Confira a reclamação fictícia e monte a tabela de pedidos.' },
                { day: 'Dia 2', chapter: 'defesa-trabalhista', task: 'Cruze pedidos e documentos de defesa.' },
                { day: 'Dia 3', chapter: 'recursos-trabalhistas', lab: 'recursos', task: 'Monte o esqueleto de um recurso de revista.' },
                { day: 'Dia 4', chapter: 'audiencia-acordos', task: 'Prepare um roteiro de perguntas abertas.' },
                { day: 'Dia 5', chapter: 'mapa-pecas', lab: 'qual', task: 'Faça as situações trabalhistas do simulador.' }
            ]
        },
        {
            id: 'oab-10', icon: 'fa-graduation-cap', color: 'violet',
            title: 'Rumo à 2ª fase da OAB',
            duration: '10 dias · ~40 min/dia',
            audience: 'Candidatos à 2ª fase nas áreas civil ou trabalho.',
            steps: [
                { day: 'Dia 1', chapter: 'oab-segunda-fase', task: 'Leia o capítulo e o edital do seu exame.' },
                { day: 'Dia 2', chapter: 'mapa-pecas', lab: 'qual', task: 'Faça todas as situações do simulador até acertar 90%.' },
                { day: 'Dia 3', chapter: 'peticao-inicial', lab: 'checklist', task: 'Escreva uma inicial no tempo e cheque os requisitos.' },
                { day: 'Dia 4', chapter: 'contestacao', task: 'Escreva uma contestação no tempo e peça a correção.' },
                { day: 'Dia 5', chapter: 'recursos-civeis', lab: 'recursos', task: 'Escreva uma apelação e peça a correção com espelho.' },
                { day: 'Dia 6', chapter: 'cumprimento-execucao', task: 'Treine a identificação entre cumprimento e execução.' },
                { day: 'Dia 7', chapter: 'reclamacao-trabalhista', task: 'Escreva uma reclamação com pedidos e valores.' },
                { day: 'Dia 8', chapter: 'defesa-trabalhista', task: 'Escreva uma contestação trabalhista.' },
                { day: 'Dia 9', chapter: 'recursos-trabalhistas', lab: 'recursos', task: 'Escreva um recurso ordinário com os pressupostos.' },
                { day: 'Dia 10', chapter: 'oab-segunda-fase', task: 'Faça uma prova simulada completa e corrija com espelho.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'O juiz indeferiu a tutela de urgência no curso do processo civil. Cabe:', opts: ['apelação', 'agravo de instrumento', 'recurso ordinário', 'réplica'], correct: 1, chapter: 'mapa-pecas' },
        { q: 'Na ação indenizatória por dano moral, o valor da causa é:', opts: ['simbólico', 'o valor pretendido', 'fixado depois pelo juiz', 'zero'], correct: 1, chapter: 'peticao-inicial' },
        { q: 'Fatos da inicial não impugnados especificamente na contestação:', opts: ['são ignorados', 'podem ser presumidos verdadeiros', 'anulam o processo', 'viram preliminar'], correct: 1, chapter: 'contestacao' },
        { q: 'Os embargos de declaração no CPC:', opts: ['suspendem os outros prazos', 'interrompem o prazo para outros recursos', 'não afetam prazos', 'só cabem contra acórdão'], correct: 1, chapter: 'recursos-civeis' },
        { q: 'Sem pagamento voluntário em 15 dias no cumprimento de sentença, o débito recebe:', opts: ['multa de 10% e honorários de 10%', 'só correção', 'multa de 20%', 'nada'], correct: 0, chapter: 'cumprimento-execucao' },
        { q: 'No Juizado Especial Cível, o recurso contra a sentença é:', opts: ['apelação', 'recurso inominado, em 10 dias', 'agravo', 'recurso ordinário'], correct: 1, chapter: 'consumidor' },
        { q: 'Pelo art. 840, § 1º, da CLT, o pedido da reclamação deve ser:', opts: ['genérico', 'certo, determinado e com valor', 'só certo', 'oral'], correct: 1, chapter: 'reclamacao-trabalhista' },
        { q: 'O prazo do recurso ordinário trabalhista é de:', opts: ['15 dias úteis', '8 dias úteis', '5 dias úteis', '10 dias'], correct: 1, chapter: 'recursos-trabalhistas' }
    ],
    recommend(score, total, needs) {
        const trab = needs.filter(c => ['reclamacao-trabalhista', 'recursos-trabalhistas'].includes(c)).length;
        const civ = needs.filter(c => ['mapa-pecas', 'peticao-inicial', 'contestacao', 'recursos-civeis', 'cumprimento-execucao', 'consumidor'].includes(c)).length;
        if (score >= 7) return { path: 'oab-10', msg: 'Ótima base. Use a trilha da 2ª fase para treinar no tempo e corrigir com espelho.' };
        if (trab > civ) return { path: 'trabalho-5', msg: 'Reforce o processo do trabalho: pedido com valor, prazos de 8 dias e depósito recursal.' };
        return { path: 'civel-7', msg: 'Comece pelo processo civil: o mapa das peças e os requisitos de cada uma.', extra: 'Os simuladores usam casos fictícios e rodam no navegador.' };
    }
};
