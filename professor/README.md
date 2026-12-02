# Laboratório do Professor

Área do repositório para professores da educação básica, no motor compartilhado dos ecossistemas (`shared/engine`). A linguagem é simples e autoinstrutiva: cada capítulo diz o que a pessoa vai conseguir fazer, explica com exemplos, traz pedidos prontos para copiar, teste rápido e exercícios com resposta.

| Livro | Pasta | Capítulos | Ferramentas e simuladores |
|---|---|---|---|
| Professor + IA | `ia-docente/` | 14, em quatro partes: começar, planejar e avaliar, incluir, engajar | Pedido de aula, leitor de códigos da BNCC, revisor de questões, montador de rubrica, adaptador de texto, trilha gamificada |
| Educação inclusiva e neuroeducação | `inclusiva/` | 14, em quatro partes: fundamentos, comportamento e regulação, PEI na prática, alfabetização e recomposição | Registro ABC, ciclo da crise, montador de PEI, planejador DUA, cronômetro de fluência, sondagem e grupos |

## Estrutura

```
professor/
├── index.html           # hub: rotas por objetivo, livros, mapa, ferramentas e glossário
├── hub-art.js           # animação do hub (um plano, vários caminhos)
├── dados/
│   ├── catalog.js       # identidade da área, livros e rotas
│   └── glossary.js      # glossário (51 verbetes) e títulos dos capítulos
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
