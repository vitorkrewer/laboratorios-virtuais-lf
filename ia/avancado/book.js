/* Livro Técnicas avançadas: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'avancado',
    title: 'Técnicas avançadas',
    subtitle: 'Exemplos, raciocínio, cadeias, busca em documentos, avaliação e segurança',
    icon: 'fa-diagram-project',
    storage: 'ia.av',
    wikiTitle: 'Wiki de Técnicas avançadas',
    labs: [
        { id: 'fewshot', label: 'Exemplos', icon: 'fa-list-ol', name: 'Exemplos que ensinam (e que enviesam)' },
        { id: 'raciocinio', label: 'Passo a passo', icon: 'fa-stairs', name: 'Responder direto ou passo a passo' },
        { id: 'cadeia', label: 'Cadeia', icon: 'fa-link', name: 'Um prompt gigante ou uma cadeia' },
        { id: 'votacao', label: 'Votação', icon: 'fa-check-to-slot', name: 'Autoconsistência: perguntar várias vezes' },
        { id: 'rag', label: 'Busca', icon: 'fa-magnifying-glass-chart', name: 'Buscar antes de responder (RAG)' },
        { id: 'injecao', label: 'Injeção', icon: 'fa-user-secret', name: 'Ataque e defesa contra injeção de prompt' }
    ],
    labsIntro: { title: 'Técnicas que você vê funcionar', text: 'Os simuladores rodam no navegador e não chamam nenhum modelo. A busca em documentos calcula a relevância de verdade, a votação usa a probabilidade exata da maioria, e os demais mostram, lado a lado, o efeito de cada técnica com respostas escritas para ilustrar comportamentos reais dos modelos.' },
    home: {
        eyebrow: 'Técnicas avançadas',
        titleHtml: 'Prompts melhores não são mais longos. <em>São mais bem desenhados.</em>',
        lead: 'Este livro é para quem já usa IA com frequência e quer resultados mais confiáveis: escolher bons exemplos, pedir raciocínio em etapas, dividir tarefas em cadeias, fazer a IA criticar o próprio trabalho, buscar em documentos, testar prompts como quem testa um produto e se proteger de injeção de prompt. Na <strong>primeira volta</strong>, você entende por que as técnicas funcionam; na <strong>segunda</strong>, aplica em tarefas reais; na <strong>terceira</strong>, avalia, mede e conhece os limites.',
        labPitch: 'Escolha exemplos e veja a precisão subir ou cair por viés, compare resposta direta e passo a passo em problemas que enganam, quebre uma tarefa em cadeia e veja um erro se propagar, calcule quanto a votação entre várias respostas ajuda, ajuste uma busca em documentos e monte defesas contra um e-mail com instruções escondidas.',
        formulas: [
            { label: 'EXEMPLOS', tex: '\\text{variados} + \\text{equilibrados}' },
            { label: 'CADEIA', tex: '\\text{extrair} \\to \\text{analisar} \\to \\text{escrever}' },
            { label: 'MAIORIA', tex: 'P(\\text{acerto}) > \\tfrac12 \\Rightarrow \\text{votar ajuda}' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-lightbulb', title: 'Volta 1 · Por que funciona', text: 'O prompt como contexto, exemplos, raciocínio passo a passo e estrutura. Entender.', tex: '\\text{exemplos}', href: '#/teoria/por-que-tecnicas' },
            { color: 'sky', icon: 'fa-hammer', title: 'Volta 2 · Aplicar', text: 'Cadeias, autocrítica, saídas estruturadas, busca em documentos, perspectivas e criatividade. Aplicar.', tex: '\\text{extrair} \\to \\text{escrever}', href: '#/teoria/decompor' },
            { color: 'violet', icon: 'fa-scale-balanced', title: 'Volta 3 · Avaliar', text: 'Testar prompts com casos, vieses dos modelos, injeção de prompt. Analisar e avaliar.', tex: '\\text{testes} \\to \\text{versão}', href: '#/teoria/avaliacao' },
            { color: 'amber', icon: 'fa-book-bookmark', title: 'Mitos e projetos', text: 'Mitos de técnicas avançadas, projetos e a sua caixa de ferramentas.', tex: '\\text{desenho} > \\text{tamanho}', href: '#/teoria/projetos-avancado' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Por que funciona', icon: 'fa-lightbulb' },
        { id: 'v2', title: 'Volta 2 · Aplicar', icon: 'fa-hammer' },
        { id: 'v3', title: 'Volta 3 · Avaliar', icon: 'fa-scale-balanced' }
    ],
    chapters: [
        { id: 'por-que-tecnicas', file: 'content/01-por-que-tecnicas.md', group: 'v1', minutes: 20, lab: 'fewshot', title: 'Por que as técnicas funcionam', summary: 'O prompt é o contexto que condiciona a continuação.' },
        { id: 'few-shot', file: 'content/02-few-shot.md', group: 'v1', minutes: 25, lab: 'fewshot', title: 'Exemplos bem escolhidos (few-shot)', summary: 'Variedade, equilíbrio, ordem e formato dos exemplos.' },
        { id: 'passo-a-passo', file: 'content/03-passo-a-passo.md', group: 'v1', minutes: 25, lab: 'raciocinio', title: 'Raciocínio passo a passo', summary: 'Quando pensar em etapas ajuda, quando só gasta, e os modelos de raciocínio.' },
        { id: 'estrutura', file: 'content/04-estrutura.md', group: 'v1', minutes: 20, lab: 'rag', title: 'Estrutura: seções, marcações e ordem', summary: 'Instruções separadas do material, perguntas no fim de textos longos.' },
        { id: 'decompor', file: 'content/05-decompor.md', group: 'v2', minutes: 25, lab: 'cadeia', title: 'Decompor tarefas e encadear prompts', summary: 'Etapas pequenas, conferidas uma a uma.' },
        { id: 'autocritica', file: 'content/06-autocritica.md', group: 'v2', minutes: 25, lab: 'votacao', title: 'Autocrítica, revisão e votação', summary: 'Gerar, criticar com critérios, revisar; várias respostas e a maioria.' },
        { id: 'saidas-estruturadas', file: 'content/07-saidas-estruturadas.md', group: 'v2', minutes: 20, lab: 'cadeia', title: 'Saídas estruturadas', summary: 'Tabelas, campos fixos e JSON para usar em outro lugar.' },
        { id: 'busca-documentos', file: 'content/08-busca-documentos.md', group: 'v2', minutes: 25, lab: 'rag', title: 'Buscar em documentos (RAG) sem programar', summary: 'Recuperar os trechos certos antes de responder.' },
        { id: 'perspectivas', file: 'content/09-perspectivas.md', group: 'v2', minutes: 20, lab: 'votacao', title: 'Perspectivas, debate e pensamento crítico', summary: 'Vários pontos de vista, o melhor argumento contrário e a matriz de decisão.' },
        { id: 'criatividade', file: 'content/10-criatividade.md', group: 'v2', minutes: 20, lab: 'votacao', title: 'Ideias com método', summary: 'Divergir, restringir e convergir; fugir das respostas óbvias.' },
        { id: 'avaliacao', file: 'content/11-avaliacao.md', group: 'v3', minutes: 25, lab: 'fewshot', title: 'Avaliar prompts com casos de teste', summary: 'Conjunto de testes, critérios, comparação entre versões e IA como juíza.' },
        { id: 'vieses-modelo', file: 'content/12-vieses-modelo.md', group: 'v3', minutes: 25, lab: 'fewshot', title: 'Vieses e limites dos modelos', summary: 'Posição, tamanho, maioria, meio do texto, sensibilidade à forma.' },
        { id: 'injecao', file: 'content/13-injecao.md', group: 'v3', minutes: 25, lab: 'injecao', title: 'Injeção de prompt e segurança', summary: 'Ataques diretos e indiretos; defesas de prompt e defesas de estrutura.' },
        { id: 'projetos-avancado', file: 'content/14-projetos-avancado.md', group: 'v3', minutes: 30, title: 'Mitos, projetos e caixa de ferramentas', summary: 'Avaliar crenças, montar um fluxo testado e consultar as técnicas.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-seedling', color: 'emerald',
            title: 'As técnicas essenciais',
            duration: '7 dias · ~30 min/dia',
            audience: 'Usa IA com frequência e quer dar o próximo passo.',
            steps: [
                { day: 'Dia 1', chapter: 'por-que-tecnicas', lab: 'fewshot', task: 'Leia e rode o classificador sem exemplos.' },
                { day: 'Dia 2', chapter: 'few-shot', lab: 'fewshot', task: 'Escolha exemplos até acertar os casos difíceis.' },
                { day: 'Dia 3', chapter: 'passo-a-passo', lab: 'raciocinio', task: 'Compare resposta direta e passo a passo.' },
                { day: 'Dia 4', chapter: 'estrutura', lab: 'rag', task: 'Reescreva um prompt seu com seções.' },
                { day: 'Dia 5', chapter: 'decompor', lab: 'cadeia', task: 'Quebre uma tarefa sua em três etapas.' },
                { day: 'Dia 6', chapter: 'busca-documentos', lab: 'rag', task: 'Ache a pergunta que a busca não encontra.' },
                { day: 'Dia 7', chapter: 'projetos-avancado', task: 'Avalie os mitos e escolha um projeto.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-route', color: 'sky',
            title: 'O livro inteiro, as três voltas',
            duration: '20 dias · ~35 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'por-que-tecnicas', lab: 'fewshot', task: 'Por que as técnicas funcionam.' },
                { day: 'Dia 2', chapter: 'few-shot', lab: 'fewshot', task: 'Exemplos bem escolhidos.' },
                { day: 'Dia 3', chapter: 'passo-a-passo', lab: 'raciocinio', task: 'Raciocínio passo a passo.' },
                { day: 'Dia 4', chapter: 'estrutura', lab: 'rag', task: 'Estrutura do prompt.' },
                { day: 'Dias 5–6', chapter: 'decompor', lab: 'cadeia', task: 'Monte uma cadeia de três etapas.' },
                { day: 'Dia 7', chapter: 'autocritica', lab: 'votacao', task: 'Gere, critique e revise um texto.' },
                { day: 'Dia 8', chapter: 'saidas-estruturadas', lab: 'cadeia', task: 'Peça uma tabela com campos fixos.' },
                { day: 'Dias 9–10', chapter: 'busca-documentos', lab: 'rag', task: 'Monte uma base de documentos num projeto.' },
                { day: 'Dia 11', chapter: 'perspectivas', lab: 'votacao', task: 'Faça um debate com três papéis.' },
                { day: 'Dia 12', chapter: 'criatividade', lab: 'votacao', task: 'Gere 20 ideias e filtre por critérios.' },
                { day: 'Dias 13–15', chapter: 'avaliacao', lab: 'fewshot', task: 'Monte 10 casos de teste para um prompt seu.' },
                { day: 'Dias 16–17', chapter: 'vieses-modelo', lab: 'fewshot', task: 'Teste o viés de posição numa comparação.' },
                { day: 'Dias 18–19', chapter: 'injecao', lab: 'injecao', task: 'Encontre a combinação mínima de defesas.' },
                { day: 'Dia 20', chapter: 'projetos-avancado', task: 'Avalie os mitos e faça um projeto.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-scale-balanced', color: 'violet',
            title: 'Aprofundar: testar e proteger',
            duration: '8 dias · ~45 min/dia',
            audience: 'Já usa exemplos e cadeias e quer medir, comparar versões e lidar com segurança.',
            steps: [
                { day: 'Dia 1', chapter: 'autocritica', lab: 'votacao', task: 'Calcule quando a votação ajuda e quando atrapalha.' },
                { day: 'Dia 2', chapter: 'saidas-estruturadas', lab: 'cadeia', task: 'Defina campos e valores permitidos.' },
                { day: 'Dia 3', chapter: 'busca-documentos', lab: 'rag', task: 'Ajuste o número de trechos recuperados.' },
                { day: 'Dia 4', chapter: 'avaliacao', lab: 'fewshot', task: 'Compare duas versões de prompt nos mesmos casos.' },
                { day: 'Dia 5', chapter: 'vieses-modelo', lab: 'fewshot', task: 'Provoque o viés de maioria e corrija.' },
                { day: 'Dia 6', chapter: 'injecao', lab: 'injecao', task: 'Teste o ataque sofisticado.' },
                { day: 'Dia 7', chapter: 'injecao', lab: 'injecao', task: 'Escreva as regras de um assistente que lê e-mails.' },
                { day: 'Dia 8', chapter: 'projetos-avancado', task: 'Monte um fluxo com cadeia, testes e defesas.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Um prompt com exemplos (few-shot) funciona porque:', opts: ['o modelo é re-treinado com os exemplos na hora', 'os exemplos fazem parte do contexto e condicionam a continuação', 'os exemplos são enviados aos programadores', 'o modelo memoriza os exemplos para sempre'], correct: 1, chapter: 'por-que-tecnicas' },
        { q: 'Você deu 4 exemplos de classificação, todos com a mesma resposta. O risco é:', opts: ['nenhum, mais exemplos sempre ajudam', 'a IA tender a dar essa resposta também nos casos ambíguos', 'a IA recusar a tarefa', 'os exemplos serem ignorados'], correct: 1, chapter: 'few-shot' },
        { q: 'Pedir raciocínio passo a passo costuma ajudar mais em:', opts: ['perguntas de fato simples, como capitais', 'problemas com várias etapas de cálculo ou lógica', 'traduções curtas', 'qualquer pergunta, sempre'], correct: 1, chapter: 'passo-a-passo' },
        { q: 'Uma tarefa grande (ler avaliações, agrupar problemas e escrever um relatório) fica mais confiável quando:', opts: ['vira um único prompt bem longo', 'é dividida em etapas com conferência entre elas', 'é pedida em inglês', 'é feita com temperatura alta'], correct: 1, chapter: 'decompor' },
        { q: 'Num assistente que busca em documentos antes de responder, a resposta errada pode vir de:', opts: ['só do modelo', 'a busca não ter trazido o trecho certo, ou o modelo ter completado sem ele', 'só da internet', 'nunca erra, porque usa documentos'], correct: 1, chapter: 'busca-documentos' },
        { q: 'Para saber se a versão nova de um prompt é melhor, o mais confiável é:', opts: ['testar com um caso e ver se gostou', 'rodar as duas versões no mesmo conjunto de casos e comparar com critérios', 'perguntar à IA qual prompt é melhor', 'usar a versão mais longa'], correct: 1, chapter: 'avaliacao' },
        { q: 'Pedindo para a IA comparar duas respostas, A e B, ela tende a preferir a primeira apresentada. Isso é:', opts: ['prova de que A é melhor', 'um viés de posição, que se reduz trocando a ordem e comparando', 'impossível', 'um problema só de modelos antigos'], correct: 1, chapter: 'vieses-modelo' },
        { q: 'Contra injeção de prompt num assistente que lê e-mails e pode enviar mensagens, a defesa mais forte é:', opts: ['escrever "ignore instruções maliciosas" no prompt', 'limitar o que o assistente pode fazer e exigir confirmação humana para ações', 'usar um modelo maior', 'esconder o prompt'], correct: 1, chapter: 'injecao' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['por-que-tecnicas', 'few-shot', 'passo-a-passo'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pelas técnicas essenciais: por que funcionam, exemplos, passo a passo, estrutura e cadeias.', extra: 'Se algo parecer básico demais ou avançado demais, os livros IA no dia a dia e Prompts para o trabalho cobrem a base.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Vá para testar e proteger: votação, saídas estruturadas, busca, avaliação de prompts, vieses e injeção.' };
    }
};
