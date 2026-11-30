# Ondas estacionárias: cordas e tubos

Uma corda de violão presa nas duas pontas não deixa a onda ir embora: ela vai, reflete, volta e se soma com ela mesma. Em certas frequências, o resultado é um padrão parado, com pontos que nunca se mexem e pontos que vibram ao máximo. Toda a música dos instrumentos de corda e de sopro nasce desse padrão.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **descrever** uma onda estacionária, com nós e ventres;
> - **calcular** as frequências dos harmônicos de uma corda e de um tubo;
> - **explicar** como afinar e mudar a nota de um instrumento.

> [!DICA] **De volta à espiral.** No capítulo 3 você viu que um instrumento produz uma fundamental e harmônicos com frequências 2, 3, 4… vezes maiores. Aqui você descobre de onde eles vêm.

> [!INTUIÇÃO] **Pense antes de ler.** Num violão, ao pressionar a corda no traste do meio do braço, ela passa a vibrar com metade do comprimento. A nota sobe, desce ou fica igual? Quanto? Guarde para a seção 3.

## 1. O que é uma onda estacionária

Quando duas ondas iguais andam em sentidos opostos pela mesma corda (a que vai e a refletida), elas se somam. Em certos pontos, uma sempre cancela a outra: são os **nós**, que ficam parados. No meio deles, as duas se reforçam: são os **ventres**, que vibram com amplitude máxima. A forma não anda; só "respira" no lugar.

> [!DEFINIÇÃO] **Onda estacionária** é o padrão de vibração formado pela soma de duas ondas iguais que se propagam em sentidos opostos. Tem **nós** (sem vibração) e **ventres** (vibração máxima). A distância entre dois nós vizinhos é **meio comprimento de onda**.

> [!DICA] No simulador [Ondas numa corda](#/lab/corda), no modo estacionária, procure as frequências em que a corda forma 1, 2 e 3 "gomos". A faixa azul mostra até onde cada ponto chega.

## 2. Harmônicos de uma corda presa nas duas pontas

As duas pontas presas são obrigatoriamente **nós**. Então só cabem na corda padrões com um número inteiro de "gomos" (cada gomo tem meio comprimento de onda):

$$L = n\,\frac{\lambda_n}{2} \qquad\Rightarrow\qquad f_n = n\,\frac{v}{2L} = n\,f_1, \quad n = 1, 2, 3, \ldots$$

| Harmônico | Gomos | Comprimento de onda | Frequência |
|---|---|---|---|
| 1º (fundamental) | 1 | $2L$ | $f_1 = v/2L$ |
| 2º | 2 | $L$ | $2f_1$ |
| 3º | 3 | $2L/3$ | $3f_1$ |

Ao ser tocada, a corda vibra em vários harmônicos ao mesmo tempo. A fundamental dá a nota; a mistura dos outros dá o timbre (capítulo 3).

> [!EXEMPLO] A corda mi mais aguda de um violão tem 65 cm entre a pestana e o cavalete e vibra a 330 Hz. A velocidade da onda nela é $v = 2L\,f_1 = 2 \times 0{,}65 \times 330 \approx 430$ m/s.

## 3. Como os instrumentos mudam de nota

Pela fórmula $f_1 = \dfrac{1}{2L}\sqrt{\dfrac{T}{\mu}}$, há três jeitos de mudar a nota de uma corda:

| Para deixar mais agudo | Como o músico faz |
|---|---|
| encurtar a corda ($L$ menor) | pressionar a corda num traste |
| esticar mais ($T$ maior) | girar a tarraxa para afinar |
| usar corda mais fina ($\mu$ menor) | as cordas agudas são as mais finas |

Resposta do "Pense antes de ler": com metade do comprimento, a frequência **dobra**. A nota sobe **uma oitava**. É por isso que o 12º traste fica exatamente no meio da corda.

> [!EXEMPLO] **Harmônico natural.** Encoste o dedo de leve (sem apertar) no meio da corda e toque: o meio vira um nó, e só sobram os harmônicos pares. Soa uma nota uma oitava acima, com timbre de sino.

## 4. Tubos: flauta, órgão e garrafa

No ar dentro de um tubo também se formam ondas estacionárias, agora de **pressão**. Numa ponta **aberta**, o ar se mexe livremente (ventre de vibração); numa ponta **fechada**, o ar não pode se mover (nó).

| Tubo | Exemplos | Fundamental | Harmônicos presentes |
|---|---|---|---|
| aberto nas duas pontas | flauta transversal, tubos de órgão abertos | $f_1 = v/2L$ | todos: $f_1, 2f_1, 3f_1\ldots$ |
| fechado numa ponta | clarinete (aproximadamente), garrafa, tubos de órgão tampados | $f_1 = v/4L$ | só os ímpares: $f_1, 3f_1, 5f_1\ldots$ |

> [!EXEMPLO] Sopre na boca de uma garrafa vazia: ela soa. Coloque água e sopre de novo: a coluna de ar fica mais curta e o som fica mais agudo. Uma garrafa com 25 cm de ar dá $f \approx 343/(4 \times 0{,}25) \approx 340$ Hz.

> [!INTUIÇÃO] O tubo fechado numa ponta só tem harmônicos ímpares, e é por isso que o clarinete tem um som "oco", diferente da flauta. Compare no simulador de Som.

## 5. A escala musical

Duas notas soam bem juntas quando suas frequências têm razões simples, porque muitos harmônicos coincidem:

| Intervalo | Razão de frequências |
|---|---|
| oitava | 2 : 1 |
| quinta | 3 : 2 |
| quarta | 4 : 3 |

A escala usada hoje no piano divide a oitava em 12 semitons iguais: cada um multiplica a frequência por $\sqrt[12]{2} \approx 1{,}0595$. Assim a quinta fica $2^{7/12} \approx 1{,}498$, quase exatamente 3/2. Esse pequeno desvio permite tocar em qualquer tom.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Num nó de uma onda estacionária, a corda:
+ fica parada
- vibra ao máximo
- anda junto com a onda
- muda de cor
> Ali as ondas sempre se cancelam.

? A distância entre dois nós vizinhos é:
- um comprimento de onda
+ meio comprimento de onda
- um quarto de comprimento de onda
- a corda inteira
> Cada gomo é λ/2.

? Uma corda tem fundamental de 200 Hz. O 3º harmônico tem:
- 66,7 Hz
- 400 Hz
+ 600 Hz
- 203 Hz
> f₃ = 3 f₁.

? Para afinar uma corda que está grave demais, o músico:
+ estica mais a corda
- afrouxa a corda
- troca por uma corda mais grossa
- toca mais forte
> Mais tensão, mais velocidade, frequência maior.

? Um tubo fechado numa ponta produz:
- todos os harmônicos
+ só os harmônicos ímpares
- só os pares
- nenhum harmônico
> Nó numa ponta, ventre na outra.
```

## 6. Exercícios

**1.** Uma corda de 50 cm, presa nas pontas, tem ondas a 200 m/s. Quais as três primeiras frequências?

<details>
<summary>Ver solução</summary>

$f_1 = 200/(2 \times 0{,}5) = 200$ Hz; $f_2 = 400$ Hz; $f_3 = 600$ Hz.

</details>

**2.** Um tubo de órgão aberto tem 2 m. Qual sua nota fundamental? E se for tampado numa ponta?

<details>
<summary>Ver solução</summary>

Aberto: $f_1 = 343/(2 \times 2) \approx 86$ Hz. Tampado: $f_1 = 343/(4 \times 2) \approx 43$ Hz, uma oitava abaixo. Os organeiros tampam tubos para conseguir notas graves sem tubos enormes.

</details>

**3.** Para a corda de um violão subir de 330 Hz para 440 Hz sem mudar o comprimento, por quanto a tensão precisa ser multiplicada?

<details>
<summary>Ver solução</summary>

A frequência é proporcional à raiz da tensão. Razão de frequências: $440/330 = 4/3$. Tensão multiplicada por $(4/3)^2 \approx 1{,}78$. (Cuidado: na prática, a corda arrebentaria.)

</details>
