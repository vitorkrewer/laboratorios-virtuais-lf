# Por que as técnicas funcionam

Listas de "técnicas avançadas de prompt" circulam aos montes: dê exemplos, peça para pensar passo a passo, use marcações, divida a tarefa. Elas funcionam, mas quem as aplica como receita mágica não sabe quando usar cada uma, nem por que às vezes falham. Este capítulo dá o modelo mental que explica todas: **o prompt é o contexto que condiciona a continuação**.

> [!DICA] **Volta 1 · Entender.** Ao terminar, você vai conseguir:
> - **explicar** por que exemplos, etapas e estrutura mudam a resposta;
> - **diferenciar** o que o prompt muda (o contexto) do que ele não muda (o modelo);
> - **prever** quando uma técnica deve ajudar e quando não deve fazer diferença.

> [!DICA] **De volta à espiral.** No livro [IA no dia a dia](../dia-a-dia/#/teoria/por-dentro), a resposta era gerada token a token, sorteada entre os mais prováveis, e só o que estava na janela de contexto contava. Esse mecanismo é a base de tudo o que vem agora.

> [!INTUIÇÃO] **Pense antes de ler.** Quando você coloca três exemplos no prompt, o modelo "aprende" a tarefa como num treinamento? Guarde para a seção 2.

## 1. O prompt condiciona a continuação

Um modelo de linguagem calcula a probabilidade de cada continuação **dado tudo o que está no contexto**. Mudar o contexto muda essas probabilidades. Cada técnica é um jeito de deixar a continuação certa mais provável:

| Técnica | O que muda no contexto |
|---|---|
| contexto e objetivo | restringe que tipo de texto "faz sentido" aqui |
| exemplos | mostra o padrão exato de entrada e saída |
| passo a passo | coloca etapas intermediárias no texto, que viram apoio para as seguintes |
| estrutura e delimitadores | separa o que é instrução do que é material |
| dividir em etapas | cada chamada resolve um problema menor, com contexto focado |
| buscar documentos | coloca no contexto a informação que o modelo não tinha |

## 2. Contexto não é treinamento

Resposta do "Pense antes de ler": **não**. Os exemplos não mudam o modelo; eles ficam no contexto daquela conversa e influenciam a continuação. Esse fenômeno ganhou o nome de **aprendizado no contexto** (*in-context learning*): o modelo parece aprender a tarefa só de ver exemplos, sem nenhum ajuste nos seus parâmetros. Na próxima conversa, sem os exemplos, tudo volta ao normal.

> [!DEFINIÇÃO] **Aprendizado no contexto** é a capacidade de um modelo de linguagem de executar uma tarefa nova a partir de instruções e exemplos colocados no prompt, sem ser re-treinado.

Consequências práticas:

- o que está no contexto pesa muito, inclusive o que você não queria (um exemplo enviesado, um trecho irrelevante);
- quanto mais clara e próxima do formato desejado a "pista" no contexto, mais fácil a continuação certa;
- o que o modelo não sabe, nenhuma técnica de escrita resolve: é preciso **dar** a informação (capítulo 8).

## 3. Quando a técnica não ajuda

Técnicas não são grátis: gastam tokens, tempo e atenção. Elas tendem a não fazer diferença quando:

- a tarefa já é fácil e frequente nos textos de treino (traduzir uma frase, responder uma capital);
- o problema é **falta de informação**, não de clareza;
- o modelo já faz aquilo sozinho (muitos modelos atuais "pensam em etapas" internamente).

> [!DICA] No simulador [Exemplos](#/lab/fewshot), rode a classificação sem exemplos. Os casos simples acertam; os erros se concentram em ironia e mensagens mistas. É aí que exemplos bem escolhidos ajudam.

> [!DICA] Modelos prontos com estas técnicas (exemplos, etapas com verificação, autocrítica, resposta só com base no texto, JSON e prompt de sistema) estão na [Biblioteca de modelos](../biblioteca/#c=tecnicas), coleção "Técnicas avançadas".

## 4. Modelos diferentes, respostas diferentes

O mesmo prompt pode funcionar ótimo num modelo e mal em outro, ou mudar de comportamento quando o fornecedor lança uma versão nova. Por isso, prompts importantes precisam de **casos de teste** (capítulo 11): você roda de novo e vê se continuam funcionando.

> [!ATENÇÃO] Desconfie de afirmações absolutas como "esta técnica aumenta a precisão em 40%". O ganho depende do modelo, da tarefa e da versão. Meça no seu caso.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Técnicas de prompt funcionam porque:
- re-treinam o modelo a cada uso
+ mudam o contexto, e o contexto muda as probabilidades da continuação
- desbloqueiam funções secretas
- aumentam a velocidade do modelo
> O prompt condiciona a continuação.

? Aprendizado no contexto (in-context learning) é:
+ executar uma tarefa a partir de instruções e exemplos no prompt, sem re-treino
- o treinamento original do modelo
- a memória entre conversas
- um curso sobre IA
> Na conversa seguinte, sem os exemplos, tudo volta ao normal.

? Se o modelo não sabe uma informação, a melhor técnica é:
- escrever o prompt mais longo
- pedir passo a passo
+ fornecer a informação no contexto
- usar mais exemplos
> Técnica de escrita não substitui informação.

? Uma técnica tende a não fazer diferença quando:
- a tarefa é difícil e rara
+ a tarefa já é fácil e frequente para o modelo
- o modelo erra muito
- há ironia no texto
> Técnicas custam tokens e atenção.

? Um prompt que funcionou bem num modelo:
- funciona igual em qualquer outro
+ pode mudar de comportamento em outro modelo ou numa versão nova
- nunca funciona em outro
- deve ser descartado
> Por isso prompts importantes precisam de casos de teste.
```

## 5. Exercícios

**1.** Para cada problema, diga se a solução é "dar informação" ou "melhorar a escrita do prompt": (a) a IA não sabe o regulamento interno da empresa; (b) a IA responde em parágrafos quando você queria tabela; (c) a IA classifica ironia como elogio.

<details>
<summary>Ver solução</summary>

(a) Dar informação (colar ou buscar o regulamento). (b) Escrita: definir o formato. (c) Escrita: exemplos que mostrem ironia classificada corretamente.

</details>

**2.** Explique em duas frases por que três exemplos no prompt não "ensinam" o modelo para sempre.

<details>
<summary>Ver solução</summary>

Os exemplos ficam só no contexto daquela conversa e influenciam aquela continuação; os parâmetros do modelo não mudam. Numa conversa nova, sem os exemplos, o modelo não tem acesso a eles.

</details>

**3.** Um colega diz que "pense passo a passo" sempre melhora tudo. Dê um contra-exemplo.

<details>
<summary>Ver solução</summary>

Perguntas de fato simples, como "qual a capital do Canadá?": as etapas não aumentam o acerto e só tornam a resposta mais longa. Com modelos que já raciocinam internamente, a instrução também pode não acrescentar nada.

</details>
