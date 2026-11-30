# Reflexão, refração e difração de ondas

Por que você ouve a conversa da sala ao lado pela porta aberta, mesmo sem ver ninguém? Por que o eco existe? Por que as ondas do mar chegam quase paralelas à praia, venham de onde vierem? Três comportamentos de todas as ondas respondem a essas perguntas: **reflexão**, **refração** e **difração**.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **aplicar** a reflexão para calcular distâncias por eco;
> - **explicar** a refração pela mudança de velocidade da onda;
> - **analisar** quando uma onda contorna um obstáculo, comparando seu comprimento de onda com o tamanho da abertura.

> [!DICA] **De volta à espiral.** No capítulo 7 você viu que, ao mudar de meio, a frequência fica e a velocidade muda. No capítulo 10, que ondas se somam. As duas ideias explicam tudo o que vem a seguir.

> [!INTUIÇÃO] **Pense antes de ler.** Você ouve a voz de alguém do outro lado de um muro, mas não vê a pessoa. Luz e som são ondas. Por que o som contorna o muro e a luz não? Guarde para a seção 3.

## 1. Reflexão e eco

Quando uma onda bate numa superfície, parte dela volta. Para superfícies lisas, o ângulo de chegada é igual ao de saída, como uma bola de bilhar na tabela.

> [!DEFINIÇÃO] **Eco** é o som refletido que chega separado do som original. O ouvido distingue os dois quando o atraso passa de cerca de 0,1 s, o que exige uma parede a pelo menos uns 17 m (o som vai e volta: 34 m em 0,1 s).

$$\text{distância} = \frac{v \times t_\text{ida e volta}}{2}$$

> [!EXEMPLO] Você grita diante de um paredão e o eco volta em 1,2 s. Distância: $343 \times 1{,}2/2 \approx 206$ m.

Em salas, muitas reflexões que chegam juntas formam a **reverberação**: o som "fica no ar" depois que a fonte para. Teatros e estúdios controlam a reverberação com materiais macios e superfícies irregulares.

## 2. Refração: mudar de velocidade é mudar de direção

Quando uma onda chega **inclinada** a um meio onde anda com outra velocidade, ela muda de direção. Imagine uma fila de soldados marchando do asfalto para a lama, em diagonal: quem pisa primeiro na lama fica mais lento, e a fila inteira gira.

> [!EXEMPLO] **Ondas na praia.** Em águas rasas, as ondas do mar andam mais devagar. A parte da onda que chega primeiro ao raso freia, e a onda gira até ficar quase paralela à praia. Por isso as ondas parecem sempre chegar de frente.

> [!EXEMPLO] **Som à noite.** Em noites calmas, o ar perto do chão fica mais frio que o de cima. O som anda mais devagar no ar frio, e as ondas que sobem são curvadas de volta para baixo. Por isso, à noite, se ouve um trem ou uma festa a quilômetros.

A refração da luz (o canudo que parece quebrado no copo, as lentes, o arco-íris) segue a mesma regra e é assunto do livro de Óptica.

## 3. Difração: contornar obstáculos

> [!DEFINIÇÃO] **Difração** é o espalhamento de uma onda ao passar por uma abertura ou pela borda de um obstáculo. Ela é forte quando o comprimento de onda é **comparável ou maior** que a abertura, e fraca quando é muito menor.

Resposta do "Pense antes de ler": é questão de tamanho. O som da voz tem comprimento de onda de dezenas de centímetros a alguns metros, comparável a portas e muros, e contorna os obstáculos. A luz visível tem menos de um milésimo de milímetro: diante de um muro, quase não se espalha, e forma sombra nítida.

| Situação | Comprimento de onda | Abertura | Difração |
|---|---|---|---|
| voz passando por uma porta | ~1 m | ~1 m | forte: a voz se espalha pela sala |
| luz passando pela porta | ~0,0005 mm | ~1 m | desprezível: sombra nítida |
| rádio AM atrás de um morro | ~300 m | morro | o sinal contorna |
| Wi-Fi atrás de parede de concreto | ~12 cm | — | atravessa e contorna mal |

> [!DICA] No simulador [Cuba de ondas](#/lab/cuba), escolha "uma fenda" e diminua a abertura até ela ficar menor que o comprimento de onda: a onda sai quase em semicírculo. Abra bastante a fenda: ela passa quase reta.

Para uma fenda de largura $a$, a primeira faixa escura fica no ângulo

$$\text{sen}\,\theta = \frac{\lambda}{a}$$

Quanto menor a abertura, mais aberto o leque.

> [!ATENÇÃO] Difração limita o que telescópios e microscópios conseguem ver: nenhuma lente distingue detalhes muito menores que o comprimento de onda da luz que usa. Por isso microscópios eletrônicos, que usam elétrons com comprimento de onda minúsculo, enxergam vírus e átomos.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? O eco de um grito volta em 2 s. A parede está a cerca de:
- 686 m
+ 343 m
- 171 m
- 2 km
> O som vai e volta.

? A refração acontece porque, no novo meio, a onda:
- muda de frequência
+ muda de velocidade
- perde energia
- vira outra onda
> A frequência fica a mesma.

? A difração é mais forte quando a abertura é:
+ comparável ou menor que o comprimento de onda
- muito maior que o comprimento de onda
- feita de metal
- iluminada
> Tamanho comparável a λ.

? Ouvimos atrás de muros, mas não vemos, porque:
- o som é mais rápido que a luz
+ o comprimento de onda do som é muito maior que o da luz
- a luz não é onda
- o muro reflete a luz
> Difração depende de λ.

? As ondas do mar chegam quase paralelas à praia por causa da:
- reflexão
- difração
+ refração na água rasa
- ressonância
> Em água rasa, a onda anda mais devagar.
```

## 4. Exercícios

**1.** Um navio emite um pulso de sonar e recebe o eco do fundo depois de 0,8 s. Qual a profundidade? (Som na água: 1 480 m/s.)

<details>
<summary>Ver solução</summary>

$1480 \times 0{,}8/2 = 592$ m.

</details>

**2.** Uma onda de água de 2 cm passa por uma fenda de 4 cm. Em que ângulo fica a primeira faixa escura?

<details>
<summary>Ver solução</summary>

$\text{sen}\,\theta = 2/4 = 0{,}5$, então $\theta = 30°$.

</details>

**3.** Por que, ouvindo música da rua, você escuta mais o grave (o "tum-tum") do que a voz do cantor?

<details>
<summary>Ver solução</summary>

Os graves têm comprimentos de onda de vários metros: contornam prédios (difração) e atravessam paredes e janelas com menos perda. Os agudos, de poucos centímetros, são mais bloqueados e absorvidos.

</details>
