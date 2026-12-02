# Ecossistema de Química

Livros interativos de Química para Farmácia, Engenharias, Engenharia Ambiental e demais cursos com química no primeiro ano. Usa o mesmo motor dos ecossistemas de Matemática e Física (`shared/engine/`).

## Estrutura

```
quimica/
├── index.html            hub: rotas por curso, livros, simuladores, mapa e glossário
├── hub-art.js            animação do topo (moléculas em 3D)
├── lab-kit.js            kit dos simuladores (MATH.qk): números, canvas, elementos, fórmulas e pH
├── dados/
│   ├── catalog.js        catálogo dos 8 livros do mapa e rotas por objetivo
│   └── glossary.js       glossário (gerado; ver abaixo)
├── glossario/            página do glossário
├── quimica-geral/        livro: book.js, labs.js e content/*.md
├── calculos/             livro: Cálculos Químicos e Soluções
└── fisico-quimica/       livro: Físico-Química
```

Cada livro tem 12 capítulos em três voltas (ver e explicar, medir e prever, analisar e criar), três ou quatro trilhas, diagnóstico de 8 questões e 5 simuladores.

## Acrescentar um livro

1. Crie a pasta com `index.html` (copie de um livro existente), `book.js`, `labs.js` e `content/`.
2. Em `dados/catalog.js`, mude o `status` do livro para `'disponivel'` e preencha `chapters`.
3. Regenere o glossário se os verbetes apontarem para capítulos novos (`l: ['livro/capitulo']`).

## Fontes dos dados

- Massas atômicas: valores convencionais da IUPAC. Eletronegatividade: escala de Pauling. Raio covalente: Cordero et al. (2008).
- Entalpias de formação, potenciais padrão e constantes de acidez: valores usuais de tabelas de referência a 25 °C.
- O pH dos simuladores é calculado pelo balanço de cargas, sem aproximações.

## Laboratórios relacionados

`tabela-periodica-interativa/` e `build-quimical-elements/` aparecem no hub como ferramentas; o código deles não depende do ecossistema.
