/* Livro Prompts para programadores: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'programadores',
    title: 'Prompts para programadores',
    subtitle: 'API, prompt de sistema, JSON, ferramentas, agentes, vibe coding, avaliação, segurança e produção',
    icon: 'fa-code',
    storage: 'ia.prog',
    wikiTitle: 'Wiki de Prompts para programadores',
    labs: [
        { id: 'requisicao', label: 'Requisição', icon: 'fa-paper-plane', name: 'Monte a requisição: mensagens, papéis e parâmetros' },
        { id: 'json', label: 'JSON', icon: 'fa-code', name: 'Validar a saída: JSON, esquema e nova tentativa' },
        { id: 'ferramentas', label: 'Ferramentas', icon: 'fa-screwdriver-wrench', name: 'Chamada de ferramentas, passo a passo' },
        { id: 'agente', label: 'Agente', icon: 'fa-robot', name: 'O laço de um agente: passos, testes e limites' },
        { id: 'custo', label: 'Custo', icon: 'fa-calculator', name: 'Custo, cache e latência de uma aplicação' },
        { id: 'seguranca', label: 'Segurança', icon: 'fa-shield-halved', name: 'Revisão de segurança de um app com LLM' },
        { id: 'pedido', label: 'Pedido de código', icon: 'fa-terminal', name: 'Monte o pedido de código (e analise o seu)' }
    ],
    labsIntro: { title: 'O que acontece em volta da chamada', text: 'Os simuladores rodam no navegador e não chamam nenhum modelo nem pedem chave. A validação de JSON, a execução das ferramentas e a calculadora de custo fazem as contas de verdade; as respostas do "modelo" são escritas para ilustrar comportamentos reais e marcadas como simuladas.' },
    home: {
        eyebrow: 'Prompts para programadores',
        titleHtml: 'O prompt é só uma parte. <em>O resto é engenharia.</em>',
        lead: 'Este livro é para quem escreve código que conversa com modelos de linguagem, ou usa IA para programar. Os exemplos são neutros quanto ao fornecedor: os nomes de campos variam entre as APIs, mas as ideias são as mesmas. Na <strong>primeira volta</strong>, você entende a API por dentro: mensagens e papéis, prompt de sistema, tokens, parâmetros, custo e saídas em JSON. Na <strong>segunda</strong>, constrói: ferramentas, RAG em código, agentes, IA no seu fluxo de programação, vibe coding com método e uma biblioteca de prompts para gerar, testar, corrigir e revisar código. Na <strong>terceira</strong>, leva para produção: avaliação automatizada, segurança, falhas, cache, observabilidade e escolha de modelo.',
        labPitch: 'Monte uma requisição e veja o modelo "esquecer" quando o histórico não vai junto, valide saídas em JSON contra um esquema, siga uma chamada de ferramenta do pedido ao resultado, rode o laço de um agente com e sem limites, calcule o custo mensal de uma aplicação com e sem cache, corrija as falhas de segurança de um app e monte (ou analise) um pedido de código parte por parte.',
        formulas: [
            { label: 'API', tex: '\\text{mensagens} \\to \\text{modelo} \\to \\text{texto}' },
            { label: 'FERRAMENTAS', tex: '\\text{pede} \\to \\text{você executa} \\to \\text{devolve}' },
            { label: 'CUSTO', tex: 'n \\cdot (t_e \\cdot p_e + t_s \\cdot p_s)' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, da chamada à produção',
        map: [
            { color: 'emerald', icon: 'fa-plug', title: 'Volta 1 · A API por dentro', text: 'Mensagens e papéis, prompt de sistema, tokens e custo, JSON com esquema. Entender.', tex: '\\text{system} + \\text{user}', href: '#/teoria/api-mensagens' },
            { color: 'sky', icon: 'fa-screwdriver-wrench', title: 'Volta 2 · Construir', text: 'Ferramentas, RAG em código, agentes, IA para programar, revisar e testar, vibe coding e biblioteca de prompts. Aplicar.', tex: '\\text{laço} + \\text{ferramentas}', href: '#/teoria/ferramentas' },
            { color: 'violet', icon: 'fa-server', title: 'Volta 3 · Produção', text: 'Avaliação automatizada, segurança, falhas e cache, escolha de modelo. Analisar e avaliar.', tex: '\\text{evals} \\to \\text{deploy}', href: '#/teoria/evals' },
            { color: 'amber', icon: 'fa-book-bookmark', title: 'Mitos e projetos', text: 'Mitos de quem programa com IA e três projetos completos.', tex: '\\text{medir} > \\text{achar}', href: '#/teoria/projetos-programadores' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · A API por dentro', icon: 'fa-plug' },
        { id: 'v2', title: 'Volta 2 · Construir', icon: 'fa-screwdriver-wrench' },
        { id: 'v3', title: 'Volta 3 · Produção', icon: 'fa-server' }
    ],
    chapters: [
        { id: 'api-mensagens', file: 'content/01-api-mensagens.md', group: 'v1', minutes: 25, lab: 'requisicao', title: 'A API por dentro: mensagens e papéis', summary: 'Sistema, usuário e assistente; a API não guarda a conversa.' },
        { id: 'system-prompt', file: 'content/02-system-prompt.md', group: 'v1', minutes: 25, lab: 'requisicao', title: 'O prompt de sistema', summary: 'Papel, regras, formato e limites de uma aplicação.' },
        { id: 'tokens-custo', file: 'content/03-tokens-custo.md', group: 'v1', minutes: 25, lab: 'custo', title: 'Tokens, parâmetros e custo', summary: 'Temperatura, limite de saída, parada, preço por token e janela.' },
        { id: 'saidas-json', file: 'content/04-saidas-json.md', group: 'v1', minutes: 25, lab: 'json', title: 'Saídas em JSON com esquema', summary: 'Esquema, modo estruturado, validação e nova tentativa.' },
        { id: 'ferramentas', file: 'content/05-ferramentas.md', group: 'v2', minutes: 30, lab: 'ferramentas', title: 'Chamada de ferramentas', summary: 'O modelo pede, o seu código executa e devolve o resultado.' },
        { id: 'rag-codigo', file: 'content/06-rag-codigo.md', group: 'v2', minutes: 30, lab: 'ferramentas', title: 'RAG em código', summary: 'Pedaços, embeddings, índice, busca híbrida e citação.' },
        { id: 'agentes', file: 'content/07-agentes.md', group: 'v2', minutes: 30, lab: 'agente', title: 'Agentes: o laço e os limites', summary: 'Observar, decidir, agir; orçamento de passos, testes e confirmação.' },
        { id: 'ia-para-programar', file: 'content/08-ia-para-programar.md', group: 'v2', minutes: 25, lab: 'agente', title: 'IA para programar', summary: 'Contexto do projeto, pedidos pequenos e verificáveis, regras do repositório.' },
        { id: 'revisar-testar', file: 'content/09-revisar-testar.md', group: 'v2', minutes: 25, lab: 'agente', title: 'Revisar, testar e depurar com IA', summary: 'Revisão com critérios, testes que falham primeiro, depuração com evidência.' },
        { id: 'vibe-coding', file: 'content/10-vibe-coding.md', group: 'v2', minutes: 25, lab: 'pedido', title: 'Vibe coding com método', summary: 'Especificar, planejar, passo pequeno, testar e salvar; sair de laços; o mínimo antes de publicar.' },
        { id: 'biblioteca-codigo', file: 'content/11-biblioteca-codigo.md', group: 'v2', minutes: 25, lab: 'pedido', title: 'Biblioteca de prompts para código', summary: 'Prompts prontos para começar, construir, testar, corrigir, revisar e retomar.' },
        { id: 'evals', file: 'content/12-evals.md', group: 'v3', minutes: 30, lab: 'json', title: 'Avaliação automatizada', summary: 'Conjuntos de teste, verificações por código, juízes e regressão.' },
        { id: 'seguranca-app', file: 'content/13-seguranca-app.md', group: 'v3', minutes: 30, lab: 'seguranca', title: 'Segurança de aplicações com LLM', summary: 'Injeção, saída não confiável, segredos, permissões e abuso.' },
        { id: 'producao', file: 'content/14-producao.md', group: 'v3', minutes: 25, lab: 'custo', title: 'Produção: falhas, cache e observabilidade', summary: 'Tempo limite, novas tentativas, streaming, cache e registros.' },
        { id: 'escolher-modelo', file: 'content/15-escolher-modelo.md', group: 'v3', minutes: 20, lab: 'custo', title: 'Escolher modelo e versionar prompts', summary: 'Qualidade, custo e latência medidos; troca de modelo com testes.' },
        { id: 'projetos-programadores', file: 'content/16-projetos-programadores.md', group: 'v3', minutes: 30, title: 'Mitos, projetos e arquitetura', summary: 'Crenças comuns, três projetos e uma lista de verificação.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-seedling', color: 'emerald',
            title: 'Da primeira chamada ao JSON',
            duration: '7 dias · ~40 min/dia',
            audience: 'Programa, mas ainda não integrou um modelo de linguagem a um sistema.',
            steps: [
                { day: 'Dia 1', chapter: 'api-mensagens', lab: 'requisicao', task: 'Monte a requisição e tire o histórico.' },
                { day: 'Dia 2', chapter: 'system-prompt', lab: 'requisicao', task: 'Escreva o prompt de sistema de um assistente.' },
                { day: 'Dia 3', chapter: 'tokens-custo', lab: 'custo', task: 'Calcule o custo mensal de uma ideia sua.' },
                { day: 'Dia 4', chapter: 'saidas-json', lab: 'json', task: 'Valide as saídas e escolha a estratégia.' },
                { day: 'Dia 5', chapter: 'ferramentas', lab: 'ferramentas', task: 'Siga uma chamada de ferramenta inteira.' },
                { day: 'Dia 6', chapter: 'vibe-coding', lab: 'pedido', task: 'Monte o pedido de um projeto do zero, com plano.' },
                { day: 'Dia 7', chapter: 'projetos-programadores', task: 'Avalie os mitos e escolha um projeto.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-route', color: 'sky',
            title: 'O livro inteiro, as três voltas',
            duration: '20 dias · ~40 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'api-mensagens', lab: 'requisicao', task: 'Mensagens e papéis.' },
                { day: 'Dia 2', chapter: 'system-prompt', lab: 'requisicao', task: 'Prompt de sistema.' },
                { day: 'Dia 3', chapter: 'tokens-custo', lab: 'custo', task: 'Tokens, parâmetros e custo.' },
                { day: 'Dias 4–5', chapter: 'saidas-json', lab: 'json', task: 'Esquema, validação e nova tentativa.' },
                { day: 'Dias 6–7', chapter: 'ferramentas', lab: 'ferramentas', task: 'Defina duas ferramentas e trate os erros.' },
                { day: 'Dias 8–9', chapter: 'rag-codigo', lab: 'ferramentas', task: 'Indexe um conjunto pequeno de documentos.' },
                { day: 'Dias 10–11', chapter: 'agentes', lab: 'agente', task: 'Rode o laço com e sem limites.' },
                { day: 'Dia 12', chapter: 'ia-para-programar', lab: 'agente', task: 'Escreva um arquivo de regras do projeto.' },
                { day: 'Dia 13', chapter: 'revisar-testar', lab: 'agente', task: 'Peça um teste que falha antes da correção.' },
                { day: 'Dia 14', chapter: 'vibe-coding', lab: 'pedido', task: 'Siga o ciclo num projeto pequeno.' },
                { day: 'Dia 15', chapter: 'biblioteca-codigo', lab: 'pedido', task: 'Adapte 3 prompts ao seu projeto.' },
                { day: 'Dia 16', chapter: 'evals', lab: 'json', task: 'Monte 20 casos com verificação por código.' },
                { day: 'Dia 17', chapter: 'seguranca-app', lab: 'seguranca', task: 'Corrija as falhas do app de exemplo.' },
                { day: 'Dia 18', chapter: 'producao', lab: 'custo', task: 'Adicione tempo limite e novas tentativas.' },
                { day: 'Dia 19', chapter: 'escolher-modelo', lab: 'custo', task: 'Compare dois modelos nos mesmos casos.' },
                { day: 'Dia 20', chapter: 'projetos-programadores', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-server', color: 'violet',
            title: 'Aprofundar: agentes, testes e produção',
            duration: '8 dias · ~50 min/dia',
            audience: 'Já chama a API e quer construir agentes, medir qualidade e colocar em produção com segurança.',
            steps: [
                { day: 'Dia 1', chapter: 'ferramentas', lab: 'ferramentas', task: 'Trate argumentos inválidos e erros de ferramenta.' },
                { day: 'Dia 2', chapter: 'rag-codigo', lab: 'ferramentas', task: 'Compare busca por palavra, por vetor e híbrida.' },
                { day: 'Dia 3', chapter: 'agentes', lab: 'agente', task: 'Ache a combinação mínima de limites.' },
                { day: 'Dia 4', chapter: 'evals', lab: 'json', task: 'Coloque os testes do prompt no CI.' },
                { day: 'Dia 5', chapter: 'seguranca-app', lab: 'seguranca', task: 'Revise um app seu com a lista do capítulo.' },
                { day: 'Dia 6', chapter: 'producao', lab: 'custo', task: 'Meça o ganho do cache de prompt.' },
                { day: 'Dia 7', chapter: 'escolher-modelo', lab: 'custo', task: 'Monte um roteamento entre modelos.' },
                { day: 'Dia 8', chapter: 'projetos-programadores', task: 'Monte um projeto com testes e defesas.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Numa API de chat, você envia a segunda pergunta de um usuário sem as mensagens anteriores. O modelo:', opts: ['lembra da conversa pelo identificador da sessão', 'não sabe o que foi dito antes, porque cada chamada só vê o que você envia', 'busca a conversa no histórico do fornecedor', 'recusa a pergunta'], correct: 1, chapter: 'api-mensagens' },
        { q: 'O lugar certo para as regras fixas de um assistente (papel, tom, limites) é:', opts: ['repetir em toda mensagem do usuário', 'o prompt de sistema', 'um comentário no código', 'o nome do modelo'], correct: 1, chapter: 'system-prompt' },
        { q: 'Uma resposta veio cortada no meio de uma frase. A causa mais provável é:', opts: ['temperatura alta', 'o limite de tokens de saída foi atingido', 'o modelo ficou cansado', 'o prompt de sistema era curto'], correct: 1, chapter: 'tokens-custo' },
        { q: 'Seu código faz JSON.parse na resposta do modelo e às vezes quebra. A melhor abordagem é:', opts: ['pedir "responda em JSON" em maiúsculas', 'usar esquema (ou modo estruturado), validar a saída e tentar de novo com o erro quando falhar', 'trocar para temperatura 2', 'ignorar as respostas que quebram'], correct: 1, chapter: 'saidas-json' },
        { q: 'Na chamada de ferramentas (function calling), quem executa a função?', opts: ['o modelo, nos servidores do fornecedor', 'o seu código, que recebe o pedido do modelo e devolve o resultado', 'o navegador do usuário, sempre', 'ninguém: o modelo inventa o resultado'], correct: 1, chapter: 'ferramentas' },
        { q: 'Um agente que corrige código está em laço há 40 passos sem terminar. O que faltou?', opts: ['um modelo maior', 'limite de passos, critério de parada verificável (como testes) e saída para pedir ajuda', 'mais temperatura', 'um prompt mais longo'], correct: 1, chapter: 'agentes' },
        { q: 'Você mudou o prompt de produção. Como saber se não piorou?', opts: ['testar à mão com um exemplo', 'rodar o conjunto de avaliação e comparar com a versão anterior antes de publicar', 'perguntar ao modelo', 'publicar e esperar reclamações'], correct: 1, chapter: 'evals' },
        { q: 'O texto gerado pelo modelo vai ser exibido numa página web. O cuidado essencial é:', opts: ['nenhum, o texto veio do modelo', 'tratar a saída como não confiável: escapar o HTML e nunca executar o que vier nela', 'aumentar a temperatura', 'pedir ao modelo que não gere HTML'], correct: 1, chapter: 'seguranca-app' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['api-mensagens', 'system-prompt', 'tokens-custo', 'saidas-json'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira volta: mensagens, prompt de sistema, tokens, custo e JSON.', extra: 'O livro Técnicas avançadas cobre exemplos, cadeias e busca em documentos sem código, e ajuda como base.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Vá para agentes, avaliação automatizada, segurança e produção.' };
    }
};
