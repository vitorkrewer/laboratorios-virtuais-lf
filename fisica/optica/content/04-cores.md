# Cores: luz, pigmentos e o olho

Por que uma folha é verde? A resposta mais comum é "porque tem pigmento verde", mas isso só troca uma pergunta por outra. Neste capítulo, sem contas, a cor deixa de ser uma propriedade "pintada" nos objetos e passa a ser uma conversa entre três coisas: a luz que ilumina, o material que devolve parte dela e o olho que interpreta.

> [!DICA] **Volta 1 · Lembrar e entender.** Ao terminar, você vai conseguir:
> - **explicar** a luz branca como mistura de cores;
> - **distinguir** a mistura de luzes (aditiva) da mistura de tintas (subtrativa);
> - **prever** a cor de um objeto sob luzes coloridas.

> [!DICA] **De volta à espiral.** No capítulo 3, o prisma separou a luz branca num leque de cores. Aqui juntamos as cores de novo e vemos o que os objetos e o olho fazem com elas.

> [!INTUIÇÃO] **Pense antes de ler.** Numa festa iluminada só com luz azul, de que cor parece uma camiseta vermelha? Guarde para a seção 3.

## 1. A luz branca é uma mistura

Newton passou luz do Sol por um prisma, separou as cores e depois, com um segundo prisma, juntou-as de volta em luz branca. Concluiu que o branco não é uma cor "pura": é a **mistura de todas as cores do espectro visível**.

Cada cor corresponde a uma faixa de **comprimento de onda** da luz (o que é isso será retomado no capítulo 10):

| Cor | Comprimento de onda (aprox.) |
|---|---|
| violeta | 380 a 450 nm |
| azul | 450 a 495 nm |
| verde | 495 a 570 nm |
| amarelo | 570 a 590 nm |
| laranja | 590 a 620 nm |
| vermelho | 620 a 750 nm |

(1 nm, um nanômetro, é um milionésimo de milímetro.) Fora dessa faixa existem o ultravioleta e o infravermelho, que o olho não vê. Veja o [espectro eletromagnético completo](../eletromagnetismo/#/teoria/ondas-em).

## 2. O olho vê com três tipos de sensor

Na retina há células chamadas **cones**, de três tipos: uns mais sensíveis a comprimentos de onda curtos (azul), outros aos médios (verde) e outros aos longos (amarelo-avermelhado). A cor que "vemos" é o cérebro comparando quanto cada tipo foi estimulado.

Consequência surpreendente: uma luz amarela pura (de 580 nm) e uma mistura de luz vermelha com luz verde estimulam os cones quase do mesmo jeito. **Para o olho, as duas são o mesmo amarelo.** É assim que telas funcionam: cada pixel tem só três luzinhas, **vermelha, verde e azul** (RGB), e combinando as intensidades produz milhões de cores.

> [!DEFINIÇÃO] **Mistura aditiva** (de luzes): somar luzes acrescenta estímulo aos cones.
> - vermelho + verde = **amarelo**
> - verde + azul = **ciano**
> - vermelho + azul = **magenta**
> - vermelho + verde + azul = **branco**

> [!DICA] No simulador [Cores e sombras](#/lab/cores), modo "luzes e sombras", as três lâmpadas somam branco na parede. A sombra de cada lâmpada recebe só as outras duas e fica com a cor da soma delas: a sombra da lâmpada azul fica amarela.

## 3. A cor dos objetos

Um objeto não "tem" cor própria no escuro. Ele **absorve** parte da luz que recebe e **reflete** o resto. A cor que vemos é a da luz refletida.

- Uma folha absorve muito do vermelho e do azul (usa essa energia na fotossíntese) e reflete mais o verde: parece verde.
- Uma camiseta vermelha absorve verde e azul e reflete o vermelho.
- Um papel branco reflete quase tudo; um tecido preto absorve quase tudo (e esquenta mais ao sol).

Resposta do "Pense antes de ler": sob luz só azul, a camiseta vermelha **não tem vermelho para refletir**. Ela absorve o azul e parece **escura, quase preta**. A cor do objeto depende da luz que o ilumina.

> [!DICA] No modo "cor dos objetos" do simulador, escolha a camiseta vermelha e desligue a lâmpada vermelha. As barras mostram o que chega, o que o objeto reflete e o que alcança o olho.

> [!EXEMPLO] Lojas de roupa e açougues escolhem lâmpadas com cuidado: sob certas luzes as cores parecem mais vivas ou mais apagadas. Por isso vale olhar uma roupa também na luz do dia antes de comprar.

## 4. Mistura de tintas: subtrativa

Tintas, pigmentos e filtros trabalham ao contrário das luzes: cada um **tira** (absorve) uma parte da luz branca.

> [!DEFINIÇÃO] **Mistura subtrativa** (de tintas e filtros): cada pigmento remove uma faixa de cores.
> - **ciano** tira o vermelho;
> - **magenta** tira o verde;
> - **amarelo** tira o azul.
> Misturando os três, quase tudo é tirado: fica escuro.

Por isso impressoras usam **ciano, magenta e amarelo** (mais o preto, para economizar tinta e dar preto de verdade): o sistema **CMYK**. As cores "primárias" da escola (vermelho, amarelo, azul) são uma aproximação antiga do ciano, amarelo e magenta.

> [!EXEMPLO] Tinta azul (ciano) misturada com tinta amarela dá verde: o ciano tirou o vermelho, o amarelo tirou o azul, e só o verde sobrou para ser refletido.

> [!DICA] No modo "filtros (tintas)" do simulador, sobreponha os três filtros e veja o centro ficar escuro. Compare com as luzes, onde o centro ficava branco.

| | Luzes (aditiva) | Tintas (subtrativa) |
|---|---|---|
| Cores básicas | vermelho, verde, azul | ciano, magenta, amarelo |
| As três juntas | branco | escuro, quase preto |
| Onde se usa | telas, palcos, projetores | impressão, pintura, fotografia em papel |

## 5. Daltonismo

Quando um tipo de cone falta ou funciona diferente, algumas cores ficam difíceis de distinguir. O caso mais comum confunde vermelho e verde e atinge cerca de 8% dos homens e menos de 1% das mulheres (o gene fica no cromossomo X). Por isso bons gráficos e sinais não dependem só da cor: usam também forma, posição ou texto.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? A luz branca é:
- uma cor pura, sem mistura
+ uma mistura de todas as cores do espectro visível
- a ausência de cor
- luz amarela muito intensa
> Um prisma separa a luz branca em cores.

? Luz vermelha somada com luz verde, numa parede branca, dá:
- marrom
+ amarelo
- preto
- azul
> Mistura aditiva: os cones recebem o mesmo estímulo do amarelo.

? Uma folha verde iluminada só com luz vermelha parece:
- verde
- amarela
+ escura
- vermelha brilhante
> A folha absorve a maior parte do vermelho e não há verde para refletir.

? Na impressão colorida, as tintas básicas são:
- vermelho, verde e azul
+ ciano, magenta e amarelo
- branco, preto e cinza
- laranja, roxo e verde
> Cada uma tira uma das cores da luz branca.

? Um tecido preto esquenta mais ao sol porque:
+ absorve quase toda a luz que recebe
- reflete toda a luz
- produz calor próprio
- é sempre mais grosso
> A luz absorvida vira energia térmica.
```

## 6. Exercícios

**1.** Num palco, um ator de camisa branca é iluminado por um holofote vermelho e outro verde. Que cor tem a camisa? E a sombra que só o holofote vermelho deixa de iluminar?

<details>
<summary>Ver solução</summary>

A camisa reflete as duas luzes: parece **amarela**. Na sombra do holofote vermelho chega só o verde: ela fica **verde**.

</details>

**2.** Uma bandeira do Brasil é iluminada com luz verde pura. Como fica cada parte?

<details>
<summary>Ver solução</summary>

O verde reflete a luz verde e continua verde. O amarelo reflete vermelho e verde, mas só há verde: também fica **verde**. O azul absorve o verde e fica **escuro**. A faixa e as estrelas brancas refletem o verde e ficam verdes.

</details>

**3.** Por que um projetor usa vermelho, verde e azul, e uma impressora usa ciano, magenta e amarelo?

<details>
<summary>Ver solução</summary>

O projetor **produz** luz numa tela escura: soma luzes (aditiva). A impressora começa com papel branco iluminado por luz branca e precisa **tirar** cores com pigmentos (subtrativa); cada tinta subtrai uma das três cores que os cones percebem.

</details>
