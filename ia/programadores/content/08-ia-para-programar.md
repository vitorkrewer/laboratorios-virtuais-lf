# IA para programar

Assistentes de código vão do autocompletar no editor a agentes que leem o repositório, editam vários arquivos e rodam testes. Todos têm a mesma limitação de fundo: **só sabem do seu projeto o que está no contexto**. Programar bem com IA é, em boa parte, decidir o que entra nesse contexto e como pedir mudanças que você consiga verificar.

> [!DICA] **Volta 2 · Construir.** Ao terminar, você vai conseguir:
> - **escrever** pedidos de código com escopo, interface, restrições e critério de pronto;
> - **manter** um arquivo de regras do projeto para a IA;
> - **reconhecer** os erros típicos do código gerado.

> [!DICA] **De volta à espiral.** Os três ingredientes do [primeiro bom pedido](../dia-a-dia/#/teoria/primeiro-pedido) (tarefa, contexto, formato) continuam valendo; no código, o "formato" inclui testes e o "contexto" inclui o repositório.

> [!INTUIÇÃO] **Pense antes de ler.** Você pede "adicione paginação na listagem de pedidos" e recebe 300 linhas mudando 6 arquivos. O pedido foi bom? Guarde para a seção 2.

## 1. O que o assistente sabe (e o que não sabe)

- **Sabe**: linguagens e bibliotecas populares, padrões comuns, o que está nos arquivos abertos ou lidos.
- **Não sabe**: as convenções da sua equipe, por que aquele código estranho existe, a versão das suas dependências, o que mudou numa biblioteca depois do corte de treinamento dele.
- **Consequência**: código plausível que usa funções inexistentes, parâmetros de versões antigas ou padrões que o projeto evita.

Remédios: abra ou indique os arquivos relevantes; cole a documentação da versão que você usa; peça para ele **ler antes de escrever**.

## 2. Pedidos pequenos e verificáveis

Resposta do "Pense antes de ler": **não**. O pedido era vago e grande, e o resultado é difícil de revisar. Prefira:

```bom
Na função listar_pedidos (src/pedidos/servico.py), adicione paginação por cursor: parâmetros cursor (opcional) e limite (padrão 20, máximo 100). Mantenha a assinatura atual compatível. Não mude o modelo do banco. Escreva primeiro os testes em tests/test_pedidos.py cobrindo: primeira página, página seguinte, limite acima de 100 e lista vazia. Depois implemente até passarem. Mostre o plano antes de editar.
```

Os elementos: **onde** (arquivo e função), **o quê** (comportamento), **restrições** (o que não mudar), **critério de pronto** (testes) e **ritmo** (plano primeiro). Uma mudança que você revisa em 10 minutos vale mais do que três que você aceita sem ler.

## 3. Regras do projeto num arquivo

Muitas ferramentas leem um arquivo de instruções na raiz do repositório (o nome varia; `AGENTS.md` é uma convenção adotada por várias). Ele funciona como o prompt de sistema do projeto:

```prompt
# Projeto
API de pedidos em Python 3.12 com FastAPI e PostgreSQL.

# Comandos
- testes: pytest -q
- formatação: ruff format . && ruff check --fix .

# Convenções
- Funções de serviço em src/<módulo>/servico.py; nada de SQL nas rotas.
- Datas sempre com fuso (datetime com tzinfo); dinheiro em centavos (int).
- Mensagens de erro para o usuário em português.

# Limites
- Não adicione dependências sem pedir.
- Não altere migrações já aplicadas; crie uma nova.
- Nunca coloque segredos no código; use variáveis de ambiente.
```

Mantenha curto, concreto e atualizado. Cada regra deve corrigir um erro que a IA (ou um colega novo) cometeria.

## 4. Erros típicos do código gerado

| Erro | Como pegar |
|---|---|
| função ou parâmetro inexistente | rodar, tipar, testar; desconfiar de nomes "bonitos demais" |
| dependência desnecessária ou inventada | conferir no registro de pacotes antes de instalar |
| caso de borda ignorado (vazio, nulo, fuso, arredondamento) | testes com casos de borda pedidos explicitamente |
| falha de segurança (SQL montado com texto, segredo no código, entrada sem validação) | revisão com lista de verificação (capítulo 9) |
| mudança além do pedido | ler o diff inteiro; pedir escopo mínimo |
| teste que não testa (sempre passa) | quebrar o código de propósito e ver o teste falhar |

> [!ATENÇÃO] Não cole segredos, dados de clientes ou código que a política da empresa proíbe em ferramentas não aprovadas. É o mesmo cuidado do [livro de trabalho](../trabalho/#/teoria/dados-empresa), agora com credenciais e bancos de dados.

> [!DICA] No simulador [Agente](#/lab/agente), o desenho do agente (rodar testes, pedir ajuda, confirmar comandos) é o mesmo que você quer de um assistente de código no terminal.

> [!DICA] No simulador [Pedido de código](#/lab/pedido), monte um pedido parte por parte e veja o que a IA tende a fazer quando falta cada uma; no modo "analisar", cole um pedido seu. Prompts prontos para cada situação estão na [biblioteca de prompts para código](#/teoria/biblioteca-codigo), e o roteiro para quem constrói sem programar, em [vibe coding com método](#/teoria/vibe-coding).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Por que um assistente de código usa às vezes funções de versões antigas de uma biblioteca?
- por preguiça
+ porque só conhece o que estava no treinamento e no contexto
- porque a biblioteca está quebrada
- porque a temperatura está baixa
> Forneça a documentação da versão que você usa.

? Qual elemento torna um pedido de código verificável?
- pedir "faça o melhor possível"
+ um critério de pronto, como testes que precisam passar
- pedir muitas mudanças de uma vez
- não mencionar arquivos
> Sem critério, você só pode confiar.

? Um arquivo de regras do projeto (como AGENTS.md) deve conter:
+ comandos, convenções e limites concretos
- a história da empresa
- senhas de acesso ao banco
- todo o código-fonte
> Curto, concreto e útil.

? Como saber se um teste gerado realmente testa algo?
- ver se ele passa
+ quebrar o código de propósito e ver o teste falhar
- contar as linhas
- perguntar ao assistente
> Teste que nunca falha não protege.

? O assistente sugere instalar um pacote que você não conhece. O que fazer?
- instalar logo
+ conferir se o pacote existe, quem mantém e se é mesmo necessário
- ignorar sempre qualquer dependência
- renomear o pacote
> Modelos podem citar pacotes inexistentes ou maliciosos.
```

## 5. Exercícios

**1.** Reescreva o pedido "melhora o desempenho dessa função" de forma verificável.

<details>
<summary>Ver solução</summary>

"A função calcular_relatorio (src/relatorios.py) leva 8 s com 50 mil pedidos. Meça com o script bench/relatorio.py, identifique o gargalo e proponha a mudança antes de editar. Restrições: mesmo resultado (os testes atuais devem passar) e sem novas dependências. Pronto quando o benchmark ficar abaixo de 2 s."

</details>

**2.** Escreva três regras para o arquivo de instruções de um projeto front-end.

<details>
<summary>Ver solução</summary>

Por exemplo: "Componentes em src/components, um por arquivo, com testes ao lado"; "Use os tokens de cor e espaçamento de src/theme; não escreva cores em hexadecimal"; "Textos visíveis passam pelo sistema de tradução (t('chave')); nada de texto fixo".

</details>

**3.** O assistente entregou um diff com a correção pedida e uma "refatoração" em outros 4 arquivos. O que fazer?

<details>
<summary>Ver solução</summary>

Separar: aceitar só a correção (ou pedir que a refaça com escopo mínimo) e avaliar a refatoração como uma mudança à parte, com revisão e testes próprios. Adicionar ao arquivo de regras: "faça só o que foi pedido; sugira melhorias à parte".

</details>
