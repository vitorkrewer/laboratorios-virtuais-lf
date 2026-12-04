# Ecossistema de IA e Engenharia de Prompt

Livros interativos sobre como usar assistentes de IA, do uso em casa ao programador, com trilhas, teoria em formato wiki, testes rápidos, simuladores e glossário. Usa o mesmo motor da Matemática e da Física (`shared/engine/`); cada livro é só conteúdo (`book.js`, `labs.js` e capítulos em Markdown).

Os exemplos são neutros quanto ao fornecedor: as técnicas valem para ChatGPT, Claude, Gemini, Copilot e modelos abertos, e as diferenças entre eles aparecem quando importam.

## Livros

| Livro | Pasta | Situação | Simuladores |
|---|---|---|---|
| IA no dia a dia | `dia-a-dia/` | Disponível (14 capítulos, em três voltas: entender, aplicar, analisar e avaliar) | Monte um prompt (blocos e análise de um pedido seu), Conversa em rodadas, Caça às invenções, Próxima palavra e temperatura, Tokens e memória da conversa, O que não colar (dados pessoais e instrução escondida) |
| Prompts para o trabalho | `trabalho/` | Disponível (16 capítulos, em três voltas: escrever e resumir, aplicar, analisar e avaliar, e capítulos por área: saúde e psicologia) | E-mail (formalidade, firmeza, pedido no começo), Resumo de reunião (quatro públicos, origem de cada item, item inventado), Pergunte ao documento (sem, com e com trecho), Planilha (fórmula × conta de cabeça, limpeza de dados), Modelo de prompt com variáveis, Pode colar? (informação × ferramenta) |
| Técnicas avançadas | `avancado/` | Disponível (14 capítulos, em três voltas: técnicas, aplicar, aprofundar) | Few-shot (exemplos e viés de maioria), Passo a passo (direto, em etapas, com verificação), Cadeia de prompts (erro propagado e conferência), Votação (maioria entre respostas), Busca em documentos (palavra-chave × significado, top-k, resposta ancorada), Injeção de prompt (defesas de texto × de estrutura) |
| Prompts para programadores | `programadores/` | Disponível (16 capítulos, em três voltas: a API por dentro, construir, produção; inclui vibe coding com método e uma biblioteca de prompts para código) | Requisição (mensagens, histórico, sistema, temperatura, limite de saída), JSON (parse, esquema, conferência, nova tentativa), Ferramentas (pedido, execução, erros, confirmação), Agente (laço, testes, limites, pedido de ajuda), Custo (tokens, cache, lote, latência), Segurança (falhas de um app e ataques), Pedido de código (montar parte por parte e analisar um pedido seu) |

O mapa de pré-requisitos do hub (`index.html`) liga os livros entre si e, pelo campo `ext` do catálogo, a ferramentas e outros laboratórios do repositório (como o Gerador de Prompts Didáticos, o `nlp-textlab` e o `graph-rag-lab`).

## Oficina de Prompts

Ferramentas para montar prompts do zero ao avançado, todas com o prompt **anotado** (cada parte marcada, com o motivo e o capítulo onde a técnica é ensinada) e botão de copiar. Nada do que a pessoa digita sai do navegador; o formulário fica salvo no `localStorage`.

| Ferramenta | Pasta | Para quem | O que faz |
|---|---|---|---|
| Página da Oficina | `oficina/` | todos | apresenta as ferramentas, um caminho do zero ao avançado e as partes de um prompt |
| Construtor passo a passo | `construtor/` | quem nunca usou IA | 6 etapas (o que quer, detalhes, para quem, formato, boas práticas, pronto) e 11 tipos de pedido |
| Biblioteca de modelos | `biblioteca/` | todos os níveis | busca e filtros por grupo, coleção e nível; abre cada modelo como formulário, com o guia do modelo (quando usar, como adaptar, erros comuns) (endereço `#m=colecao/modelo`, filtros `#g=grupo` e `#c=colecao`) |
| Gerador de prompts didáticos | `gerador/` | professores e estudantes | os 6 modelos acadêmicos, com escolha por cartões; incorporado a partir do antigo `build-prompter-writer/` (que hoje só redireciona), idealizado por Vitor Krewer, CC BY-NC 4.0 |
| Guia de ferramentas de IA | `ferramentas/` | todos | Claude Desktop, NotebookLM, Gemini, Cursor e Antigravity: recursos, primeiros passos, boas práticas, cuidados, regras para agentes, os prompts da coleção de cada ferramenta (endereço `#id`) e roteiros por público: concursos, advocacia, professores, saúde e psicologia (endereço `#p=id`) |
| 1001 prompts prontos | `1001/` | todos | 1001 prompts curtos em 20 seções, com busca, favoritos (`localStorage`), cópia e formulário que transforma cada `[trecho]` em campo (endereços `#s=secao`, `#fav`, `#q=texto`, `#p=id`); dados em `dados/1001/prompts.json` (`secoes` e `prompts: [{ id, s, t, p }]`) |
| Como usar prompts | `como-usar/` | todos | guia em 9 etapas: escolher, preencher, enviar, conferir (checklist), pedir ajustes (16 pedidos para copiar), proteger dados, guardar, prompts de imagem e erros comuns, com links para a teoria |
| Índice da teoria | `teoria/` | todos | os capítulos de todos os livros por volta, com busca, progresso e filtro por livro (endereço `#b=livro`); linkado no menu do hub e das páginas da Oficina |

O código comum fica em `oficina/kit.js` (leitura dos modelos, formulário, composição, visão anotada, análise do que falta, cópia, download) e `oficina/oficina.css`.

### Modelos em JSON (`dados/modelos/`)

| Arquivo | Conteúdo |
|---|---|
| `indice.json` | níveis, grupos e lista de coleções da Biblioteca (a ordem aqui é a ordem na tela; cada coleção indica seu `grupo` e, se houver, o `guia` ou roteiro de ferramentas ligado a ela) |
| Vida pessoal: `casa`, `familia`, `dinheiro`, `saude`, `cidadania`, `primeiros`, `viagens`, `compras`, `cozinha`, `bem-estar` · Estudo e ensino: `estudos`, `concursos`, `idiomas`, `aulas`, `professores`, `pesquisa`, `didaticos`, `aprender` · Trabalho e negócios: `trabalho`, `escrita`, `advocacia`, `negocios`, `carreira`, `decisoes`, `criar`, `dados`, `marketing`, `empreender` · Produtividade e pesquisa: `produtividade`, `comunicacao`, `reunioes`, `planilhas`, `pesquisa-web`, `automacao` · Imagens e conteúdo: `imagens`, `redes`, `video-audio` · Marketing, publicidade e produto: `mkt-digital`, `trafego`, `publicidade`, `crm-email`, `produto` · Saúde e psicologia: `saude-pro`, `psicologia` · Técnicas e código: `tecnicas`, `codigo` · Ferramentas de IA: `claude-desktop`, `notebooklm`, `gemini`, `cursor`, `antigravity` | as 51 coleções (`.json`), com 460 modelos no total |
| `ferramentas.json` | os guias das ferramentas (o `id` de cada uma é também o id da sua coleção), a tabela "qual usar", as regras para agentes e os roteiros por público (`publicos`, endereço `#p=id`), cujos passos apontam modelos como `colecao/modelo` |
| `guias.json` | guia didático dos modelos que não o trazem no próprio arquivo, com a chave `colecao/id`: `{ "quando", "adaptar": [...], "erros": [...] }`. Um modelo pode trazer o mesmo objeto no campo `guia`; a Biblioteca mostra o que houver (o do modelo tem prioridade) |
| `construtor.json` | etapas, 11 objetivos, campos e blocos comuns e dicas finais do Construtor |
| `partes.json` | as partes de um prompt (rótulo, cor, ícone, para que serve, link para estudar) e os marcadores que não contam como "falta preencher" ([VERIFICAR], [INSERIR]...) |
| `praticas.json` | boas práticas que a pessoa liga e desliga (perguntar antes, trabalhar por etapas, não inventar, texto de base, revisar) |

**Para acrescentar um modelo**, inclua um objeto em `modelos` de uma coleção:

```json
{
  "id": "convite-festa", "titulo": "Convite de festa", "resumo": "Texto curto com data, local e confirmação",
  "nivel": "iniciante", "tags": ["festa", "convite"], "formato": "texto",
  "campos": [
    { "id": "evento", "rotulo": "Que festa", "tipo": "texto", "placeholder": "Ex.: aniversário de 7 anos", "obrigatorio": true },
    { "id": "tom", "rotulo": "Tom", "tipo": "seg", "padrao": "alegre",
      "opcoes": [{ "id": "alegre", "rotulo": "alegre", "valor": "Use tom alegre." }, { "id": "formal", "rotulo": "formal", "valor": "Use tom formal." }] }
  ],
  "blocos": [
    { "parte": "tarefa", "texto": "Escreva um convite para {{evento}}." },
    { "parte": "tom", "texto": "{{tom}}" }
  ],
  "exemplo": { "evento": "aniversário de 7 anos do Pedro" },
  "estude": { "href": "../dia-a-dia/#/teoria/formato", "titulo": "Formato, tamanho e tom" },
  "dica": "Peça versões mais curtas na mesma conversa, se precisar.",
  "guia": { "quando": "Para convites de festas e encontros.", "adaptar": ["Diga o tom e o público."], "erros": ["Esquecer data, hora e local."] }
}
```

- **Tipos de campo:** `texto`, `area` (com `linhas`), `select`, `seg` (botões) e `checks` (várias opções). Opções podem ser texto simples ou `{ id, rotulo, valor }`, em que `valor` é o texto que entra no prompt.
- **Texto dos blocos:** `{{campo}}` insere o valor (vazio vira `[Rótulo]`, destacado como pendente); `{{campo|lista}}` ou `|lista2` transforma linhas ou opções marcadas em tópicos; `{{campo|virgula}}` junta com vírgulas e "e"; `{{campo|rotulo}}` usa o rótulo da opção. Trechos condicionais: `{{#campo}}...{{/campo}}` (só se preenchido), `{{^campo}}...{{/campo}}` (só se vazio) e `{{#campo=opcao}}...{{/campo=opcao}}`. Um bloco inteiro pode ter `"se"` ou `"senao"` com a mesma condição.
- **Partes:** `parte` é uma das chaves de `partes.json` (papel, contexto, tarefa, publico, objetivos, conteudo, exemplos, estrutura, tom, formato, fontes, material, processo, restricoes, verificacao, seguranca). `formato` do modelo: `texto` (parágrafos) ou `secoes` (cada bloco com título `##`, como no Gerador).
- **Opcionais:** `guia` (quando usar, como adaptar, erros comuns; ou em `guias.json`), `grupos` (seções do formulário), `padroes` (valores iniciais), `obrigatorios`, `aviso`, `descricao`, `icone`, `cor` e `praticas` (por prática: `false` esconde, `"sempre"` obriga, texto ou `{ "titulo", "texto" }` troca o bloco). Na coleção: `campos` compartilhados por id, `praticas` (quais aparecem), `praticasPadrao`, `praticasModelo` e `aviso` (mostrado na coleção e em todos os seus modelos).
- **Nova coleção:** crie o arquivo e acrescente `{ "id": "...", "arquivo": "....json", "grupo": "..." }` em `indice.json` e o id na lista do grupo. Os arquivos são lidos por `fetch`, então a página precisa estar num servidor (o site publicado ou um servidor local); aberta direto do disco, mostra um aviso.

## Estrutura

```
ia/
├── index.html            # hub: rotas, livros, mapa de pré-requisitos
├── hub-art.js            # animação do hub (tokens, rede e próxima palavra)
├── dados/
│   ├── catalog.js        # MATH.area (com terms: true), catálogo de livros e rotas do hub
│   ├── glossary.js       # verbetes do glossário de IA
│   └── modelos/          # modelos da Oficina de Prompts em JSON (coleções, construtor, partes, práticas)
├── glossario/index.html  # página do glossário (modo de termos: teste e folha sem símbolos)
├── teoria/index.html     # índice de toda a teoria (shared/engine/theory-index.js)
├── oficina/              # Oficina de Prompts: página, kit.js e oficina.css compartilhados
├── construtor/           # Construtor passo a passo
├── biblioteca/           # Biblioteca de modelos
├── 1001/                 # 1001 prompts prontos (index.html e mil.js)
├── como-usar/            # guia: como usar prompts, passo a passo
├── gerador/              # Gerador de Prompts Didáticos (index.html, gerador.js)
├── ferramentas/          # Guia de ferramentas de IA (index.html, ferramentas.js)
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
    ├── labs.js           # requisição, JSON, ferramentas, agente, custo, segurança, pedido de código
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
- **Pedido de código:** no modo montar, o pedido é escrito com as partes ligadas e o que tende a acontecer sem cada parte é roteirizado; o risco de retrabalho soma pesos das partes ausentes (2 ou 3). No modo analisar, o texto colado é verificado por expressões típicas de cada parte (tecnologia, arquivos, regras, evidência, restrições, testes, plano, segurança): é uma estimativa.

## Markdown: cartões de prompt

Além do formato dos outros livros (callouts, quiz, KaTeX), os capítulos usam blocos de código com quatro linguagens especiais, renderizados pelo motor como cartões:

- ` ```prompt `: prompt para copiar (com botão Copiar);
- ` ```bom ` e ` ```ruim `: prompt melhor e prompt fraco;
- ` ```resposta `: resposta de exemplo da IA.

Valores em reais devem ter espaço depois do cifrão (`R$ 50`) fora dos blocos de código, para não serem lidos como fórmula.
