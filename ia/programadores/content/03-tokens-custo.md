# Tokens, parâmetros e custo

Tudo na API é medido em tokens: o tamanho máximo da conversa, o limite da resposta, o preço e boa parte do tempo de espera. Entender essa conta evita duas surpresas comuns: a resposta cortada no meio e a fatura do fim do mês.

> [!DICA] **Volta 1 · A API por dentro.** Ao terminar, você vai conseguir:
> - **escolher** temperatura, limite de saída e sequências de parada;
> - **calcular** o custo de uma aplicação a partir de tokens e preços;
> - **reduzir** custo e espera com cache, lote e prompts mais enxutos.

> [!DICA] **De volta à espiral.** No livro do dia a dia, você brincou com [tokens e temperatura](../dia-a-dia/#/teoria/por-dentro). Aqui eles viram parâmetros e linhas de orçamento.

> [!INTUIÇÃO] **Pense antes de ler.** Numa conversa de 10 turnos com 3.000 tokens de documentos em cada chamada, o que pesa mais na conta: os documentos ou as respostas do modelo? Guarde para a seção 3.

## 1. Parâmetros que você vai usar

| Parâmetro | O que faz | Valor típico |
|---|---|---|
| temperatura | espalha (alta) ou concentra (baixa) as chances do sorteio do próximo token | 0 a 0,3 para extração e classificação; 0,7 a 1 para textos variados |
| limite de saída (*max tokens*) | corta a resposta ao atingir N tokens | folga de 30% a 50% sobre o tamanho esperado |
| sequência de parada (*stop*) | para quando o texto gerado contém uma marca | fim de um bloco, um marcador seu |
| *top-p* | sorteia só entre os tokens que somam p de probabilidade | em geral, mexa na temperatura **ou** no top-p, não nos dois |

> [!ATENÇÃO] Temperatura 0 **não** garante a mesma resposta sempre: diferenças de infraestrutura podem mudar o resultado. E alguns modelos de raciocínio não aceitam ajustar a temperatura. Se o seu sistema precisa de saídas reprodutíveis, guarde as respostas e teste com tolerância.

> [!DEFINIÇÃO] **Janela de contexto**: o máximo de tokens que cabem numa chamada, **entrada e saída somadas**. Se o histórico crescer demais, a chamada falha ou o seu código precisa cortar.

## 2. Quanto custa uma chamada

Os fornecedores cobram por milhão de tokens, com preço diferente para entrada e para saída (a saída costuma ser várias vezes mais cara):

$$\text{custo} = \frac{t_{\text{entrada}} \cdot p_{\text{entrada}} + t_{\text{saída}} \cdot p_{\text{saída}}}{10^6}$$

> [!EXEMPLO] Com preços de exemplo de US$ 1 por milhão na entrada e US$ 5 na saída, uma chamada com 5.000 tokens de entrada e 300 de saída custa (5.000 × 1 + 300 × 5) / 1.000.000 = US$ 0,0065. Parece nada; com 60 mil chamadas por mês, são US$ 390.

Português costuma gastar mais tokens por palavra do que inglês, e números longos, códigos e JSON também. Meça com o contador do seu fornecedor em vez de estimar.

## 3. Onde o dinheiro vai

Resposta do "Pense antes de ler": em aplicações com documentos e histórico, quase sempre **a entrada**. Cada turno reenvia sistema, documentos e conversa. No simulador [Custo](#/lab/custo), com 4 turnos, 1.500 tokens de sistema e 3.000 de documentos, a entrada responde por cerca de 80% da conta, mesmo com a saída custando 5 vezes mais por token.

Alavancas, da mais simples para a mais trabalhosa:

1. **Cortar o que não ajuda**: instruções repetidas, exemplos que não mudam o resultado, documentos inteiros quando 3 trechos bastam.
2. **Cache de prompt**: muitos fornecedores cobram bem menos (descontos de 50% a 90% são comuns) pela parte inicial da entrada que se repete entre chamadas. Para aproveitar, coloque o que é fixo **no começo** (sistema, documentos estáveis) e o que muda no fim.
3. **Lote** (*batch*): tarefas que podem esperar horas (classificar 100 mil registros) costumam ter desconto em torno de 50%.
4. **Modelo menor** para tarefas simples (capítulo 13).
5. **Limitar a saída** e pedir formatos enxutos.

## 4. Tempo de espera

A espera tem duas partes: o tempo até o **primeiro token** (cresce com o tamanho da entrada e com a fila do fornecedor) e o tempo para gerar a saída (proporcional ao número de tokens gerados). Saídas longas são lentas. Para o usuário, **streaming** (mostrar o texto conforme chega) muda muito a percepção (capítulo 12).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Para extrair dados de notas fiscais, a temperatura mais adequada é:
+ baixa, perto de 0
- 1,5, para criatividade
- tanto faz
- a máxima permitida
> Extração quer a resposta mais provável, não variedade.

? A janela de contexto limita:
- só a entrada
- só a saída
+ a entrada e a saída somadas
- o número de usuários
> Tudo precisa caber na mesma janela.

? Para aproveitar o cache de prompt, o que é fixo deve ficar:
+ no começo da entrada
- no fim da entrada
- espalhado
- numa chamada separada
> O cache aproveita prefixos repetidos.

? Classificar 200 mil e-mails antigos até amanhã é um bom caso para:
- streaming
+ processamento em lote
- temperatura alta
- reenviar o histórico
> Lote costuma ter desconto e aceita esperar.

? Temperatura 0 garante respostas idênticas?
- sim, sempre
+ não: diferenças de infraestrutura podem mudar o resultado
- só em inglês
- só com limite de saída
> Teste com tolerância e guarde as respostas quando precisar reproduzir.
```

## 5. Exercícios

**1.** Calcule o custo mensal: 1.000 chamadas por dia, 2.000 tokens de entrada e 500 de saída cada, preços de exemplo US$ 1 e US$ 5 por milhão, 30 dias.

<details>
<summary>Ver solução</summary>

Por chamada: (2.000 × 1 + 500 × 5) / 10⁶ = US$ 0,0045. Por mês: 0,0045 × 1.000 × 30 = US$ 135.

</details>

**2.** O prompt de sistema tem 4.000 tokens e muda a cada chamada porque começa com a data e a hora atuais. Como aproveitar o cache?

<details>
<summary>Ver solução</summary>

Mover a parte variável (data, hora, nome do usuário) para o fim do sistema ou para a mensagem do usuário, deixando os 4.000 tokens fixos como prefixo idêntico em todas as chamadas.

</details>

**3.** Respostas de um resumidor estão sendo cortadas. Que dois ajustes você faz?

<details>
<summary>Ver solução</summary>

Aumentar o limite de saída com folga e pedir explicitamente o tamanho desejado ("até 150 palavras", "5 tópicos"). E tratar no código o motivo de parada "limite", para não mostrar resumos incompletos.

</details>
