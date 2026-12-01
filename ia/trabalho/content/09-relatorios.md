# Relatórios e apresentações

Um relatório útil responde a uma pergunta; uma apresentação útil leva a uma decisão. A IA ajuda muito a organizar e a escrever, mas tem um vício perigoso nesses textos: quando falta um número, ela o fornece. Este capítulo mostra como usá-la para a estrutura e a redação, mantendo os números presos à sua base de dados.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **definir** a mensagem principal antes de escrever;
> - **pedir** estruturas de relatório e roteiros de apresentação;
> - **impedir** que números e fontes sejam inventados.

> [!DICA] **De volta à espiral.** No capítulo 6, a regra era "peça a fórmula, não o número". Em relatórios, ela vira: **os números vêm da sua base; a IA escreve em volta deles**.

> [!INTUIÇÃO] **Pense antes de ler.** Você pede "escreva a introdução de um relatório sobre o mercado de cafés especiais no Brasil". O texto vem com "o setor cresceu 18% em 2025". De onde veio esse número? Guarde para a seção 3.

## 1. Primeiro, a mensagem principal

Antes de pedir qualquer texto, responda em uma frase: **o que o leitor precisa saber ou decidir?** A IA pode ajudar a achar essa frase:

```prompt
Estes são os resultados do trimestre (abaixo). Proponha 3 opções de mensagem principal, em uma frase cada, para um relatório à diretoria que precisa decidir se mantém a loja virtual. Para cada opção, diga quais números a sustentam.

"""
[números do trimestre]
"""
```

Com a mensagem escolhida, o resto do relatório se organiza para sustentá-la: **conclusão primeiro, evidências depois, detalhes no anexo**.

## 2. Estrutura e roteiro

```prompt
Monte a estrutura de um relatório de 4 páginas para a diretoria com a mensagem principal: "[frase]". Seções com título, o que cada uma deve mostrar e qual dado da tabela abaixo usar. Não escreva o texto ainda.
```

Para apresentações, peça um **roteiro**: um slide por ideia, com um título que já seja a conclusão ("As vendas online cresceram, mas a margem caiu" em vez de "Vendas online") e a sugestão de gráfico.

| Para mostrar | Gráfico costuma funcionar |
|---|---|
| evolução no tempo | linhas |
| comparação entre categorias | barras |
| parte de um todo, com poucas partes | barras empilhadas ou, com cuidado, pizza |
| relação entre duas medidas | dispersão |

> [!DICA] No simulador [Planilha](#/lab/planilha), os números que sustentariam um relatório vêm da fórmula. Um relatório com "R$ 4.400" no lugar de "R$ 5.135" não erra só na conta: erra na mensagem.

## 3. Números e fontes inventados

Resposta do "Pense antes de ler": **provavelmente de lugar nenhum**. Sem dados fornecidos, a IA completa introduções e contextos com números que "parecem" de relatórios do setor. Às vezes acompanham até o nome de uma instituição. Regras para relatórios:

- **forneça os números** e diga: "use apenas os números abaixo";
- **proíba estatísticas externas** sem fonte: "não inclua dados de mercado que não estejam aqui; se achar que falta contexto, liste o que eu deveria pesquisar";
- para contexto de mercado, use **busca com links** ou fontes oficiais, e abra cada link.

> [!ATENÇÃO] Um número inventado num relatório para a diretoria pode virar decisão. Antes de enviar, faça a "checagem de números": cada número do texto tem de vir da sua base ou de uma fonte que você abriu.

## 4. Sumário executivo

O sumário executivo é o que a diretoria realmente lê. Um bom pedido:

```prompt
Escreva o sumário executivo do relatório abaixo, em até 150 palavras: a mensagem principal na primeira frase, os 3 números que a sustentam, o principal risco e a decisão que pedimos. Use só o conteúdo do relatório.
```

## 5. Do relatório para outros públicos

O mesmo relatório pode virar: um e-mail para a equipe, um post interno, um roteiro de 3 minutos para apresentar. Peça a **adaptação** dizendo o público e o tamanho, e confira se os números continuam os mesmos.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Antes de pedir o texto de um relatório, defina:
+ a mensagem principal: o que o leitor precisa saber ou decidir
- o número de páginas
- a fonte e a cor
- as imagens
> O resto se organiza para sustentá-la.

? Um bom título de slide é:
- "Vendas"
+ "As vendas online cresceram, mas a margem caiu"
- "Slide 4"
- "Dados"
> O título já diz a conclusão.

? Para mostrar a evolução das vendas ao longo de 12 meses, o gráfico mais indicado costuma ser:
+ de linhas
- de pizza
- de dispersão
- uma tabela com 12 colunas
> Linhas mostram tendência no tempo.

? A IA incluiu "o setor cresceu 18%" sem você fornecer dados. Você deve:
- manter, porque parece certo
+ tirar ou buscar a fonte e conferir
- arredondar para 20%
- citar a IA como fonte
> Números sem fonte podem ter sido inventados.

? Ao adaptar o relatório para outro público, confira principalmente:
- o tamanho da fonte
+ se os números continuaram os mesmos
- se há emojis
- o número de parágrafos
> Adaptações podem alterar números.
```

## 6. Exercícios

**1.** Escreva o pedido de roteiro para uma apresentação de 10 minutos sobre os resultados da campanha de Natal, com números que você vai fornecer.

<details>
<summary>Ver solução</summary>

"Monte o roteiro de uma apresentação de 10 minutos para a diretoria sobre a campanha de Natal, com no máximo 7 slides. Cada slide: título que já seja a conclusão, 2 ou 3 pontos e sugestão de gráfico. Use apenas os números abaixo; se faltar algum dado, liste no fim o que preciso buscar."

</details>

**2.** Reescreva o título de slide "Atendimento" como uma conclusão.

<details>
<summary>Ver solução</summary>

Por exemplo: "O tempo de resposta caiu pela metade, mas as reclamações sobre entrega dobraram". O título depende dos seus dados reais.

</details>

**3.** Descreva a "checagem de números" em três passos.

<details>
<summary>Ver solução</summary>

1) Marque todos os números do texto. 2) Para cada um, ache a origem na sua base ou numa fonte aberta por você. 3) Corrija ou remova os que não têm origem.

</details>
