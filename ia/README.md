# Ecossistema de IA e Engenharia de Prompt

Livros interativos sobre como usar assistentes de IA, do uso em casa ao programador, com trilhas, teoria em formato wiki, testes rápidos, simuladores e glossário. Usa o mesmo motor da Matemática e da Física (`shared/engine/`); cada livro é só conteúdo (`book.js`, `labs.js` e capítulos em Markdown).

Os exemplos são neutros quanto ao fornecedor: as técnicas valem para ChatGPT, Claude, Gemini, Copilot e modelos abertos, e as diferenças entre eles aparecem quando importam.

## Livros

| Livro | Pasta | Situação | Simuladores |
|---|---|---|---|
| IA no dia a dia | `dia-a-dia/` | Disponível (14 capítulos, em três voltas: entender, aplicar, analisar e avaliar) | Monte um prompt (blocos e análise de um pedido seu), Conversa em rodadas, Caça às invenções, Próxima palavra e temperatura, Tokens e memória da conversa, O que não colar (dados pessoais e instrução escondida) |
| Prompts para o trabalho | `trabalho/` | Disponível (14 capítulos, em três voltas: escrever e resumir, aplicar, analisar e avaliar) | E-mail (formalidade, firmeza, pedido no começo), Resumo de reunião (quatro públicos, origem de cada item, item inventado), Pergunte ao documento (sem, com e com trecho), Planilha (fórmula × conta de cabeça, limpeza de dados), Modelo de prompt com variáveis, Pode colar? (informação × ferramenta) |
| Técnicas avançadas | `avancado/` | Disponível (14 capítulos, em três voltas: técnicas, aplicar, aprofundar) | Few-shot (exemplos e viés de maioria), Passo a passo (direto, em etapas, com verificação), Cadeia de prompts (erro propagado e conferência), Votação (maioria entre respostas), Busca em documentos (palavra-chave × significado, top-k, resposta ancorada), Injeção de prompt (defesas de texto × de estrutura) |
| Prompts para programadores | `programadores/` | Disponível (14 capítulos, em três voltas: a API por dentro, construir, produção) | Requisição (mensagens, histórico, sistema, temperatura, limite de saída), JSON (parse, esquema, conferência, nova tentativa), Ferramentas (pedido, execução, erros, confirmação), Agente (laço, testes, limites, pedido de ajuda), Custo (tokens, cache, lote, latência), Segurança (falhas de um app e ataques) |

O mapa de pré-requisitos do hub (`index.html`) liga os livros entre si e, pelo campo `ext` do catálogo, a outros laboratórios do repositório (como o `build-prompter-writer`, o `nlp-textlab` e o `graph-rag-lab`).

## Estrutura

```
ia/
├── index.html            # hub: rotas, livros, mapa de pré-requisitos
├── hub-art.js            # animação do hub (tokens, rede e próxima palavra)
├── dados/
│   ├── catalog.js        # MATH.area (com terms: true), catálogo de livros e rotas do hub
│   └── glossary.js       # verbetes do glossário de IA
├── glossario/index.html  # página do glossário (modo de termos: teste e folha sem símbolos)
├── dia-a-dia/
│   ├── index.html        # casca mínima (carrega o motor e os dados)
│   ├── book.js           # três voltas (Bloom e currículo em espiral), diagnóstico de concepções
│   ├── labs.js           # anatomia do prompt, conversa, invenções, temperatura, tokens, privacidade
│   └── content/*.md
├── trabalho/
│   ├── index.html
│   ├── book.js
│   ├── labs.js           # e-mail, resumo, documento, planilha, modelo, pode colar?
│   └── content/*.md
├── avancado/
│   ├── index.html
│   ├── book.js
│   ├── labs.js           # few-shot, raciocínio, cadeia, votação, busca em documentos, injeção
│   └── content/*.md
└── programadores/
    ├── index.html
    ├── book.js
    ├── labs.js           # requisição, JSON, ferramentas, agente, custo, segurança
    └── content/*.md
```

## Simuladores e precisão

- **Nenhum modelo é chamado.** Tudo roda no navegador: nenhum texto sai do computador de quem usa, e não há conta nem chave de API.
- **Respostas roteirizadas:** as respostas de "Monte um prompt", "Conversa" e "O que não colar" são compostas a partir de trechos escritos à mão, para mostrar lado a lado o efeito de cada parte do pedido. Elas ilustram tendências reais dos modelos, mas não reproduzem um modelo específico.
- **Análise de um pedido seu:** procura palavras típicas de cada parte (tarefa, contexto, objetivo, formato, tamanho, tom, limites, exemplo). É uma estimativa por palavras-chave.
- **Próxima palavra:** tabelas de probabilidade escritas à mão; a temperatura é aplicada como $p_i^{1/T}$ normalizado (temperatura zero escolhe o favorito).
- **Tokens:** tokenizador didático (palavras comuns valem 1 token; as demais são quebradas em sufixos e pedaços de até 4 letras; números em grupos de 3 dígitos; emojis valem 2). Imita o comportamento dos tokenizadores reais, mas cada modelo tem o seu.
- **Janela de contexto:** escala de brinquedo (40 a 320 tokens); janelas reais vão de dezenas de milhares a mais de um milhão de tokens.
- **Planilha (livro do trabalho):** os resultados das fórmulas são calculados de verdade sobre a tabela fictícia; a "conta de cabeça" traz erros escolhidos para ilustrar falhas típicas (linha esquecida, critério de data, limite inclusivo). As fórmulas usam os nomes do Excel em português e ponto e vírgula.
- **Modelo de prompt:** a verificação procura padrões (tarefa na primeira linha, delimitadores em volta de variáveis de texto longo, formato, limites, nomes de variáveis, dados pessoais fixos). É uma lista de lembretes, não uma garantia.
- **Few-shot (técnicas avançadas):** o resultado de cada caso é roteirizado: um caso difícil passa a acertar quando o exemplo que ensina aquele padrão está no prompt, e os casos ambíguos viram para o rótulo da maioria quando há 3 ou mais exemplos e ao menos 67% deles têm o mesmo rótulo. Ilustra o viés de rótulo documentado em pesquisas, não um modelo real.
- **Votação:** a probabilidade de a maioria acertar é calculada exatamente pela distribuição binomial (respostas independentes, mesma chance de acerto); o sorteio de exemplo usa números pseudoaleatórios do navegador.
- **Busca em documentos:** a busca por palavra-chave é real (radicais das 5 primeiras letras, sem palavras vazias) sobre 10 trechos de um manual fictício; a busca "por significado" usa sinônimos escritos à mão no lugar de embeddings.
- **Injeção de prompt:** o resultado de cada combinação de defesa e ataque é roteirizado a partir do que a literatura de segurança relata (avisos no prompt barram ataques simples; menor privilégio e confirmação humana limitam o dano), não é medido num modelo.
- **Requisição (programadores):** o corpo da requisição é montado de verdade num formato genérico (os nomes dos campos variam entre fornecedores); os tokens são estimados em cerca de 4 caracteres por token, e o corte pelo limite de saída usa essa estimativa. As respostas são roteirizadas por combinação de prompt de sistema e histórico.
- **JSON:** `JSON.parse`, a checagem do esquema (obrigatórios, tipos, formato da data, campos extras) e a conferência do valor com o texto rodam de verdade sobre saídas escritas para ilustrar falhas comuns; na nova tentativa, a segunda resposta é a correta.
- **Ferramentas:** as funções rodam de verdade sobre uma base fictícia (datas em dias úteis a partir de 08/12/2026); as decisões do modelo (qual ferramenta, quais argumentos) são roteirizadas.
- **Agente:** os passos são roteirizados; os tokens processados supõem 3.000 tokens iniciais e 600 a mais por passo, somados a cada chamada.
- **Custo:** as contas são reais; preços e cotação são exemplos editáveis. Suposições: cache cobra o prefixo (sistema + documentos) a 10% a partir do 2º turno; lote com 50% de desconto; latência de 0,6 s mais 60 tokens por segundo.
- **Segurança:** o código é um esboço em JavaScript; o resultado de cada ataque depende das correções ligadas e é roteirizado.

## Markdown: cartões de prompt

Além do formato dos outros livros (callouts, quiz, KaTeX), os capítulos usam blocos de código com quatro linguagens especiais, renderizados pelo motor como cartões:

- ` ```prompt `: prompt para copiar (com botão Copiar);
- ` ```bom ` e ` ```ruim `: prompt melhor e prompt fraco;
- ` ```resposta `: resposta de exemplo da IA.

Valores em reais devem ter espaço depois do cifrão (`R$ 50`) fora dos blocos de código, para não serem lidos como fórmula.
