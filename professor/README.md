# Laboratório do Professor

Área do repositório para professores, do Fundamental ao Ensino Superior, no motor compartilhado dos ecossistemas (`shared/engine`). A linguagem é simples e autoinstrutiva: cada capítulo diz o que a pessoa vai conseguir fazer, explica com exemplos, traz pedidos prontos para copiar, teste rápido e exercícios com resposta.

| Livro | Pasta | Capítulos | Ferramentas e simuladores |
|---|---|---|---|
| Professor + IA | `ia-docente/` | 14, em quatro partes: começar, planejar e avaliar, incluir, engajar | Pedido de aula, leitor de códigos da BNCC, revisor de questões, montador de rubrica, adaptador de texto, trilha gamificada |
| Educação inclusiva e neuroeducação | `inclusiva/` | 14, em quatro partes: fundamentos, comportamento e regulação, PEI na prática, alfabetização e recomposição | Registro ABC, ciclo da crise, montador de PEI, planejador DUA, cronômetro de fluência, sondagem e grupos |

## Prompts para professores

| Página | Pasta | O que tem |
|---|---|---|
| Biblioteca do professor | `biblioteca/` | 216 modelos em 20 coleções e 7 grupos (planejar, ensinar, avaliar, incluir e acompanhar, escola e famílias, ensino superior, recursos e IA). Cada modelo tem campos, prompt anotado, exemplo, guia de uso e etapas de ensino. Filtro por etapa: Fundamental I, Fundamental II, Ensino Médio e Ensino Superior. |
| 1001 prompts | `1001/` | 1001 prompts curtos em 20 seções, com etapas por prompt, busca, favoritos e preenchimento dos trechos. |
| Fluxos do professor | `fluxos/` | 9 fluxos encadeados (bimestre, avaliação completa, aula ativa, recomposição, PEI, projeto, disciplina no superior, conselho de classe, IA com a turma). |
| Ferramentas de IA | `ferramentas/` | Guia estático de ChatGPT, Claude, Gemini, Microsoft Copilot e Canva Educação: primeiros passos, dados dos alunos, idade mínima e prompts prontos, com fontes. |

As três primeiras páginas reaproveitam os scripts da Oficina de Prompts (`ia/biblioteca/biblioteca.js`, `ia/1001/mil.js`, `ia/fluxos/fluxos.js`) com as configurações `BL_CONFIG`, `MIL_CONFIG` e `FL_CONFIG`. O que a pessoa guarda fica no `localStorage` com as chaves `prof.biblioteca.v1`, `prof.1001.v1` e `prof.fluxos.v1`, incluídas no backup da Minha área (`ia/minha-area/`). O perfil Professor da Minha área (componente, etapa, turma mais comum, curso, duração da aula e recursos) preenche os campos e define a etapa inicial do filtro; as páginas usam só as áreas `professor` e `geral` (`perfil` em `BL_CONFIG` e `MIL_CONFIG`). O script `scripts/validar_oficina.py` confere modelos, etapas, 1001 prompts, fluxos e links desta área.

## Estrutura

```
professor/
├── index.html           # hub: rotas por objetivo, livros, mapa, ferramentas e glossário
├── hub-art.js           # animação do hub (um plano, vários caminhos)
├── biblioteca/ 1001/ fluxos/ ferramentas/   # prompts para professores
├── dados/
│   ├── catalog.js       # identidade da área, livros e rotas
│   ├── glossary.js      # glossário (51 verbetes) e títulos dos capítulos
│   ├── modelos/         # Biblioteca do professor: indice.json e 20 coleções
│   ├── 1001.json        # 1001 prompts com etapas
│   └── fluxos.json      # fluxos do professor
├── glossario/index.html
├── teoria/index.html    # índice de toda a teoria (shared/engine/theory-index.js)
├── ia-docente/          # book.js, labs.js, content/*.md
└── inclusiva/           # book.js, labs.js, content/*.md
```

## Dados e privacidade

As ferramentas rodam no navegador e não enviam nada. O montador de rubrica, o montador de PEI, o cronômetro de fluência e a sondagem guardam o que a pessoa digita no `localStorage` deste aparelho (prefixos `prof.ia.` e `prof.inc.`), com botão para apagar. Os textos orientam a usar iniciais ou números em vez de nomes.

## Fontes normativas

As informações legais foram revisadas em dezembro de 2026: Decreto 12.686/2025 e Decreto 12.773/2025 (Política Nacional de Educação Especial Inclusiva), Portaria MEC 421/2026 (conteúdo mínimo do PEI, revisão anual, atendimento sem exigência de laudo), Lei 14.254/2021 (acompanhamento de estudantes com dislexia, TDAH ou outro transtorno de aprendizagem), Lei 13.146/2015 (Lei Brasileira de Inclusão), Lei 13.185/2015 (combate à intimidação sistemática) e o documento do MEC "Inteligência Artificial na Educação Básica" (abril de 2026). Os capítulos pedem que o professor confira as orientações da sua rede.

Para atualizar os títulos usados pelo glossário depois de mudar capítulos, regenere `MATH.chapterTitles` no fim de `dados/glossary.js` a partir dos `book.js`.
