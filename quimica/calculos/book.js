/* Livro Cálculos Químicos e Soluções: configuração, capítulos (espiral em três voltas), trilhas e diagnóstico. */
window.MATH = window.MATH || {};

MATH.book = {
    id: 'calculos',
    title: 'Cálculos Químicos e Soluções',
    subtitle: 'Mol, estequiometria, concentrações e titulação, em três voltas',
    icon: 'fa-flask-vial',
    storage: 'qui.calc',
    wikiTitle: 'Wiki de Cálculos Químicos',
    labs: [
        { id: 'mol', label: 'Massa molar', icon: 'fa-weight-scale', name: 'Massa molar e mol' },
        { id: 'estequiometria', label: 'Limitante', icon: 'fa-flask-vial', name: 'Estequiometria e reagente limitante' },
        { id: 'solucao', label: 'Soluções', icon: 'fa-glass-water', name: 'Concentração e solubilidade' },
        { id: 'diluicao', label: 'Diluição', icon: 'fa-eye-dropper', name: 'Diluição com pipeta e balão' },
        { id: 'titulacao', label: 'Titulação', icon: 'fa-vial', name: 'Titulação ácido-base' }
    ],
    labsIntro: { title: 'Pesar, contar, dissolver e titular', text: 'Os simuladores fazem as contas que você vai fazer no laboratório e mostram o que elas significam: a balança que converte gramas em mols, os reagentes que acabam antes dos outros, o béquer que satura, a pipeta que dilui e a bureta que mede a concentração de um ácido gota a gota.' },
    home: {
        eyebrow: 'Cálculos Químicos e Soluções',
        titleHtml: 'Química é receita: <em>quanto de cada coisa.</em>',
        lead: 'O soro do hospital, o efluente da fábrica e o comprimido da farmácia dependem das mesmas contas. Em três voltas: na <strong>primeira</strong>, as ideias (o mol, a solução, a proporção) quase sem contas. Na <strong>segunda</strong>, os cálculos de estequiometria e de concentração. Na <strong>terceira</strong>, titulação e problemas reais da indústria e do ambiente.',
        labPitch: 'Digite qualquer fórmula e veja a massa molar, misture reagentes e descubra o limitante, sature uma solução, dilua com pipeta e balão e titule um ácido acompanhando a curva de pH.',
        formulas: [
            { label: 'MOL', tex: 'n = \\dfrac{m}{M}' },
            { label: 'CONCENTRAÇÃO', tex: 'C = \\dfrac{n}{V}' },
            { label: 'DILUIÇÃO', tex: 'C_1V_1 = C_2V_2' }
        ],
        mapKicker: 'A espiral do livro',
        mapTitle: 'Três voltas, cada uma mais funda',
        map: [
            { color: 'emerald', icon: 'fa-eye', title: 'Volta 1 · Ver e explicar', text: 'Medidas e unidades, o mol, soluções em palavras e a proporção das reações. Entender, com poucas contas.', tex: 'N = n\\,N_A', href: '#/teoria/medidas' },
            { color: 'sky', icon: 'fa-ruler', title: 'Volta 2 · Medir e prever', text: 'Massa molar e fórmulas, estequiometria, reagente limitante, rendimento, concentrações e diluição. Aplicar.', tex: 'C = \\dfrac{n}{V}', href: '#/teoria/massa-molar-formulas' },
            { color: 'violet', icon: 'fa-magnifying-glass', title: 'Volta 3 · Analisar e criar', text: 'Titulação e cálculos da indústria, da farmácia e do ambiente. Analisar e avaliar.', tex: 'n_\\text{ácido} = n_\\text{base}', href: '#/teoria/titulacao' },
            { color: 'amber', icon: 'fa-lightbulb', title: 'Projetos e formulário', text: 'Erros clássicos para avaliar, projetos de medição e o formulário.', tex: 'C_1V_1 = C_2V_2', href: '#/teoria/projetos-calculos' }
        ]
    },
    groups: [
        { id: 'v1', title: 'Volta 1 · Ver e explicar', icon: 'fa-eye' },
        { id: 'v2', title: 'Volta 2 · Medir e prever', icon: 'fa-ruler' },
        { id: 'v3', title: 'Volta 3 · Analisar e criar', icon: 'fa-magnifying-glass' }
    ],
    chapters: [
        { id: 'medidas', file: 'content/01-medidas.md', group: 'v1', minutes: 30,
          title: 'Medidas, unidades e notação científica',
          summary: 'Entender · prefixos (mili, micro), conversões, notação científica, algarismos significativos e erros de unidade.' },
        { id: 'mol-conceito', file: 'content/02-mol-conceito.md', group: 'v1', minutes: 25, lab: 'mol',
          title: 'O mol: contar átomos pesando',
          summary: 'Entender · por que os químicos contam em mols, a constante de Avogadro e a massa de um mol.' },
        { id: 'solucoes-conceito', file: 'content/03-solucoes-conceito.md', group: 'v1', minutes: 25, lab: 'solucao',
          title: 'Soluções em palavras',
          summary: 'Entender · soluto e solvente, dissolver, saturar, curva de solubilidade, concentrado e diluído.' },
        { id: 'reacoes-proporcao', file: 'content/04-reacoes-proporcao.md', group: 'v1', minutes: 25, lab: 'estequiometria',
          title: 'Reações têm receita',
          summary: 'Entender · conservação da massa, proporções fixas e a equação balanceada como receita.' },
        { id: 'massa-molar-formulas', file: 'content/05-massa-molar-formulas.md', group: 'v2', minutes: 35, lab: 'mol',
          title: 'Massa molar, composição e fórmulas',
          summary: 'Aplicar · massa molar, porcentagem em massa, fórmula mínima e fórmula molecular.' },
        { id: 'estequiometria', file: 'content/06-estequiometria.md', group: 'v2', minutes: 40, lab: 'estequiometria',
          title: 'Estequiometria: de mols a gramas e litros',
          summary: 'Aplicar · o caminho massa → mol → mol → massa, volume molar dos gases e número de partículas.' },
        { id: 'limitante-rendimento', file: 'content/07-limitante-rendimento.md', group: 'v2', minutes: 40, lab: 'estequiometria',
          title: 'Reagente limitante, rendimento e pureza',
          summary: 'Aplicar · quem acaba primeiro, excesso, rendimento percentual e reagentes impuros.' },
        { id: 'concentracoes', file: 'content/08-concentracoes.md', group: 'v2', minutes: 40, lab: 'solucao',
          title: 'Concentrações: g/L, mol/L, porcentagem e ppm',
          summary: 'Aplicar · as unidades do laboratório, da farmácia e do laudo ambiental, e como converter entre elas.' },
        { id: 'diluicao', file: 'content/09-diluicao.md', group: 'v2', minutes: 35, lab: 'diluicao',
          title: 'Diluição e mistura de soluções',
          summary: 'Aplicar · C₁V₁ = C₂V₂, diluições em série, misturas e o preparo correto com balão volumétrico.' },
        { id: 'titulacao', file: 'content/10-titulacao.md', group: 'v3', minutes: 40, lab: 'titulacao',
          title: 'Titulação: medir concentrações com uma bureta',
          summary: 'Analisar · ponto de equivalência, indicadores, curva de titulação e controle de qualidade.' },
        { id: 'industria-ambiente', file: 'content/11-industria-ambiente.md', group: 'v3', minutes: 40,
          title: 'Cálculos na indústria e no ambiente',
          summary: 'Analisar · carga poluente, neutralização de efluentes, cloração da água, rendimento industrial e emissões de CO₂.' },
        { id: 'projetos-calculos', file: 'content/12-projetos-calculos.md', group: 'v3', minutes: 35,
          title: 'Avaliar e criar: erros, projetos e formulário',
          summary: 'Avaliar e criar · erros clássicos de cálculo, projetos de medição, formulário e checklist.' }
    ],
    paths: [
        {
            id: 'conceitos-6', icon: 'fa-eye', color: 'emerald',
            title: 'Entender antes de calcular',
            duration: '6 dias · ~30 min/dia',
            audience: 'Trava em contas de química ou faz tempo que não estuda.',
            steps: [
                { day: 'Dia 1', chapter: 'medidas', task: 'Converta as unidades dos exemplos sem calculadora.' },
                { day: 'Dia 2', chapter: 'mol-conceito', lab: 'mol', task: 'Pese 1 mol de água, de sal e de açúcar no simulador.' },
                { day: 'Dia 3', chapter: 'solucoes-conceito', lab: 'solucao', task: 'Sature a água com nitrato de potássio a 20 °C e a 60 °C.' },
                { day: 'Dia 4', chapter: 'reacoes-proporcao', lab: 'estequiometria', task: 'Dobre os reagentes e veja os produtos dobrarem.' },
                { day: 'Dia 5', chapter: 'diluicao', lab: 'diluicao', task: 'Leia as seções 1 e 2 e dilua dez vezes.' },
                { day: 'Dia 6', chapter: 'projetos-calculos', task: 'Encontre o erro em cada cálculo da seção 1.' }
            ]
        },
        {
            id: 'completo-16', icon: 'fa-seedling', color: 'sky',
            title: 'O livro completo, as três voltas',
            duration: '16 dias · ~45 min/dia',
            audience: 'Quer estudar o livro inteiro, como numa disciplina de Química Geral ou Química Analítica básica.',
            steps: [
                { day: 'Dia 1', chapter: 'medidas', task: 'Unidades e notação científica.' },
                { day: 'Dia 2', chapter: 'mol-conceito', lab: 'mol', task: 'O mol.' },
                { day: 'Dia 3', chapter: 'solucoes-conceito', lab: 'solucao', task: 'Soluções e solubilidade.' },
                { day: 'Dia 4', chapter: 'reacoes-proporcao', lab: 'estequiometria', task: 'Proporção nas reações.' },
                { day: 'Dias 5–6', chapter: 'massa-molar-formulas', lab: 'mol', task: 'Fórmula mínima a partir da composição.' },
                { day: 'Dias 7–8', chapter: 'estequiometria', lab: 'estequiometria', task: 'Massa a massa e massa a volume.' },
                { day: 'Dia 9', chapter: 'limitante-rendimento', lab: 'estequiometria', task: 'Limitante e rendimento.' },
                { day: 'Dias 10–11', chapter: 'concentracoes', lab: 'solucao', task: 'Converta entre g/L, mol/L, % e ppm.' },
                { day: 'Dia 12', chapter: 'diluicao', lab: 'diluicao', task: 'Prepare uma solução por diluição.' },
                { day: 'Dias 13–14', chapter: 'titulacao', lab: 'titulacao', task: 'Titule o vinagre.' },
                { day: 'Dia 15', chapter: 'industria-ambiente', task: 'Carga poluente e neutralização.' },
                { day: 'Dia 16', chapter: 'projetos-calculos', task: 'Erros clássicos e projeto.' }
            ]
        },
        {
            id: 'saude-6', icon: 'fa-capsules', color: 'rose',
            title: 'Farmácia e saúde',
            duration: '6 dias · ~45 min/dia',
            audience: 'Estudantes de Farmácia, Enfermagem, Biomedicina, Nutrição e áreas da saúde.',
            steps: [
                { day: 'Dia 1', chapter: 'medidas', task: 'Seção 2: mg, µg e mL sem erro de vírgula.' },
                { day: 'Dia 2', chapter: 'massa-molar-formulas', lab: 'mol', task: 'Massa molar de fármacos comuns.' },
                { day: 'Dia 3', chapter: 'concentracoes', lab: 'solucao', task: 'Soro fisiológico e glicosado em g/L, mol/L e %.' },
                { day: 'Dia 4', chapter: 'diluicao', lab: 'diluicao', task: 'Diluições em série no laboratório.' },
                { day: 'Dia 5', chapter: 'titulacao', lab: 'titulacao', task: 'Controle de qualidade por titulação.' },
                { day: 'Dia 6', chapter: 'projetos-calculos', task: 'Erros de unidade e o checklist.' }
            ]
        }
    ],
    diagnostic: [
        { q: 'Quantos miligramas há em 0,25 g?', opts: ['2,5 mg', '25 mg', '250 mg', '2 500 mg'], correct: 2, chapter: 'medidas' },
        { q: 'Um mol de qualquer substância contém:', opts: ['1 grama', '22,4 gramas', 'cerca de 6,02 × 10²³ partículas', '1 litro'], correct: 2, chapter: 'mol-conceito' },
        { q: 'A massa molar da água (H = 1, O = 16) é:', opts: ['17 g/mol', '18 g/mol', '32 g/mol', '34 g/mol'], correct: 1, chapter: 'massa-molar-formulas' },
        { q: 'Na reação 2 H₂ + O₂ → 2 H₂O, quantos mols de água se formam com 3 mols de O₂ (e H₂ suficiente)?', opts: ['3', '6', '1,5', '2'], correct: 1, chapter: 'estequiometria' },
        { q: 'Uma solução com 20 g de soluto em 500 mL tem concentração de:', opts: ['10 g/L', '20 g/L', '40 g/L', '0,04 g/L'], correct: 2, chapter: 'concentracoes' },
        { q: 'Para diluir 10 vezes uma solução, você pega 10 mL dela e completa até:', opts: ['20 mL', '100 mL', '110 mL', '1 000 mL'], correct: 1, chapter: 'diluicao' },
        { q: '1 ppm (em água) equivale a cerca de:', opts: ['1 g/L', '1 mg/L', '1 µg/L', '1 mg/mL'], correct: 1, chapter: 'concentracoes' },
        { q: 'Numa reação com reagentes em quantidades quaisquer, a quantidade de produto é decidida:', opts: ['pelo reagente em maior massa', 'pelo reagente que acaba primeiro', 'pela soma dos reagentes', 'pelo catalisador'], correct: 1, chapter: 'limitante-rendimento' }
    ],
    recommend(score, total, needs) {
        const base = needs.some(c => ['medidas', 'mol-conceito'].includes(c));
        if (score <= 4 || (base && score <= 6)) return { path: 'conceitos-6', msg: 'Comece pela primeira volta: unidades, o mol e as soluções em palavras. Quase todo erro de cálculo em química é erro de unidade.', extra: 'Se as contas de proporção travarem, a Álgebra elementar da Matemática tem regra de três e porcentagem do zero.' };
        if (needs.length) return { path: 'completo-16', msg: 'Você tem boa base. Siga o livro completo e revise os capítulos indicados no caminho.' };
        return { path: 'saude-6', msg: 'Excelente! Se é da área da saúde, siga a trilha de Farmácia; se não, vá direto à titulação e aos cálculos da indústria e do ambiente.' };
    }
};
