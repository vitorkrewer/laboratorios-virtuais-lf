# Laboratório Jurídico

Área do repositório para estudantes de Direito, candidatos à OAB e advogados: dois livros interativos, uma biblioteca de prompts por peça e por área, simuladores e glossário. Usa o mesmo motor dos outros ecossistemas (`shared/engine/`) e a mesma biblioteca da Oficina de Prompts (`ia/biblioteca/biblioteca.js` e `ia/oficina/kit.js`), configurada para ler os dados desta pasta.

| Livro | Pasta | Conteúdo | Simuladores |
|---|---|---|---|
| IA na prática jurídica | `ia-juridica/` | 12 capítulos em três partes: fundamentos (onde a IA ajuda, jurisprudência inventada, sigilo e LGPD, o pedido jurídico), na rotina (autos e contratos, pesquisa, redação, prazos, clientes) e avaliar (revisão adversarial, OAB e CNJ, estudar para a OAB) | Caça à citação, Anonimizador, Monte o pedido jurídico, Calculadora de prazos (estudo) |
| Peças cíveis e trabalhistas | `pecas-processuais/` | 12 capítulos: processo civil (mapa das peças, inicial, contestação, réplica, recursos, cumprimento e execução), consumidor (CDC e Juizado), processo do trabalho (reclamação, defesa, recursos, audiência e acordos) e 2ª fase da OAB | Qual é a peça?, Checklist da inicial, Mapa de recursos |

## Biblioteca de peças (`pecas/`)

A página reaproveita `ia/biblioteca/biblioteca.js` com `window.BL_CONFIG` apontando para `dados/pecas/` (modelos) e para `ia/dados/modelos/` (partes e boas práticas). Endereços: `#m=colecao/modelo`, `#c=colecao`, `#g=grupo` e `#q=texto`.

| Grupo | Coleções |
|---|---|
| Processo civil | `civ-iniciais`, `civ-defesa`, `civ-recursos`, `civ-execucao` |
| Consumidor | `consumidor` |
| Processo do trabalho | `trab-iniciais`, `trab-defesa`, `trab-recursos` |
| OAB e estudo | `oab` |
| Escritório | `escritorio` |

Todos os modelos pedem fatos anonimizados, proíbem citações de julgados de memória (marcando `[PESQUISAR PRECEDENTE: tema]`), não calculam valores nem prazos e terminam com a lista do que conferir.

## Estrutura

```
juridico/
├── index.html           # hub: biblioteca em destaque, rotas, livros, mapa, simuladores e glossário
├── hub-art.js           # animação do hub (as fases do processo)
├── lab-kit.js           # utilitários e estilos comuns aos simuladores (MATH.jk)
├── dados/
│   ├── catalog.js       # identidade da área, livros e rotas
│   ├── glossary.js      # glossário (51 verbetes) e títulos dos capítulos
│   └── pecas/           # modelos da biblioteca de peças em JSON (indice.json e coleções)
├── pecas/index.html     # biblioteca de peças
├── teoria/index.html    # índice de toda a teoria (shared/engine/theory-index.js)
├── glossario/index.html
├── ia-juridica/         # book.js, labs.js, content/*.md
└── pecas-processuais/   # book.js, labs.js, content/*.md
```

## Cuidados com o conteúdo

O material é de estudo e não é consultoria jurídica. Artigos de lei, prazos e normas foram revisados em dezembro de 2026; confira sempre a redação vigente no Planalto, os atos dos tribunais e o edital do Exame de Ordem. Os casos, nomes e julgados usados nos simuladores são fictícios.
