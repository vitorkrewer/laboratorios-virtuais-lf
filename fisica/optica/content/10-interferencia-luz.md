# A luz é onda: interferência

Até aqui a luz foi tratada como raios, e isso bastou para espelhos, lentes e óculos. Mas uma bolha de sabão colorida, feita de sabão incolor, não cabe nesse modelo. Este capítulo abre a terceira volta: a luz é uma **onda**, e ondas podem se somar ou se cancelar.

> [!DICA] **Volta 3 · Analisar.** Ao terminar, você vai conseguir:
> - **analisar** o experimento de Young como prova de que a luz é onda;
> - **calcular** o espaçamento das franjas com $\Delta y = \lambda L/d$;
> - **explicar** as cores de películas finas e o funcionamento de revestimentos antirreflexo.

> [!DICA] **De volta à espiral.** No capítulo 4, cada cor tinha um comprimento de onda, mas ninguém mostrou que a luz é onda. No livro de Oscilações e ondas, duas ondas na água [interferiam](../ondas/#/teoria/interferencia) e formavam regiões agitadas e paradas. Agora o mesmo acontece com a luz.

> [!INTUIÇÃO] **Pense antes de ler.** Duas lanternas apontadas para o mesmo ponto da parede não formam franjas claras e escuras. Se a luz é onda, por que não? Guarde para a seção 4.

## 1. Superposição

Quando duas ondas se encontram, os efeitos se somam ponto a ponto.

- Crista com crista (ondas **em fase**): a onda resultante fica maior. **Interferência construtiva**.
- Crista com vale (ondas em **oposição de fase**): uma cancela a outra. **Interferência destrutiva**.

Para luz, "maior" quer dizer mais claro, e "cancelada" quer dizer escuro. Luz somada com luz pode dar **escuridão**. Esse resultado estranho é a marca registrada das ondas.

## 2. O experimento de Young

Por volta de 1801, Thomas Young fez a luz de uma única fonte passar por **duas fendas** estreitas e próximas. Se a luz fosse feita de partículas como bolinhas, deveriam aparecer duas faixas claras na tela. Apareceram **muitas franjas** claras e escuras alternadas.

A explicação: cada fenda vira uma nova fonte de ondas, e as duas são sempre "sincronizadas", pois vêm da mesma luz. Num ponto da tela, a luz de uma fenda percorreu um caminho um pouco diferente da outra.

> [!DEFINIÇÃO] Seja $d$ a distância entre as fendas e $\theta$ o ângulo até um ponto da tela. A diferença de caminho é $d\,\text{sen}\,\theta$. Há **franja clara** quando ela é um número inteiro de comprimentos de onda:
> $$d\,\text{sen}\,\theta = m\,\lambda \qquad (m = 0, 1, 2, \ldots)$$
> e **franja escura** quando sobra meio comprimento de onda.

Para uma tela a uma distância $L$ muito maior que o tamanho do padrão, as franjas ficam igualmente espaçadas:

$$\Delta y = \frac{\lambda\,L}{d}$$

> [!EXEMPLO] Laser vermelho de $\lambda = 633$ nm, fendas a $d = 0{,}25$ mm, tela a $L = 2$ m:
> $$\Delta y = \frac{633\times10^{-9} \times 2}{0{,}25\times10^{-3}} \approx 5{,}1\times10^{-3}\ \text{m} = 5{,}1 \text{ mm}$$
> Franjas a meio centímetro umas das outras, visíveis a olho nu. Medindo $\Delta y$, Young estimou pela primeira vez o comprimento de onda da luz.

> [!DICA] No simulador [Fendas](#/lab/fendas), modo "fenda dupla", mude a cor de vermelho para violeta: as franjas se apertam ($\lambda$ menor). Afaste as fendas: também se apertam ($d$ maior). O tracejado mostra o que uma fenda sozinha faria; as franjas ficam dentro dele.

Com **luz branca**, cada cor forma franjas com espaçamento próprio. No centro ($m = 0$) todas coincidem e a franja é branca; para os lados, as cores se separam e as franjas ganham bordas coloridas.

## 3. Películas finas

Uma bolha de sabão tem paredes de algumas centenas de nanômetros, da ordem do comprimento de onda da luz. Parte da luz reflete na face de fora da película, parte na face de dentro. As duas ondas refletidas se reencontram com uma diferença de caminho de cerca de **duas vezes a espessura**.

- Para algumas cores, essa diferença dá interferência construtiva: elas refletem forte.
- Para outras, destrutiva: quase não refletem.

A cor que vemos depende da espessura. Como a película escorre e afina no topo, aparecem faixas coloridas que se movem. O mesmo explica as cores de uma mancha de óleo na rua molhada, de penas de pavão e asas de borboleta (estruturas finas, não pigmentos), e da parte de baixo de um CD visto de lado (onde entra também a difração, capítulo 11).

> [!EXEMPLO] Pouco antes de estourar, o topo da bolha fica **escuro**. A película está tão fina (bem menos que 100 nm) que as duas reflexões, com caminhos quase iguais, se cancelam: uma delas sofre uma inversão de fase ao refletir, a outra não.

### Revestimento antirreflexo

Lentes de óculos e de câmeras recebem uma camada fina, de cerca de 100 nm, de um material de índice intermediário, como fluoreto de magnésio ($n \approx 1{,}38$). A espessura é escolhida para que as reflexões nas duas faces da camada cheguem em oposição de fase para o meio do espectro (verde-amarelo). Elas se cancelam, a lente reflete menos e deixa passar mais luz. O leve reflexo arroxeado dessas lentes é o resto das pontas do espectro, que não se cancelam por completo.

## 4. Coerência

Resposta do "Pense antes de ler": para ver franjas, as duas fontes precisam manter uma relação de fase **fixa** (fontes **coerentes**). Uma lâmpada comum emite luz em trens de onda curtos e desordenados, cuja fase muda trilhões de vezes por segundo. Duas lanternas formam franjas que se deslocam rápido demais para qualquer olho ou câmera ver; o que sobra é a soma média, sem padrão. Young resolveu isso usando uma única fonte, dividida pelas duas fendas. O laser (capítulo 13) é altamente coerente, e por isso facilita tanto esses experimentos.

> [!ATENÇÃO] Interferência não "cria" nem "destrói" energia. A luz que falta nas franjas escuras aparece a mais nas claras.

Na física moderna, a fenda dupla ganhou um capítulo surpreendente: feita com um fóton de cada vez, as franjas aparecem aos poucos, ponto a ponto. Veja [dualidade onda-partícula](../moderna/#/teoria/dualidade).

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Duas ondas de luz chegam a um ponto em oposição de fase. Nesse ponto há:
- luz mais intensa
+ escuro (interferência destrutiva)
- luz branca
- mudança de cor
> Crista com vale se cancelam.

? O experimento de Young mostrou que a luz:
- é feita de partículas
+ se comporta como onda
- anda em linha reta sempre
- não tem velocidade definida
> Franjas de interferência são marca de ondas.

? Na fenda dupla, ao trocar luz vermelha por luz azul, as franjas:
- se afastam
+ se aproximam
- não mudam
- somem
> Δy = λL/d e o azul tem λ menor.

? As cores de uma bolha de sabão vêm:
- de corantes no sabão
+ da interferência da luz refletida nas duas faces da película
- do ar dentro da bolha
- da reflexão do céu
> A cor reforçada depende da espessura.

? Duas lâmpadas comuns não formam franjas visíveis porque:
- a luz delas é fraca
+ não são coerentes: a fase entre elas muda o tempo todo
- estão longe demais
- luz não interfere
> As franjas existem por instantes e se apagam na média.
```

## 5. Exercícios

**1.** Numa fenda dupla com $d = 0{,}5$ mm e $L = 1{,}5$ m, as franjas estão a 1,8 mm umas das outras. Qual o comprimento de onda? Que cor é?

<details>
<summary>Ver solução</summary>

$\lambda = \Delta y\,d/L = 1{,}8\times10^{-3} \times 0{,}5\times10^{-3}/1{,}5 = 6{,}0\times10^{-7}$ m = **600 nm**, laranja.

</details>

**2.** No experimento anterior, tudo é mergulhado em água ($n = 1{,}33$). O que acontece com as franjas?

<details>
<summary>Ver solução</summary>

Na água, o comprimento de onda fica $n$ vezes menor (a frequência não muda, a velocidade cai): $600/1{,}33 \approx 450$ nm. As franjas se aproximam para $1{,}8/1{,}33 \approx$ **1,35 mm**.

</details>

**3.** Qual a espessura mínima de uma camada de $n = 1{,}38$ sobre vidro para cancelar a reflexão de 550 nm? (As duas reflexões sofrem a mesma inversão de fase, então a camada deve atrasar uma delas meio comprimento de onda, no material.)

<details>
<summary>Ver solução</summary>

A luz vai e volta: $2t = \lambda/(2n)$, então $t = \lambda/(4n) = 550/(4\times1{,}38) \approx$ **100 nm**.

</details>
