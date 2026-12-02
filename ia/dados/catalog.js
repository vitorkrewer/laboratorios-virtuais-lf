/* Catálogo do ecossistema de IA e Engenharia de Prompt: fonte única para o hub, o mapa de
   pré-requisitos e os links "antes/depois" de cada livro.
   status: 'disponivel' | 'em-breve' | 'planejado'
   requires: ids dos livros desta área que devem vir antes (arestas do mapa).
   ext: outros livros e laboratórios do repositório que ajudam (href relativo à raiz da área).
   storage: prefixo das chaves de progresso no localStorage (igual ao book.js). */
window.MATH = window.MATH || {};

/* identidade da área (lida pelo motor compartilhado em shared/engine/) */
MATH.area = { id: 'ia', key: 'ia', name: 'IA e Prompts', eco: 'Ecossistema de IA e Engenharia de Prompt', searchEx: 'token, few-shot ou alucinação', searchHint: 'token, contexto, alucinação, few-shot', extLabel: 'Também ajuda', extShort: 'Veja também', extIcon: 'fa-link', terms: true };

MATH.catalog = [
    {
        id: 'dia-a-dia', path: 'dia-a-dia/', status: 'disponivel', storage: 'ia.dia', chapters: 14,
        title: 'IA no dia a dia', short: 'Pedir bem, conversar, desconfiar e proteger seus dados',
        icon: 'fa-house-laptop', color: 'emerald', requires: [], col: 0, row: 0,
        ext: [{ title: 'Probabilidade e Estatística', href: '../matematica/probabilidade/', icon: 'fa-dice', color: 'violet', short: 'Para entender por que a resposta é "sorteada" (capítulo 11)' }],
        desc: 'Porta de entrada, para qualquer pessoa, em três voltas: primeiro entender (o que é um assistente de IA, o primeiro bom pedido, conversar em rodadas, quando a IA inventa), depois aplicar (contexto, formato, exemplos, papéis e limites, usos em casa, fotos e voz), por fim analisar e avaliar (tokens e sorteio da resposta, privacidade e golpes, como avaliar uma resposta, mitos e projetos). Com seis simuladores que rodam no navegador, sem conta nem chave.',
        topics: ['O que é IA', 'Bom pedido', 'Conversa', 'Alucinação', 'Contexto', 'Formato', 'Exemplos', 'Papéis', 'Fotos e voz', 'Tokens', 'Privacidade', 'Avaliar respostas']
    },
    {
        id: 'trabalho', path: 'trabalho/', status: 'disponivel', storage: 'ia.trab', chapters: 16,
        title: 'Prompts para o trabalho', short: 'E-mails, resumos, documentos, planilhas e modelos reutilizáveis',
        icon: 'fa-briefcase', color: 'sky', requires: ['dia-a-dia'], col: 1, row: 0,
        ext: [{ title: 'Oficina de Prompts', href: 'oficina/', icon: 'fa-toolbox', color: 'amber', short: 'Construtor passo a passo, biblioteca de modelos e gerador didático, com prompt anotado e botão de copiar' }, { title: 'Laboratório Jurídico', href: '../juridico/', icon: 'fa-scale-balanced', color: 'indigo', short: 'IA na advocacia e um prompt para cada peça cível e trabalhista' }],
        desc: 'Em três voltas: primeiro escrever e resumir (onde a IA ajuda no trabalho, escrever e revisar sem perder a voz, e-mails com o pedido no começo, resumos com objetivo e público), depois aplicar (documentos longos com citação, planilhas e fórmulas, reuniões e projetos, modelos de prompt para a equipe, relatórios, atendimento), por fim analisar e avaliar (sigilo e LGPD, revisão humana e vieses, medir o ganho, mitos e política de uso), com capítulos por área para saúde e psicologia. Com seis simuladores que rodam no navegador.',
        topics: ['E-mails', 'Revisão', 'Resumos', 'Documentos', 'Planilhas', 'Reuniões', 'Modelos', 'Relatórios', 'Atendimento', 'Sigilo e LGPD', 'Vieses', 'Medir ganho', 'Saúde', 'Psicologia']
    },
    {
        id: 'avancado', path: 'avancado/', status: 'disponivel', storage: 'ia.av', chapters: 14,
        title: 'Técnicas avançadas', short: 'Exemplos, raciocínio em etapas, cadeias de prompts e avaliação',
        icon: 'fa-diagram-project', color: 'violet', requires: ['trabalho'], col: 2, row: 0,
        ext: [],
        desc: 'Em três voltas: primeiro entender por que as técnicas funcionam (o prompt como contexto, exemplos bem escolhidos, raciocínio passo a passo, estrutura), depois aplicar (cadeias de prompts, autocrítica e votação, saídas estruturadas, busca em documentos, perspectivas, criatividade com método), por fim avaliar (casos de teste e comparação de versões, vieses dos modelos, injeção de prompt). Com seis simuladores que rodam no navegador.',
        topics: ['Few-shot', 'Passo a passo', 'Estrutura', 'Cadeias', 'Autocrítica', 'Votação', 'JSON', 'RAG', 'Debate', 'Criatividade', 'Testes', 'Vieses', 'Injeção']
    },
    {
        id: 'programadores', path: 'programadores/', status: 'disponivel', storage: 'ia.prog', chapters: 16,
        title: 'Prompts para programadores', short: 'API, system prompt, saídas estruturadas, ferramentas, agentes e testes',
        icon: 'fa-code', color: 'amber', requires: ['avancado'], col: 3, row: 0,
        ext: [{ title: 'NLP TextLab', href: '../nlp-textlab/', icon: 'fa-font', color: 'teal', short: 'Processamento de linguagem natural no navegador' }, { title: 'Graph RAG Lab', href: '../graph-rag-lab/', icon: 'fa-circle-nodes', color: 'indigo', short: 'Busca aumentada com grafos de conhecimento' }],
        desc: 'Em três voltas: a API por dentro (mensagens e papéis, prompt de sistema, tokens, parâmetros e custo, saídas em JSON com esquema), construir (chamada de ferramentas, RAG em código, agentes com limites, IA para programar, revisar, testar e depurar, vibe coding com método e uma biblioteca de prompts para gerar e corrigir código) e produção (avaliação automatizada, segurança de aplicações com LLM, falhas, cache e observabilidade, escolha de modelo e versionamento de prompts). Com sete simuladores que rodam no navegador, sem chave de API.',
        topics: ['API', 'Prompt de sistema', 'Custo', 'JSON', 'Ferramentas', 'RAG', 'Agentes', 'Código', 'Vibe coding', 'Evals', 'Segurança', 'Produção']
    }
];

MATH.statusLabel = { 'disponivel': 'Disponível', 'em-breve': 'Em breve', 'planejado': 'Planejado' };

/* rotas por objetivo, exibidas no hub */
MATH.routes = [
    { icon: 'fa-seedling', color: 'emerald', title: 'Nunca usei (ou uso pouco)',
      text: 'Para quem quer começar do jeito certo: o que a IA é e não é, como fazer um bom pedido e como desconfiar de respostas inventadas.',
      steps: [{ b: 'dia-a-dia', label: 'Diagnóstico', href: 'dia-a-dia/#/trilhas' }, { b: 'dia-a-dia', label: 'Trilha Primeiros passos em 7 dias', href: 'dia-a-dia/#/trilhas/conceitos-7' }, { b: 'dia-a-dia', label: 'Simulador: monte um prompt', href: 'dia-a-dia/#/lab/anatomia' }, { b: 'dia-a-dia', label: 'Simulador: caça às invenções', href: 'dia-a-dia/#/lab/alucinacao' }] },
    { icon: 'fa-shield-halved', color: 'rose', title: 'Usar com segurança',
      text: 'O que não colar numa conversa, golpes com voz e imagem falsas, textos com instruções escondidas e como checar uma resposta.',
      steps: [{ b: 'dia-a-dia', label: 'Privacidade e segurança', href: 'dia-a-dia/#/teoria/privacidade' }, { b: 'dia-a-dia', label: 'Simulador: o que não colar', href: 'dia-a-dia/#/lab/privacidade' }, { b: 'dia-a-dia', label: 'Quando a IA inventa', href: 'dia-a-dia/#/teoria/alucinacao' }, { b: 'dia-a-dia', label: 'Avaliar respostas', href: 'dia-a-dia/#/teoria/avaliar' }] },
    { icon: 'fa-briefcase', color: 'sky', title: 'Usar no trabalho a partir de amanhã',
      text: 'E-mails com o pedido no começo, resumos de reunião para cada público, perguntas a documentos com citação e o que pode ir para cada ferramenta.',
      steps: [{ b: 'trabalho', label: 'Simulador: e-mail', href: 'trabalho/#/lab/email' }, { b: 'trabalho', label: 'Simulador: resumo de reunião', href: 'trabalho/#/lab/resumo' }, { b: 'trabalho', label: 'Simulador: pergunte ao documento', href: 'trabalho/#/lab/documento' }, { b: 'trabalho', label: 'Simulador: pode colar?', href: 'trabalho/#/lab/sigilo' }] },
    { icon: 'fa-people-group', color: 'teal', title: 'Padronizar na equipe',
      text: 'Modelos de prompt com variáveis que qualquer colega usa, regras de sigilo e um piloto honesto para medir se vale a pena.',
      steps: [{ b: 'trabalho', label: 'Modelos de prompt para a equipe', href: 'trabalho/#/teoria/modelos-equipe' }, { b: 'trabalho', label: 'Simulador: modelo com variáveis', href: 'trabalho/#/lab/modelo' }, { b: 'trabalho', label: 'Dados da empresa e LGPD', href: 'trabalho/#/teoria/dados-empresa' }, { b: 'trabalho', label: 'Medir o ganho', href: 'trabalho/#/teoria/medir-ganho' }] },
    { icon: 'fa-microchip', color: 'violet', title: 'Entender como funciona por dentro',
      text: 'Palavras que viram tokens, a próxima palavra sorteada, temperatura e a memória limitada da conversa, com simuladores.',
      steps: [{ b: 'dia-a-dia', label: 'Por dentro da IA', href: 'dia-a-dia/#/teoria/por-dentro' }, { b: 'dia-a-dia', label: 'Simulador: próxima palavra', href: 'dia-a-dia/#/lab/temperatura' }, { b: 'dia-a-dia', label: 'Simulador: tokens e memória', href: 'dia-a-dia/#/lab/tokens' }] },
    { icon: 'fa-diagram-project', color: 'indigo', title: 'Ir além do básico',
      text: 'Exemplos que ensinam, raciocínio em etapas, cadeias de prompts, votação entre respostas e testes para saber se o prompt melhorou de verdade.',
      steps: [{ b: 'avancado', label: 'Simulador: few-shot', href: 'avancado/#/lab/fewshot' }, { b: 'avancado', label: 'Simulador: passo a passo', href: 'avancado/#/lab/raciocinio' }, { b: 'avancado', label: 'Simulador: cadeia de prompts', href: 'avancado/#/lab/cadeia' }, { b: 'avancado', label: 'Testar prompts como um profissional', href: 'avancado/#/teoria/avaliacao' }] },
    { icon: 'fa-code', color: 'amber', title: 'Sou programador',
      text: 'Mensagens e papéis na API, JSON validado, chamada de ferramentas, agentes com limites, avaliação automatizada e segurança de aplicações com LLM.',
      steps: [{ b: 'programadores', label: 'Simulador: monte a requisição', href: 'programadores/#/lab/requisicao' }, { b: 'programadores', label: 'Simulador: JSON e esquema', href: 'programadores/#/lab/json' }, { b: 'programadores', label: 'Simulador: chamada de ferramentas', href: 'programadores/#/lab/ferramentas' }, { b: 'programadores', label: 'Simulador: segurança do app', href: 'programadores/#/lab/seguranca' }] }
];
