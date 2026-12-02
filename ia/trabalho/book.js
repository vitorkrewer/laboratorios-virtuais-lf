/* Livro Prompts para o trabalho: configuração, capítulos (espiral em três voltas, níveis da taxonomia de Bloom), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'trabalho',
    title: 'Prompts para o trabalho',
    subtitle: 'Escrever, resumir, analisar e padronizar com IA, sem expor a empresa',
    icon: 'fa-briefcase',
    storage: 'ia.trab',
    wikiTitle: 'Wiki de Prompts para o trabalho',
    labs: [
        { id: 'email', label: 'E-mail', icon: 'fa-envelope', name: 'Calibrador de e-mail profissional' },
        { id: 'resumo', label: 'Resumo', icon: 'fa-list-check', name: 'Resumo de reunião com objetivo' },
        { id: 'documento', label: 'Documento', icon: 'fa-file-contract', name: 'Pergunte ao documento' },
        { id: 'planilha', label: 'Planilha', icon: 'fa-table', name: 'Fórmula ou conta de cabeça?' },
        { id: 'modelo', label: 'Modelo', icon: 'fa-clone', name: 'Modelo de prompt para a equipe' },
        { id: 'sigilo', label: 'Pode colar?', icon: 'fa-building-shield', name: 'O que pode ir para qual ferramenta' }
    ],
    labsIntro: { title: 'Experimentar sem expor nada', text: 'Os simuladores rodam no seu navegador com documentos e dados fictícios: nada é enviado e nenhum modelo é chamado. As respostas foram escritas para mostrar o efeito de cada escolha, e os cálculos das planilhas são feitos de verdade, para você comparar com a "conta de cabeça" da IA.' },
    home: {
        eyebrow: 'Prompts para o trabalho',
        titleHtml: 'A IA escreve o rascunho. <em>A responsabilidade continua sendo sua.</em>',
        lead: 'E-mails, resumos de reunião, documentos longos, planilhas, relatórios e atendimento: a IA acelera muito o trabalho com texto, desde que você peça com o objetivo certo, confira o que importa e saiba o que pode ou não colar. Em três voltas: na <strong>primeira</strong>, escrever, revisar e resumir; na <strong>segunda</strong>, documentos, planilhas, reuniões, modelos para a equipe, relatórios e atendimento; na <strong>terceira</strong>, sigilo e LGPD, revisão humana e vieses, e como medir se a IA está mesmo ajudando.',
        labPitch: 'Calibre o tom e a firmeza de um e-mail difícil, resuma a mesma reunião para quatro públicos e cace o item inventado, pergunte a uma política de reembolso e veja o que acontece quando a resposta não está nela, compare a fórmula da planilha com a "conta de cabeça" da IA, monte um modelo de prompt com variáveis para a equipe e decida o que pode ir para cada ferramenta.',
        formulas: [
            { label: 'RESUMO ÚTIL', tex: '\\text{objetivo} + \\text{público} \\to \\text{resumo}' },
            { label: 'NÚMEROS', tex: '\\text{peça a fórmula, não o resultado}' },
            { label: 'RESPONSABILIDADE', tex: '\\text{IA rascunha} \\to \\text{você revisa e assina}' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-lightbulb', title: 'Volta 1 · Escrever e resumir', text: 'Onde a IA ajuda no trabalho, escrever e revisar, e-mails e mensagens, resumos. Lembrar e entender.', tex: '\\text{objetivo}', href: '#/teoria/ia-no-trabalho' },
            { color: 'sky', icon: 'fa-hammer', title: 'Volta 2 · Aplicar', text: 'Documentos longos, planilhas, reuniões e projetos, modelos para a equipe, relatórios, atendimento. Aplicar.', tex: '\\text{modelo} + \\{\\text{variáveis}\\}', href: '#/teoria/documentos-longos' },
            { color: 'violet', icon: 'fa-scale-balanced', title: 'Volta 3 · Analisar e avaliar', text: 'Sigilo e LGPD, revisão humana e vieses, medir o ganho. Analisar, avaliar e criar.', tex: '\\text{ganho} - \\text{risco}', href: '#/teoria/dados-empresa' },
            { color: 'amber', icon: 'fa-book-bookmark', title: 'Mitos e projetos', text: 'Mitos do trabalho com IA, projetos para a equipe e um rascunho de política de uso.', tex: '\\text{você assina}', href: '#/teoria/projetos-trabalho' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Escrever e resumir', icon: 'fa-lightbulb' },
        { id: 'v2', title: 'Volta 2 · Aplicar', icon: 'fa-hammer' },
        { id: 'v3', title: 'Volta 3 · Analisar e avaliar', icon: 'fa-scale-balanced' },
        { id: 'areas', title: 'Por área · Saúde e psicologia', icon: 'fa-stethoscope' }
    ],
    chapters: [
        { id: 'ia-no-trabalho', file: 'content/01-ia-no-trabalho.md', group: 'v1', minutes: 15, lab: 'sigilo', title: 'IA no trabalho: onde ajuda e onde atrapalha', summary: 'Tarefas de linguagem, responsabilidade humana e as regras da empresa.' },
        { id: 'escrever-revisar', file: 'content/02-escrever-revisar.md', group: 'v1', minutes: 20, lab: 'email', title: 'Escrever e revisar sem perder a sua voz', summary: 'Rascunho, revisão com critérios e mudanças que você consegue conferir.' },
        { id: 'emails', file: 'content/03-emails.md', group: 'v1', minutes: 20, lab: 'email', title: 'E-mails e mensagens: tom, clareza e ação', summary: 'O pedido no começo, o tom certo e o assunto que diz tudo.' },
        { id: 'resumir', file: 'content/04-resumir.md', group: 'v1', minutes: 20, lab: 'resumo', title: 'Resumir reuniões, documentos e conversas', summary: 'Resumo tem objetivo e público; fidelidade se confere.' },
        { id: 'documentos-longos', file: 'content/05-documentos-longos.md', group: 'v2', minutes: 25, lab: 'documento', title: 'Documentos longos: pergunte ao texto', summary: 'Delimitar o material, exigir o trecho e aceitar "o documento não diz".' },
        { id: 'planilhas', file: 'content/06-planilhas.md', group: 'v2', minutes: 25, lab: 'planilha', title: 'Planilhas e números', summary: 'Peça a fórmula e a explicação; a conta quem faz é a planilha.' },
        { id: 'reunioes-projetos', file: 'content/07-reunioes-projetos.md', group: 'v2', minutes: 20, lab: 'resumo', title: 'Reuniões, projetos e planejamento', summary: 'Pautas, atas, planos de ação e riscos.' },
        { id: 'modelos-equipe', file: 'content/08-modelos-equipe.md', group: 'v2', minutes: 25, lab: 'modelo', title: 'Modelos de prompt para a equipe', summary: 'Variáveis, delimitadores e instruções que qualquer colega usa.' },
        { id: 'relatorios', file: 'content/09-relatorios.md', group: 'v2', minutes: 20, lab: 'planilha', title: 'Relatórios e apresentações', summary: 'Estrutura, mensagem principal e números que vêm da sua base.' },
        { id: 'atendimento', file: 'content/10-atendimento.md', group: 'v2', minutes: 20, lab: 'email', title: 'Atendimento e comunicação com clientes', summary: 'Respostas padrão, tom e o que a IA não pode prometer.' },
        { id: 'dados-empresa', file: 'content/11-dados-empresa.md', group: 'v3', minutes: 25, lab: 'sigilo', title: 'Dados da empresa, sigilo e LGPD', summary: 'Ferramenta pessoal ou corporativa, classificação da informação e IA paralela.' },
        { id: 'revisao-humana', file: 'content/12-revisao-humana.md', group: 'v3', minutes: 25, lab: 'documento', title: 'Revisão humana, vieses e responsabilidade', summary: 'Quem revisa, quem assina e onde a IA pode discriminar.' },
        { id: 'medir-ganho', file: 'content/13-medir-ganho.md', group: 'v3', minutes: 25, lab: 'modelo', title: 'Medir o ganho', summary: 'Tempo, qualidade e risco: um piloto honesto antes de adotar.' },
        { id: 'projetos-trabalho', file: 'content/14-projetos-trabalho.md', group: 'v3', minutes: 30, title: 'Mitos, projetos e política de uso', summary: 'Avaliar crenças, montar a biblioteca da equipe e uma política simples.' },
        { id: 'ia-saude', file: 'content/15-ia-saude.md', group: 'areas', minutes: 30, lab: 'sigilo', title: 'IA na saúde: estudo, comunicação e segurança do paciente', summary: 'Anonimizar de verdade, conferir o que muda conduta e o que a resolução do CFM exige.' },
        { id: 'ia-psicologia', file: 'content/16-ia-psicologia.md', group: 'areas', minutes: 30, lab: 'sigilo', title: 'IA na psicologia: sigilo, documentos e limites', summary: 'Casos fictícios, documentos com conteúdo seu, testes protegidos e quem usa chatbot como apoio.' }
    ],
    paths: [
        {
            id: 'conceitos-7', icon: 'fa-seedling', color: 'emerald',
            title: 'Primeira semana com IA no trabalho',
            duration: '7 dias · ~25 min/dia',
            audience: 'Usa pouco ou nada de IA no trabalho e quer começar com segurança.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-no-trabalho', lab: 'sigilo', task: 'Leia o capítulo e classifique os documentos no simulador.' },
                { day: 'Dia 2', chapter: 'escrever-revisar', lab: 'email', task: 'Peça uma revisão com critérios de um texto seu.' },
                { day: 'Dia 3', chapter: 'emails', lab: 'email', task: 'Calibre o e-mail de cobrança ao fornecedor.' },
                { day: 'Dia 4', chapter: 'resumir', lab: 'resumo', task: 'Resuma a reunião para quem faltou e para a diretoria.' },
                { day: 'Dia 5', chapter: 'documentos-longos', lab: 'documento', task: 'Faça as perguntas à política de reembolso, com e sem citação.' },
                { day: 'Dia 6', chapter: 'planilhas', lab: 'planilha', task: 'Compare a fórmula com a conta de cabeça.' },
                { day: 'Dia 7', chapter: 'projetos-trabalho', task: 'Avalie os mitos e guarde três modelos de prompt.' }
            ]
        },
        {
            id: 'completo-20', icon: 'fa-route', color: 'sky',
            title: 'O livro inteiro, as três voltas',
            duration: '20 dias · ~30 min/dia',
            audience: 'Quer estudar o livro inteiro, na ordem da espiral.',
            steps: [
                { day: 'Dia 1', chapter: 'ia-no-trabalho', lab: 'sigilo', task: 'Onde a IA ajuda e onde atrapalha.' },
                { day: 'Dia 2', chapter: 'escrever-revisar', lab: 'email', task: 'Escrever e revisar.' },
                { day: 'Dia 3', chapter: 'emails', lab: 'email', task: 'E-mails e mensagens.' },
                { day: 'Dia 4', chapter: 'resumir', lab: 'resumo', task: 'Resumos com objetivo.' },
                { day: 'Dias 5–6', chapter: 'documentos-longos', lab: 'documento', task: 'Pergunte a um documento real seu, sem dados sensíveis.' },
                { day: 'Dias 7–8', chapter: 'planilhas', lab: 'planilha', task: 'Peça três fórmulas para uma planilha sua.' },
                { day: 'Dia 9', chapter: 'reunioes-projetos', lab: 'resumo', task: 'Monte a pauta da próxima reunião.' },
                { day: 'Dias 10–11', chapter: 'modelos-equipe', lab: 'modelo', task: 'Crie um modelo com variáveis.' },
                { day: 'Dia 12', chapter: 'relatorios', lab: 'planilha', task: 'Esboce um relatório a partir de números seus.' },
                { day: 'Dia 13', chapter: 'atendimento', lab: 'email', task: 'Escreva três respostas padrão.' },
                { day: 'Dias 14–15', chapter: 'dados-empresa', lab: 'sigilo', task: 'Descubra a política de IA da sua empresa.' },
                { day: 'Dias 16–17', chapter: 'revisao-humana', lab: 'documento', task: 'Defina quem revisa o quê na sua área.' },
                { day: 'Dias 18–19', chapter: 'medir-ganho', lab: 'modelo', task: 'Planeje um piloto de duas semanas.' },
                { day: 'Dia 20', chapter: 'projetos-trabalho', task: 'Avalie os mitos e rascunhe a política de uso.' }
            ]
        },
        {
            id: 'aprofundar-8', icon: 'fa-scale-balanced', color: 'violet',
            title: 'Aprofundar: padronizar e governar',
            duration: '8 dias · ~40 min/dia',
            audience: 'Já usa IA no trabalho e quer padronizar na equipe, proteger dados e medir resultados.',
            steps: [
                { day: 'Dia 1', chapter: 'documentos-longos', lab: 'documento', task: 'Exija citação e trate o "não está no documento".' },
                { day: 'Dia 2', chapter: 'planilhas', lab: 'planilha', task: 'Peça fórmulas e limpeza de dados.' },
                { day: 'Dia 3', chapter: 'modelos-equipe', lab: 'modelo', task: 'Monte um modelo com delimitadores e variáveis.' },
                { day: 'Dia 4', chapter: 'atendimento', lab: 'email', task: 'Defina o que a IA nunca pode prometer.' },
                { day: 'Dia 5', chapter: 'dados-empresa', lab: 'sigilo', task: 'Classifique os documentos da sua área.' },
                { day: 'Dia 6', chapter: 'revisao-humana', lab: 'resumo', task: 'Cace o item inventado no resumo.' },
                { day: 'Dia 7', chapter: 'medir-ganho', lab: 'modelo', task: 'Escreva a rubrica de avaliação do piloto.' },
                { day: 'Dia 8', chapter: 'projetos-trabalho', task: 'Rascunhe a política de uso da equipe.' }
            ]
        },
        {
            id: 'saude-psi', icon: 'fa-stethoscope', color: 'rose',
            title: 'Saúde e psicologia com segurança',
            duration: '5 dias · ~30 min/dia',
            audience: 'Estudantes e profissionais de saúde e de psicologia que querem usar IA sem expor pacientes.',
            steps: [
                { day: 'Dia 1', chapter: 'dados-empresa', lab: 'sigilo', task: 'Revise dados sensíveis e classifique as informações no simulador.' },
                { day: 'Dia 2', chapter: 'ia-saude', task: 'Leia as seções 1 a 3 e anonimize o caso do exercício 1.' },
                { day: 'Dia 3', chapter: 'ia-saude', task: 'Use o modelo de orientação ao paciente da Biblioteca com uma orientação sua.' },
                { day: 'Dia 4', chapter: 'ia-psicologia', task: 'Leia sobre sigilo e documentos e faça o teste rápido.' },
                { day: 'Dia 5', chapter: 'revisao-humana', lab: 'documento', task: 'Defina quem revisa o quê no seu serviço antes de adotar qualquer ferramenta.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Um texto escrito com ajuda de IA e enviado com o seu nome é responsabilidade:', opts: ['da empresa que fez a IA', 'sua, que revisou e enviou', 'de ninguém, porque foi automático', 'do destinatário, que deveria conferir'], correct: 1, chapter: 'ia-no-trabalho' },
        { q: 'Num e-mail que pede algo ao destinatário, o pedido deve aparecer:', opts: ['no último parágrafo, depois do contexto', 'logo no começo, e o contexto depois', 'só no assunto', 'em anexo'], correct: 1, chapter: 'emails' },
        { q: 'Você pede "resuma esta reunião". O que mais melhora o resumo?', opts: ['pedir que seja bem detalhado', 'dizer para quem é e para que ele vai servir', 'pedir em inglês', 'colar a transcrição duas vezes'], correct: 1, chapter: 'resumir' },
        { q: 'Você pergunta algo a um contrato colado na conversa e a resposta não está no contrato. O comportamento desejável da IA é:', opts: ['responder com o que costuma valer em contratos parecidos', 'dizer que o documento não informa', 'inventar uma cláusula provável', 'recusar qualquer pergunta sobre o contrato'], correct: 1, chapter: 'documentos-longos' },
        { q: 'Para somar vendas por região numa planilha grande, o mais confiável é pedir à IA:', opts: ['o total já calculado', 'a fórmula e a explicação, e deixar a planilha calcular', 'uma estimativa', 'um gráfico sem números'], correct: 1, chapter: 'planilhas' },
        { q: 'Um bom modelo de prompt para a equipe tem:', opts: ['as partes fixas escritas e variáveis marcadas para preencher', 'só o assunto', 'o nome de quem criou', 'a resposta de exemplo e nada mais'], correct: 0, chapter: 'modelos-equipe' },
        { q: 'A planilha de salários da equipe pode ser colada num assistente pessoal gratuito para fazer um gráfico?', opts: ['sim, se apagar a conversa depois', 'sim, porque é só um gráfico', 'não: são dados pessoais e sigilosos; use ferramenta aprovada ou dados anônimos', 'sim, se estiver em PDF'], correct: 2, chapter: 'dados-empresa' },
        { q: 'Usar IA para fazer a primeira triagem de currículos:', opts: ['elimina qualquer viés, porque a máquina é neutra', 'pode reproduzir vieses dos dados e exige critérios claros e revisão humana', 'é proibido em qualquer caso', 'dispensa a leitura dos currículos'], correct: 1, chapter: 'revisao-humana' }
    ],
    recommend(score, total, needs) {
        const concept = needs.some(c => ['ia-no-trabalho', 'emails', 'resumir'].includes(c));
        if (score <= 4 || (concept && score <= 6)) return { path: 'conceitos-7', msg: 'Comece pela primeira semana: onde a IA ajuda, como escrever e resumir com objetivo e o que não colar.', extra: 'Se ainda não leu, o livro IA no dia a dia cobre o básico de qualquer pedido.' };
        if (needs.length) return { path: 'completo-20', msg: 'Você tem boa base. Siga a espiral completa e revise os capítulos indicados no caminho.' };
        return { path: 'aprofundar-8', msg: 'Excelente! Vá direto para padronizar e governar: documentos, fórmulas, modelos de equipe, sigilo e medição.' };
    }
};
