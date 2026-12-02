# Revisão adversarial: a IA como parte contrária

Uma das melhores formas de usar a IA no Direito é pedir que ela **discorde** de você. Lendo a sua peça como a parte contrária, o juiz ou o examinador da OAB, ela aponta lacunas de prova, contradições e pedidos frágeis. Não é previsão de resultado: é uma lista de perguntas que você precisa responder antes de protocolar.

> [!DICA] **Parte 3 · Avaliar.** Ao terminar, você vai conseguir:
> - **conduzir** uma revisão em três papéis: parte contrária, juízo e revisor de estilo;
> - **transformar** críticas em ajustes concretos;
> - **evitar** que a IA apenas concorde com você.

> [!DICA] **De volta à espiral.** No capítulo 7, você viu a revisão com critérios. Aqui a revisão muda de lado.

> [!INTUIÇÃO] **Pense antes de ler.** Você pergunta "a minha peça está boa?". Qual resposta a IA tende a dar? Guarde para a seção 1.

## 1. Evitar a concordância

Resposta do "Pense antes de ler": tende a dizer que **sim**, com sugestões leves. Modelos de linguagem costumam concordar com quem pergunta. Para obter crítica de verdade, peça um papel adversário e um formato que obrigue a apontar problemas:

- "Você é o advogado da parte contrária. Quais são os **três** pontos mais fracos desta peça e como você os atacaria?"
- "Liste pelo menos cinco problemas. Se não encontrar, explique por que cada seção está sólida."

## 2. Três leituras

| Papel | Pergunta | O que sai |
|---|---|---|
| **parte contrária** | como você atacaria esta peça? | preliminares possíveis, fatos contestáveis, provas que faltam |
| **juízo** | o que falta para deferir cada pedido? | pedidos sem prova, pedidos genéricos, fundamentação insuficiente |
| **revisor de estilo** | o que um leitor cansado pularia? | trechos longos, repetições, fórmulas vazias |

## 3. Roteiro completo

```prompt
Vou colar uma peça (anonimizada). Faça três leituras, em seções separadas:

1. PARTE CONTRÁRIA: aja como o advogado da outra parte. Liste os 5 pontos mais vulneráveis (preliminares, fatos sem prova, contradições, pedidos excessivos) e como você os atacaria.
2. JUÍZO: para cada pedido, diga o que está suficientemente demonstrado e o que falta (prova, fundamento, valor).
3. ESTILO: aponte até 5 trechos para cortar ou simplificar, citando o trecho.

Regras: cite o trecho da peça em cada crítica. Não cite julgados nem súmulas. Não reescreva a peça.
No fim, uma lista de ajustes por prioridade.
```

## 4. De crítica a ajuste

Para cada ponto levantado, decida uma de três coisas:

- **corrigir**: juntar prova, ajustar o pedido, reescrever o trecho;
- **antecipar**: responder ao ataque já na peça, quando fizer sentido;
- **descartar**: a crítica não se aplica ao caso (anote por quê).

> [!ATENÇÃO] A IA não conhece a jurisprudência da sua vara nem o caso inteiro. Use as críticas como hipóteses, não como veredito.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Perguntar "minha peça está boa?" tende a gerar:
- uma crítica dura e completa
+ concordância com sugestões leves
- a nota que o juiz daria
- um erro na ferramenta
> Modelos tendem a concordar.

? Para obter crítica real, o pedido deve:
+ dar um papel adversário e exigir um número mínimo de problemas, com o trecho
- pedir que a IA seja gentil
- pedir uma nota
- colar só o título da peça
> Papel e formato que obrigam a criticar.

? A leitura como "juízo" serve para:
- prever a sentença
+ verificar o que falta para deferir cada pedido
- escolher o juiz
- contar o prazo
> Pedido por pedido.

? Diante de uma crítica levantada pela IA, você pode:
- só aceitar
+ corrigir, antecipar na peça ou descartar com justificativa
- só ignorar
- pedir outra ferramenta
> Decisão sua.

? As críticas da IA devem ser tratadas como:
- veredito final
+ hipóteses a verificar
- jurisprudência
- prova
> Ela não conhece o caso inteiro.
```

## 5. Exercícios

**1.** Escreva o pedido para a IA ler uma petição inicial como o examinador da 2ª fase da OAB.

<details>
<summary>Ver solução</summary>

"Você é examinador da 2ª fase do Exame de Ordem. Avalie a peça abaixo como se usasse um espelho de correção: peça cabível, endereçamento, qualificação, fatos, fundamentos com os dispositivos legais, pedidos, valor da causa, fechamento. Aponte o que faltou e quantos pontos provavelmente perderia em cada item, citando o trecho. Não reescreva a peça."

</details>

**2.** A IA disse que "falta prova do dano". Liste três respostas possíveis.

<details>
<summary>Ver solução</summary>

Juntar documento que prove o dano (notas, laudos, comunicações); pedir a produção da prova (perícia, testemunhas) e justificar; ou, se o dano for presumido no caso, fundamentar por que não depende de prova específica, conferindo a norma e o entendimento aplicável.

</details>
