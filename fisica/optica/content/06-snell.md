# Lei de Snell e reflexão total

No capítulo 3, a regra era qualitativa: indo para um meio mais lento, o raio se aproxima da normal. Agora vamos dizer **quanto**. A mesma conta revela um fenômeno inesperado: em certos ângulos, a luz não consegue sair de um meio e volta inteira. É isso que faz o diamante brilhar e a internet viajar por fibras de vidro.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **calcular** o ângulo de refração com a lei de Snell;
> - **calcular** o ângulo limite e prever a reflexão total;
> - **explicar** fibras ópticas, prismas de binóculo e o brilho do diamante.

> [!DICA] **De volta à espiral.** No capítulo 3, vimos o índice de refração $n$ como "quantas vezes a luz é mais lenta". Agora $n$ entra numa equação. A mesma lei vale para o som e para ondas na água, como no livro de Oscilações e ondas.

> [!INTUIÇÃO] **Pense antes de ler.** Mergulhe numa piscina, olhe para cima e para os lados: perto da vertical você vê o céu; um pouco mais para o lado, a superfície vira um espelho que reflete o fundo. Por quê? Guarde para a seção 3.

## 1. A lei de Snell

> [!DEFINIÇÃO] **Lei de Snell:** quando a luz passa de um meio de índice $n_1$ para outro de índice $n_2$,
> $$n_1\,\text{sen}\,\theta_1 = n_2\,\text{sen}\,\theta_2$$
> com os ângulos medidos a partir da normal. O índice é $n = c/v$, a razão entre a velocidade da luz no vácuo e no meio.

> [!EXEMPLO] Um raio passa do ar ($n_1 = 1$) para a água ($n_2 = 1{,}33$) a $\theta_1 = 40°$:
> $$\text{sen}\,\theta_2 = \frac{1 \times \text{sen}\,40°}{1{,}33} = \frac{0{,}643}{1{,}33} = 0{,}483 \Rightarrow \theta_2 \approx 29°$$
> Ele se aproxima da normal, como previsto.

Note que a lei não diz só "aproxima" ou "afasta": dá o ângulo exato. E funciona nos dois sentidos: um raio que sai da água a 29° chega ao ar a 40°.

> [!DICA] No simulador [Refração](#/lab/refracao), modo "laser", ligue "mostrar números" e confira a conta acima com a água. Depois troque para vidro e diamante.

### Um pouco volta

Em toda fronteira, parte da luz é **refletida**. Perpendicular a um vidro comum, cerca de **4%** volta; na água, cerca de 2%. Em ângulos rasantes, a fração refletida cresce muito: por isso um lago ao entardecer parece um espelho, e por isso uma janela vira espelho à noite, quando o lado de fora está escuro e os 4% refletidos da sala iluminada dominam.

## 2. O ângulo limite

Agora inverta: a luz sai de um meio **mais lento** para um **mais rápido** (da água para o ar). Ela se afasta da normal. Aumentando o ângulo de incidência, o raio refratado vai ficando cada vez mais rasante, até sair exatamente ao longo da superfície (90°). O ângulo de incidência em que isso acontece é o **ângulo limite** $\theta_L$:

$$n_1\,\text{sen}\,\theta_L = n_2\,\text{sen}\,90° \Rightarrow \text{sen}\,\theta_L = \frac{n_2}{n_1}$$

| Saindo de... para o ar | $n$ | Ângulo limite |
|---|---|---|
| água | 1,33 | 48,8° |
| vidro comum | 1,5 | 41,8° |
| diamante | 2,42 | 24,4° |

## 3. Reflexão total

> [!DEFINIÇÃO] **Reflexão total:** se a luz vai de um meio de índice maior para um de índice menor com ângulo de incidência **acima do ângulo limite**, nenhuma luz atravessa: toda ela é refletida, sem perdas na fronteira.

Resposta do "Pense antes de ler": debaixo d'água, a luz do céu que entra na água fica comprimida num cone de cerca de 49° em volta da vertical (o ângulo limite da água). Fora desse cone, olhando mais para o lado, você vê luz do fundo da piscina que bateu na superfície acima do ângulo limite e foi totalmente refletida: a superfície vira espelho. Mergulhadores chamam o círculo claro de "janela de Snell".

> [!DICA] No simulador, marque "laser dentro do meio, saindo para o ar" e aumente o ângulo. Passado o ângulo limite, o raio refratado desaparece e o refletido fica forte.

### Fibras ópticas

Uma fibra óptica é um fio de vidro muito puro, mais fino que um fio de cabelo, com um núcleo de índice um pouco maior que a casca que o envolve. A luz entra numa ponta e bate na parede sempre acima do ângulo limite: ricocheteia por reflexão total, mesmo com a fibra curvada, e chega à outra ponta. O vidro é tão transparente que o sinal perde menos de 5% por quilômetro, e cabos submarinos atravessam oceanos com amplificadores espaçados a dezenas de quilômetros. Endoscópios médicos usam feixes de fibras para levar imagens de dentro do corpo.

### Prismas e diamantes

- Binóculos usam **prismas** de vidro no lugar de espelhos. A luz bate na face interna a 45°, acima dos 41,8° do vidro: reflexão total, que devolve praticamente toda a luz e não estraga com o tempo como um espelho.
- O **diamante** tem ângulo limite de só 24,4°. A lapidação é calculada para que a luz que entra pela face de cima seja refletida totalmente várias vezes nas faces de baixo e volte para cima. Como o diamante também dispersa bastante as cores, esse caminho longo produz os "fogos" coloridos.

## 4. Profundidade aparente com números

Olhando quase na vertical, a profundidade aparente de um objeto submerso é

$$h_{\text{aparente}} \approx \frac{h_{\text{real}}}{n}$$

> [!EXEMPLO] Uma piscina de 2 m, olhada de cima: $2/1{,}33 \approx 1{,}5$ m. É o "3/4" do capítulo 3, agora justificado.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Na lei de Snell, os ângulos são medidos a partir:
- da superfície
+ da normal
- do eixo horizontal
- do raio refletido
> A normal é perpendicular à superfície.

? Um meio em que a luz anda a 200 000 km/s tem índice de refração:
- 0,67
+ 1,5
- 2
- 200
> n = c/v = 300 000/200 000.

? A reflexão total pode acontecer quando a luz vai:
- do ar para o vidro
+ do vidro para o ar
- do ar para a água
- do vácuo para o ar
> Só indo de índice maior para menor.

? O ângulo limite do diamante é pequeno porque:
+ seu índice de refração é muito alto
- ele é muito duro
- ele é transparente
- ele absorve muita luz
> sen θL = 1/n; n = 2,42 dá 24,4°.

? Numa fibra óptica, a luz fica presa por:
- absorção
- dispersão
+ reflexão total
- difração
> Ela bate na parede sempre acima do ângulo limite.
```

## 5. Exercícios

**1.** Um raio passa do ar para um vidro de $n = 1{,}5$ com 60° de incidência. Qual o ângulo de refração?

<details>
<summary>Ver solução</summary>

$\text{sen}\,\theta_2 = \text{sen}\,60°/1{,}5 = 0{,}866/1{,}5 = 0{,}577$, $\theta_2 \approx$ **35°**.

</details>

**2.** Qual o ângulo limite de um acrílico de $n = 1{,}49$ em contato com o ar? E de um vidro de $n = 1{,}5$ em contato com água?

<details>
<summary>Ver solução</summary>

Acrílico: $\text{sen}\,\theta_L = 1/1{,}49 = 0{,}671$, $\theta_L \approx$ **42°**. Vidro/água: $\text{sen}\,\theta_L = 1{,}33/1{,}5 = 0{,}887$, $\theta_L \approx$ **62°**. Mergulhado em água, o vidro precisa de ângulos bem maiores para ter reflexão total.

</details>

**3.** A luz anda num núcleo de fibra com $n = 1{,}47$. Quanto tempo leva para atravessar 1 000 km de cabo (ignorando o zigue-zague)?

<details>
<summary>Ver solução</summary>

$v = 300\,000/1{,}47 \approx 204\,000$ km/s. $t = 1\,000/204\,000 \approx 0{,}0049$ s, cerca de **5 milissegundos**.

</details>
