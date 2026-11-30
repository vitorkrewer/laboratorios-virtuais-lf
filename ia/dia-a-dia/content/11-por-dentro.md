# Por dentro: tokens, probabilidade e memória

Na primeira volta, a IA era "um completador de textos muito treinado". Agora vamos abrir essa caixa um pouco mais, sem matemática pesada. Três ideias explicam quase todos os comportamentos estranhos que você já viu: o texto vira **tokens**, cada token é **sorteado** e a conversa tem um **limite de tamanho**.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **explicar** o que é um token e por que o português costuma gastar mais;
> - **analisar** o efeito da temperatura na variedade das respostas;
> - **explicar** por que conversas longas "esquecem" o começo e o que é a data de corte.

> [!DICA] **De volta à espiral.** No capítulo 1, a resposta mudava porque era "sorteada". No capítulo 3, conversas longas se perdiam. No capítulo 4, a IA inventava o "mais provável". Aqui tudo isso ganha um mecanismo.

> [!INTUIÇÃO] **Pense antes de ler.** A IA "aprende" com a sua conversa, como uma pessoa aprende com a experiência? Guarde para a seção 5.

## 1. Tokens: os pedaços do texto

O modelo não lê letras nem palavras inteiras. Antes de tudo, o texto é cortado em **tokens**: pedaços que podem ser uma palavra comum inteira ("casa"), parte de uma palavra ("felic" + "idade"), um sinal de pontuação ou um espaço com uma palavra.

> [!DEFINIÇÃO] **Token** é a unidade de texto com que o modelo trabalha. Palavras comuns costumam ser um token; palavras longas, raras ou com acentos se dividem em vários. Emojis e números também costumam gastar mais de um.

Por que isso importa?

- **Limites e preços** dos serviços são medidos em tokens, não em palavras.
- **Português costuma gastar mais tokens que inglês** para dizer a mesma coisa, porque os tokenizadores foram construídos com muito texto em inglês.
- **Letras individuais ficam "escondidas"** dentro dos tokens. Por isso modelos às vezes erram tarefas como contar quantas letras "r" há numa palavra ou escrever de trás para frente.

> [!DICA] No simulador [Tokens e memória](#/lab/tokens), compare o mesmo pedido em português e em inglês. Depois escolha "emojis" e veja quantos tokens uma mensagem de aniversário gasta.

## 2. Probabilidade e temperatura

A cada passo, o modelo calcula uma probabilidade para cada token possível e sorteia um. A **temperatura** controla o quanto esse sorteio favorece os mais prováveis:

| Temperatura | Efeito | Bom para |
|---|---|---|
| baixa (perto de 0) | quase sempre o favorito; respostas parecidas a cada vez | fatos, resumos, extrair informação |
| média | equilíbrio | uso geral |
| alta | mais variedade e surpresa, mais risco de frases estranhas | ideias, nomes, histórias |

Nos aplicativos de conversa, você normalmente não controla a temperatura: o serviço escolhe. Mas o conceito explica o que você vê: pedir "me dê 10 nomes diferentes" funciona bem justamente porque há sorteio.

> [!DICA] No simulador [Próxima palavra](#/lab/temperatura), gere 5 frases com temperatura 0 e conte quantas são diferentes. Depois repita com 1,5.

> [!ATENÇÃO] Temperatura baixa não garante verdade. Se a continuação mais provável estiver errada (como "Sydney" para a capital da Austrália em muitos textos), temperatura zero vai repetir o erro com toda a consistência.

## 3. A janela de contexto

O modelo só enxerga um certo número de tokens de uma vez: a **janela de contexto**. Tudo o que entra na conversa ocupa espaço nela: suas mensagens, as respostas, os arquivos anexados e instruções que o serviço acrescenta sem você ver.

> [!DEFINIÇÃO] **Janela de contexto** é o tamanho máximo de texto, em tokens, que o modelo considera ao gerar uma resposta. Hoje ela vai de dezenas de milhares a mais de um milhão de tokens, conforme o modelo.

Quando a conversa passa do limite, os serviços precisam fazer algo: cortar as mensagens mais antigas, resumi-las ou avisar você. Em qualquer caso, detalhes do começo podem sumir. E mesmo dentro do limite, informações no meio de textos muito longos tendem a receber menos atenção.

> [!DICA] No modo "memória da conversa" do simulador, diminua a janela até a primeira mensagem sair dela. A IA "esquece" o nome do cachorro, que estava lá.

**O que fazer:** em conversas longas, peça um resumo e comece uma conversa nova com ele (capítulo 3). E coloque o mais importante no começo ou no fim do pedido, não perdido no meio.

## 4. Data de corte

O modelo aprendeu com textos até uma certa data, a **data de corte** do treinamento. Ele não sabe o que aconteceu depois, a não ser que o serviço use busca na web ou que você forneça a informação. Por isso:

- perguntas sobre "o mais recente", "hoje", "o preço atual" são arriscadas sem busca;
- o modelo pode falar de algo que já mudou como se ainda valesse.

## 5. A IA não aprende com a sua conversa

Resposta do "Pense antes de ler": **não do jeito que uma pessoa aprende**. O modelo é treinado antes, com uma enorme quantidade de textos, e depois ajustado com avaliações humanas para ser útil e seguro. Durante a sua conversa, ele **não muda**: só lê o que está na janela.

Três coisas podem dar a impressão de aprendizado:

1. **A própria conversa:** o que você disse continua na janela e influencia as próximas respostas.
2. **Recursos de memória:** alguns serviços guardam fatos sobre você entre conversas e os colocam automaticamente no contexto. Você pode ver e apagar essas memórias nas configurações.
3. **Treinamento futuro:** conforme o serviço e suas configurações, conversas podem ser usadas para treinar **versões futuras** do modelo. Isso não muda a sua conversa de hoje, mas é um motivo para cuidar do que você escreve (capítulo 12).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Um token é:
- sempre uma palavra inteira
+ um pedaço de texto: palavra, parte de palavra ou sinal
- uma letra
- uma frase
> Palavras longas ou raras se dividem em vários.

? Por que modelos às vezes erram ao contar letras de uma palavra?
- são preguiçosos
+ trabalham com tokens, e as letras ficam "escondidas" dentro deles
- não sabem o alfabeto
- a palavra estava em inglês
> O modelo não vê as letras uma a uma.

? Temperatura alta tende a gerar:
- sempre a mesma resposta
+ respostas mais variadas e, às vezes, estranhas
- respostas mais verdadeiras
- respostas mais curtas
> Ela espalha as chances entre mais opções.

? Numa conversa muito longa, a IA esquece o começo porque:
- ficou cansada
+ o texto passou do tamanho da janela de contexto
- você não agradeceu
- a internet caiu
> O que está fora da janela não é considerado.

? Durante a sua conversa, o modelo:
- aprende e muda para sempre
+ não muda; só lê o que está na janela de contexto
- fica mais inteligente a cada mensagem
- copia sua personalidade
> O treinamento acontece antes, não durante a conversa.
```

## 6. Exercícios

**1.** Um texto de 300 palavras em português tem por volta de quantos tokens, se a média for 1,5 token por palavra? E a mesma ideia em inglês, com 1,3?

<details>
<summary>Ver solução</summary>

Português: $300 \times 1{,}5 = 450$ tokens. Inglês: a tradução costuma ter um pouco menos de palavras, mas, mesmo com as mesmas 300, seriam $300 \times 1{,}3 = 390$ tokens. As médias variam com o tokenizador e o tipo de texto.

</details>

**2.** Para quais destes pedidos você preferiria temperatura baixa? (a) resumir uma ata; (b) inventar nomes para uma loja de bolos; (c) extrair as datas de um contrato.

<details>
<summary>Ver solução</summary>

(a) e (c): baixa, porque você quer fidelidade ao texto e consistência. (b): mais alta, para ter variedade de ideias.

</details>

**3.** Você contou numa conversa que é vegetariano. Uma semana depois, numa conversa nova, a IA sugere frango. Dê duas explicações possíveis.

<details>
<summary>Ver solução</summary>

Cada conversa nova começa sem o conteúdo das anteriores; ou o serviço não tem memória ligada, ou a memória não registrou essa preferência. Solução: dizer de novo, ou colocar "sou vegetariano" nas instruções personalizadas.

</details>
