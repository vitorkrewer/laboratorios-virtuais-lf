# Raciocínio passo a passo

"Um bastão e uma bola custam R$ 1,10 juntos; o bastão custa R$ 1,00 a mais que a bola. Quanto custa a bola?" A resposta que salta à mente, R$ 0,10, está errada. Modelos de linguagem caem na mesma armadilha quando respondem de primeira. Escrever as etapas antes da resposta, técnica conhecida como **cadeia de raciocínio**, foi uma das descobertas mais úteis da engenharia de prompt.

> [!DICA] **Volta 1 · Entender e aplicar.** Ao terminar, você vai conseguir:
> - **explicar** por que escrever etapas melhora problemas de várias partes;
> - **pedir** raciocínio com verificação por outro caminho;
> - **decidir** quando o passo a passo não vale o custo, inclusive com modelos de raciocínio.

> [!DICA] **De volta à espiral.** No capítulo 1, o contexto condicionava a continuação. No passo a passo, o **próprio texto gerado** vira contexto: cada etapa escrita ajuda a gerar a seguinte.

> [!INTUIÇÃO] **Pense antes de ler.** Se o modelo escreve as etapas certinhas, a resposta final está garantida? Guarde para a seção 3.

## 1. Por que etapas ajudam

Respondendo direto, o modelo precisa produzir o resultado na primeira continuação. Num problema com várias contas ou deduções, isso equivale a fazer tudo "de cabeça" de uma vez. Escrevendo as etapas:

- cada resultado intermediário fica **escrito no contexto**, disponível para o próximo passo;
- o problema grande vira vários pequenos, cada um mais fácil;
- você consegue **ver onde errou**.

> [!DEFINIÇÃO] **Cadeia de raciocínio** (*chain of thought*) é pedir que o modelo escreva os passos intermediários antes da resposta final. Pesquisas de 2022 mostraram ganhos grandes em problemas de matemática e lógica, tanto com exemplos de raciocínio quanto com uma instrução simples como "vamos pensar passo a passo".

```bom
Resolva em etapas numeradas, mostrando cada conta. Depois, verifique o resultado por outro caminho e corrija se encontrar erro. Termine com o resultado final numa linha separada.
```

> [!DICA] No simulador [Passo a passo](#/lab/raciocinio), compare o placar dos três modos nos cinco problemas.

## 2. Quando ajuda e quando não

| Ajuda | Não costuma ajudar |
|---|---|
| contas em várias etapas | fatos simples (capitais, datas conhecidas) |
| lógica e deduções | traduções e reescritas curtas |
| problemas com armadilha | classificações óbvias |
| decisões com vários critérios | tarefas criativas curtas |

Nos casos da direita, as etapas só deixam a resposta mais longa e cara.

## 3. Etapas não garantem nada

Resposta do "Pense antes de ler": **não**. Etapas bem escritas podem conter uma conta errada, e o resultado final herda o erro. Além disso, o texto do raciocínio nem sempre é o "verdadeiro motivo" da resposta: modelos às vezes escrevem justificativas plausíveis para respostas a que chegaram de outro jeito. Por isso:

- peça **verificação por outro caminho** (substituir na pergunta, estimar a ordem de grandeza, refazer de trás para frente);
- para contas reais, use **calculadora, planilha ou código** (veja [planilhas](../trabalho/#/teoria/planilhas));
- trate o raciocínio escrito como **apoio para conferir**, não como prova.

> [!EXEMPLO] No problema do custo da viagem, as etapas estão certas até "37,5 litros", mas a multiplicação 37,5 × 6,20 sai errada. Só a verificação (37,5 × 6 = 225; 37,5 × 0,20 = 7,50) encontra o erro.

## 4. Modelos de raciocínio

Desde 2024, vários fornecedores lançaram **modelos de raciocínio**, que pensam em etapas internamente antes de responder (às vezes mostrando um resumo desse "pensamento"). Com eles:

- "pense passo a passo" costuma ser desnecessário;
- vale mais dizer **o que verificar**, **o formato** da resposta e **os critérios** de decisão;
- respondem mais devagar e custam mais: use para problemas que precisam de raciocínio, não para tudo.

## 5. Raciocínio em decisões

O passo a passo também serve para decisões, desde que você forneça os critérios:

```prompt
Preciso escolher entre as três propostas abaixo. Critérios, em ordem de importância: prazo de entrega, custo total em 12 meses, suporte. Avalie cada proposta em cada critério, com os números que estão nelas. Depois compare e recomende uma, explicando o que pesou. Se faltar algum dado, diga qual.
```

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Escrever as etapas ajuda porque:
+ cada resultado intermediário fica no contexto e apoia o passo seguinte
- o modelo fica mais rápido
- a resposta fica mais curta
- o modelo é re-treinado
> O texto gerado vira contexto.

? O passo a passo costuma ajudar mais em:
- perguntas sobre capitais
+ problemas com várias contas ou deduções
- traduções curtas
- legendas de foto
> Nos fatos simples, só gasta texto.

? Etapas bem escritas garantem a resposta certa?
- sim, sempre
+ não: uma conta errada numa etapa contamina o resultado
- sim, se forem numeradas
- sim, em português
> Peça verificação por outro caminho.

? Com modelos de raciocínio, é mais útil:
- escrever "pense passo a passo" três vezes
+ dizer o que verificar, o formato e os critérios
- pedir respostas mais curtas sempre
- evitar perguntas difíceis
> Eles já pensam em etapas internamente.

? Para contas que importam, o mais confiável é:
- confiar nas etapas do modelo
+ usar calculadora, planilha ou código
- pedir para o modelo ter certeza
- arredondar
> O raciocínio escrito é apoio, não prova.
```

## 6. Exercícios

**1.** Escreva o pedido para resolver: "Uma loja dá 20% de desconto e cobra 10% de taxa sobre o valor com desconto. Um produto de R$ 250 sai por quanto?", com verificação.

<details>
<summary>Ver solução</summary>

"Resolva em etapas numeradas, mostrando cada conta, e verifique multiplicando os fatores (0,80 × 1,10) sobre o preço original. Resultado final numa linha." Resposta esperada: 250 × 0,8 = 200; 200 × 1,1 = R$ 220.

</details>

**2.** Em quais destes pedidos você pediria passo a passo? (a) "Qual o plural de cidadão?" (b) "Divida R$ 3.600 entre três sócios na proporção 2:3:4." (c) "Traduza 'bom dia' para o espanhol."

<details>
<summary>Ver solução</summary>

Só em (b), que tem várias contas: 2 + 3 + 4 = 9 partes; R$ 400 por parte; R$ 800, R$ 1.200 e R$ 1.600.

</details>

**3.** Por que o texto do raciocínio não deve ser tratado como prova de que a resposta está certa?

<details>
<summary>Ver solução</summary>

Porque as etapas podem conter erros e porque o texto escrito nem sempre reflete o processo que levou à resposta. Ele serve para você conferir; a prova vem da verificação independente.

</details>
