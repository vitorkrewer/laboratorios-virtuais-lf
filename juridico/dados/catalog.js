/* Catálogo do Laboratório Jurídico: fonte única para o hub, o mapa de pré-requisitos e os
   links "antes/depois" de cada livro.
   status: 'disponivel' | 'em-breve' | 'planejado'
   requires: ids dos livros desta área que devem vir antes (arestas do mapa).
   ext: outros livros e laboratórios do repositório que ajudam (href relativo à raiz da área).
   storage: prefixo das chaves de progresso no localStorage (igual ao book.js). */
window.MATH = window.MATH || {};

/* identidade da área (lida pelo motor compartilhado em shared/engine/) */
MATH.area = { id: 'juridico', key: 'jur', name: 'Jurídico', eco: 'Laboratório Jurídico', searchEx: 'contestação, preparo ou transcendência', searchHint: 'agravo, revelia, depósito recursal, LGPD', extLabel: 'Também ajuda', extShort: 'Veja também', extIcon: 'fa-link', terms: true };

MATH.catalog = [
    {
        id: 'ia-juridica', path: 'ia-juridica/', status: 'disponivel', storage: 'jur.ia', chapters: 12,
        title: 'IA na prática jurídica', short: 'Ler, pesquisar, redigir e revisar sem citação inventada',
        icon: 'fa-scale-balanced', color: 'indigo', requires: [], col: 0, row: 0,
        ext: [
            { title: 'Biblioteca de peças', href: 'pecas/', icon: 'fa-book-open-reader', color: 'amber', short: 'Prompts prontos por área e por peça, com prompt anotado e botão de copiar' },
            { title: 'Prompts para o trabalho', href: '../ia/trabalho/#/teoria/dados-empresa', icon: 'fa-briefcase', color: 'sky', short: 'Sigilo, LGPD e revisão humana no ecossistema de IA' }
        ],
        desc: 'Para estudantes de Direito, candidatos à OAB e advogados. Em três partes: fundamentos (onde a IA ajuda e onde não entra, por que ela inventa jurisprudência e o que os tribunais já fizeram, sigilo profissional e LGPD, o pedido jurídico com rito, fatos e fontes), na rotina (ler autos e contratos com a página de cada informação, planejar pesquisa de jurisprudência, redigir em etapas, prazos que a IA não conta, clientes e contratos) e avaliar (revisão adversarial, recomendações da OAB, Resolução CNJ nº 615/2025, política do escritório e estudo para a OAB). Com quatro simuladores que rodam no navegador.',
        topics: ['Jurisprudência inventada', 'Sigilo', 'LGPD', 'Pedido jurídico', 'Autos', 'Pesquisa', 'Redação', 'Prazos', 'Clientes', 'Contratos', 'Revisão', 'OAB e CNJ']
    },
    {
        id: 'pecas-processuais', path: 'pecas-processuais/', status: 'disponivel', storage: 'jur.pecas', chapters: 12,
        title: 'Peças cíveis e trabalhistas', short: 'Da inicial ao recurso, no processo civil e no do trabalho',
        icon: 'fa-file-signature', color: 'amber', requires: ['ia-juridica'], col: 1, row: 0,
        ext: [
            { title: 'Biblioteca de peças', href: 'pecas/', icon: 'fa-book-open-reader', color: 'amber', short: 'Um modelo de prompt para cada peça deste livro' }
        ],
        desc: 'Em quatro partes: processo civil (mapa das peças, petição inicial, contestação e reconvenção, réplica e saneamento, apelação, agravo de instrumento e embargos de declaração, cumprimento de sentença e execução), consumidor (CDC e Juizado Especial Cível), processo do trabalho (reclamação com pedidos e valores, contestação, recurso ordinário e de revista, audiência e acordos) e prática para a 2ª fase da OAB. Com três simuladores: qual é a peça, checklist da inicial e mapa de recursos.',
        topics: ['Petição inicial', 'Contestação', 'Réplica', 'Apelação', 'Agravo', 'Embargos', 'Execução', 'CDC', 'Juizado', 'Reclamação', 'Recurso ordinário', 'Recurso de revista', 'Acordos', '2ª fase']
    }
];

MATH.statusLabel = { 'disponivel': 'Disponível', 'em-breve': 'Em breve', 'planejado': 'Planejado' };

/* rotas por objetivo, exibidas no hub */
MATH.routes = [
    { icon: 'fa-shield-halved', color: 'emerald', title: 'Usar IA no escritório sem riscos',
      text: 'Por que a IA inventa jurisprudência, como conferir cada citação, o que nunca colar e como montar o pedido certo.',
      steps: [{ b: 'ia-juridica', label: 'Jurisprudência inventada', href: 'ia-juridica/#/teoria/alucinacao-juridica' }, { b: 'ia-juridica', label: 'Simulador: caça à citação', href: 'ia-juridica/#/lab/citacoes' }, { b: 'ia-juridica', label: 'Sigilo e LGPD', href: 'ia-juridica/#/teoria/sigilo-lgpd' }, { b: 'ia-juridica', label: 'Simulador: anonimizador', href: 'ia-juridica/#/lab/anonimizar' }] },
    { icon: 'fa-landmark', color: 'sky', title: 'Peças do processo civil',
      text: 'Inicial, contestação, réplica, recursos e cumprimento de sentença, com os requisitos de cada uma e modelos de prompt.',
      steps: [{ b: 'pecas-processuais', label: 'O mapa das peças', href: 'pecas-processuais/#/teoria/mapa-pecas' }, { b: 'pecas-processuais', label: 'Simulador: checklist da inicial', href: 'pecas-processuais/#/lab/checklist' }, { b: 'pecas-processuais', label: 'Recursos cíveis', href: 'pecas-processuais/#/teoria/recursos-civeis' }, { b: 'pecas-processuais', label: 'Biblioteca: processo civil', href: 'pecas/#g=civel' }] },
    { icon: 'fa-helmet-safety', color: 'amber', title: 'Peças trabalhistas',
      text: 'Reclamação com pedidos e valores, contestação até a audiência, recurso ordinário, recurso de revista e acordos.',
      steps: [{ b: 'pecas-processuais', label: 'Reclamação trabalhista', href: 'pecas-processuais/#/teoria/reclamacao-trabalhista' }, { b: 'pecas-processuais', label: 'Contestação trabalhista', href: 'pecas-processuais/#/teoria/defesa-trabalhista' }, { b: 'pecas-processuais', label: 'Simulador: mapa de recursos', href: 'pecas-processuais/#/lab/recursos' }, { b: 'pecas-processuais', label: 'Biblioteca: trabalho', href: 'pecas/#g=trabalho' }] },
    { icon: 'fa-cart-shopping', color: 'teal', title: 'Ações de consumo',
      text: 'CDC, Juizado Especial Cível, negativação indevida, vício do produto e organização de provas.',
      steps: [{ b: 'pecas-processuais', label: 'Consumidor e Juizado Especial', href: 'pecas-processuais/#/teoria/consumidor' }, { b: 'pecas-processuais', label: 'Biblioteca: consumidor', href: 'pecas/#c=consumidor' }] },
    { icon: 'fa-graduation-cap', color: 'violet', title: 'Passar na OAB',
      text: 'Identificar a peça cabível, estruturar no tempo da prova e corrigir com o espelho, com a IA como corretora.',
      steps: [{ b: 'pecas-processuais', label: 'Simulador: qual é a peça?', href: 'pecas-processuais/#/lab/qual' }, { b: 'pecas-processuais', label: '2ª fase da OAB', href: 'pecas-processuais/#/teoria/oab-segunda-fase' }, { b: 'ia-juridica', label: 'Estudar com IA', href: 'ia-juridica/#/teoria/estudar-oab' }, { b: 'pecas-processuais', label: 'Biblioteca: OAB e estudo', href: 'pecas/#g=estudo' }] }
];
